#!/usr/bin/env python3
"""R11-B canonical validator entry point (requires Node.js)."""
import pathlib, subprocess, sys
root = pathlib.Path(__file__).resolve().parent
raise SystemExit(subprocess.call(['node', str(root / 'validate_r11.mjs'), str(root)]))
