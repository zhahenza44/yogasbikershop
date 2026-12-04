#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
PID_DIR="${TMPDIR:-/tmp}/opencode/demo-landingpage-omegamoto"
SERVER_PORT="${SERVER_PORT:-8765}"
SERVER_PID_FILE="$PID_DIR/http.pid"
TUNNEL_PID_FILE="$PID_DIR/cloudflared.pid"
SERVER_LOG="$PID_DIR/http.log"
TUNNEL_LOG="$PID_DIR/cloudflared.log"

mkdir -p "$PID_DIR"

server_up() {
  curl -fsS --max-time 3 "http://127.0.0.1:${SERVER_PORT}/" >/dev/null 2>&1
}

if server_up; then
  echo "Server already running: http://127.0.0.1:${SERVER_PORT}/"
else
  if ss -ltn 2>/dev/null | grep -q ":${SERVER_PORT} "; then
    echo "Port ${SERVER_PORT} is occupied by another process" >&2
    exit 1
  fi
  setsid nohup python3 -m http.server "$SERVER_PORT" --directory "$ROOT" >"$SERVER_LOG" 2>&1 </dev/null &
  echo $! >"$SERVER_PID_FILE"
  for _ in $(seq 1 20); do
    server_up && break
    sleep 0.5
  done
  server_up || { echo "Server failed to start; see $SERVER_LOG" >&2; exit 1; }
  echo "Server started: http://127.0.0.1:${SERVER_PORT}/ (PID $(cat "$SERVER_PID_FILE"))"
fi

cloudflared_bin() {
  if [ -x /home/asnodt/.local/bin/cloudflared ]; then
    printf '%s\n' /home/asnodt/.local/bin/cloudflared
  elif command -v cloudflared >/dev/null 2>&1; then
    command -v cloudflared
  else
    return 1
  fi
}

tunnel_running() {
  pgrep -f '(^|/)cloudflared tunnel --no-autoupdate' >/dev/null 2>&1
}

tunnel_url_from_log() {
  grep -m1 -o 'https://[a-z0-9-]*\.trycloudflare\.com' "$TUNNEL_LOG" 2>/dev/null || true
}

edge_ip_from_log() {
  grep -m1 -oE 'ip=[0-9]+\.[0-9]+\.[0-9]+\.[0-9]+' "$TUNNEL_LOG" 2>/dev/null | head -n 1 | cut -d= -f2 || true
}

tunnel_healthy() {
  local url host edge
  url="$(tunnel_url_from_log)"
  [ -n "$url" ] || return 1
  host="${url#https://}"
  edge="$(edge_ip_from_log)"

  if curl -fsS --max-time 8 "$url/" >/dev/null 2>&1; then
    return 0
  fi
  if [ -n "$edge" ] && curl -fsS --max-time 8 --resolve "$host:443:$edge" "$url/" >/dev/null 2>&1; then
    return 0
  fi
  return 1
}

stop_tunnel() {
  if [ -f "$TUNNEL_PID_FILE" ]; then
    kill "$(cat "$TUNNEL_PID_FILE")" 2>/dev/null || true
  fi
  pkill -f '(^|/)cloudflared tunnel --no-autoupdate' 2>/dev/null || true
  sleep 1
}

start_tunnel() {
  local bin
  bin="$(cloudflared_bin || { echo "cloudflared not found" >&2; exit 1; })"
  : >"$TUNNEL_LOG"
  setsid nohup "$bin" tunnel --no-autoupdate --protocol http2 --edge-ip-version 4 \
    --url "http://127.0.0.1:${SERVER_PORT}" >"$TUNNEL_LOG" 2>&1 </dev/null &
  echo $! >"$TUNNEL_PID_FILE"
}

if tunnel_running; then
  if tunnel_healthy; then
    echo "Tunnel already running and healthy; reusing existing connection."
  else
    echo "Tunnel process is alive but not serving; restarting."
    stop_tunnel
    start_tunnel
  fi
else
  start_tunnel
fi

URL=""
for _ in $(seq 1 30); do
  URL="$(tunnel_url_from_log)"
  [ -n "$URL" ] && break
  sleep 1
done
if [ -z "$URL" ]; then
  echo "Tunnel URL not found yet; see $TUNNEL_LOG" >&2
  exit 1
fi

HOST="${URL#https://}"
EDGE_IP="$(edge_ip_from_log)"

STATUS="not reachable yet"
for _ in $(seq 1 60); do
  if curl -fsS --max-time 10 "$URL/" >/dev/null 2>&1; then
    STATUS="HTTP 200"
    break
  fi
  if [ -n "$EDGE_IP" ] && curl -fsS --max-time 10 --resolve "$HOST:443:$EDGE_IP" "$URL/" >/dev/null 2>&1; then
    STATUS="HTTP 200 via edge IP (DNS lokal belum mengenali hostname; pakai resolver 1.1.1.1/8.8.8.8)"
    break
  fi
  sleep 1
done

echo "Public URL: $URL ($STATUS)"
echo "Logs: $SERVER_LOG | $TUNNEL_LOG"
