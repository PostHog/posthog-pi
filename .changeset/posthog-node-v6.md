---
'@posthog/pi': minor
---

Use posthog-node 6, which sends events through PostHog's v1 capture API. `$ai_generation`, `$ai_span` and `$ai_trace` events now go through `captureAi()` to `/i/v1/ai/events`, and the `$identify` event goes to `/i/v1/analytics/events`. If `POSTHOG_HOST` points at your own reverse proxy, it must forward both paths and pass the `Authorization` header through. Forward only the PostHog project token in `Authorization`, and strip any other value, such as session tokens your app adds to its own requests. Node.js 22.22.0 or newer is now required.
