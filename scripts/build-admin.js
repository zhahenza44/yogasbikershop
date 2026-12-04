const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'admin-dist');
const ADMIN_URL = process.env.ADMIN_URL || 'https://yogasbikershop-admin.netlify.app';

const LANDING = `<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="robots" content="noindex">
  <title>Yogas Bikershop - Kelola Konten</title>
  <script>
    (function () {
      var hash = window.location.hash;
      var admin = '${ADMIN_URL}';
      if (/#(?:invite_token|confirmation_token|recovery_token|email_change_token)=/.test(hash)) {
        window.location.replace(admin + '/admin/' + hash);
      }
    }());
  </script>
</head>
<body>
  <p><a href="${ADMIN_URL}/admin/">Buka panel konten Yogas Bikershop</a></p>
</body>
</html>
`;

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
fs.cpSync(path.join(ROOT, 'admin'), path.join(OUT, 'admin'), { recursive: true });
fs.writeFileSync(path.join(OUT, 'index.html'), LANDING);

console.log('Built admin into ' + path.relative(ROOT, OUT));
