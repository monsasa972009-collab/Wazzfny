# وظفني حالًا | Wazzefny Now
Node 22, no npm packages. Run: ./run.sh then open http://localhost:8080 (first account created becomes admin when FIRST_USER_ADMIN=1; remove that variable after creating the admin).
Env: PORT, DATA_DIR (database + CV files, must be on persistent disk), ADMIN_EMAIL, HUNTER_EVERY_HOURS (auto job import, e.g. 6),
LLM_API_KEY / LLM_BASE_URL / LLM_MODEL (optional real AI), INSECURE_COOKIE=1 (only for http testing).
Hosting: Dockerfile included; mount a persistent volume at /data and serve over https (cookies are Secure).
Job sources: Remotive and Arbeitnow public APIs only. Payments, push notifications and Google sign-in are not built.
