#!/bin/sh
set -e
cd /app
export NPM_CONFIG_USERCONFIG=/app/docker/pnpm.npmrc

if [ "$#" -eq 0 ]; then
  echo "No command to run. docker-compose must set 'command' (Compose drops image CMD when entrypoint is overridden)."
  exit 1
fi

modules_marker=/app/node_modules/.modules.yaml
install_lock=/pnpm-store/.install.lock
needs_install=false

if [ ! -f "$modules_marker" ] || [ pnpm-lock.yaml -nt "$modules_marker" ]; then
  needs_install=true
fi

if [ "$needs_install" = true ]; then
  # Trap to clean lock on unexpected exit so other containers don't deadlock
  trap 'rmdir "$install_lock" 2>/dev/null || true' EXIT INT TERM

  while ! mkdir "$install_lock" 2>/dev/null; do
    sleep 2
  done

  if [ ! -f "$modules_marker" ] || [ pnpm-lock.yaml -nt "$modules_marker" ]; then
    pnpm install --ignore-scripts
  fi

  rmdir "$install_lock"
  trap - EXIT INT TERM
fi

exec "$@"
