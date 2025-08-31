#!/usr/bin/env bash

BASE="$(cd "$(dirname "$0")" && pwd)"

"$BASE/env/bin/python" "$BASE/log_history.py" &
"$BASE/env/bin/python" "$BASE/server.py" &

wait