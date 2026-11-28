#!/bin/sh
# local run on a PC (Node 22+). For plain http on localhost keep INSECURE_COOKIE=1; behind https remove it.
FIRST_USER_ADMIN=1 INSECURE_COOKIE=1 PORT=${PORT:-8080} node server.mjs
