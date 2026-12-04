.PHONY: check serve

check:
	python3 tests/check_assets.py

serve:
	bash tools/serve-demo.sh
