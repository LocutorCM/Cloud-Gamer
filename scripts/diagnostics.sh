#!/bin/bash
set -u

echo "========================================"
echo " Cloud Gamer - Host diagnostics"
echo "========================================"
echo

if [[ "$(uname -s)" != "Darwin" ]]; then
  echo "WARNING: This script is intended for macOS."
  echo "Detected OS: $(uname -s)"
  exit 0
fi

echo "macOS:"
sw_vers
echo
echo "Architecture: $(uname -m)"
echo "Processor:"
sysctl -n machdep.cpu.brand_string 2>/dev/null || echo "Not available"
echo
echo "Memory:"
sysctl -n hw.memsize 2>/dev/null | awk '{ printf "%.1f GB\n", $1/1024/1024/1024 }'
echo
echo "CPU cores:"
sysctl -n hw.ncpu 2>/dev/null || true
echo
echo "Graphics (system_profiler):"
system_profiler SPDisplaysDataType 2>/dev/null | grep -E "Chipset Model|VRAM|Metal|Displays|Resolution" || true
echo
echo "Disk space:"
df -h / | tail -n 1
echo
echo "Network interfaces:"
ifconfig 2>/dev/null | grep -E "^[a-z0-9]+:|inet " | head -n 20 || true
echo
echo "Relevant applications:"
for app in "/Applications/Sunshine.app" "/Applications/Moonlight.app" "/Applications/Tailscale.app"; do
  if [[ -d "$app" ]]; then
    echo "  FOUND: $app"
  else
    echo "  Not found: $app"
  fi
done
echo
echo "Diagnostics complete. No settings were changed."
