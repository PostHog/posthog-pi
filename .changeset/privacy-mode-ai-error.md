---
'@posthog/pi': patch
---

Privacy mode now covers `$ai_error`. With `POSTHOG_PRIVACY_MODE=true`, `$ai_error` no longer holds the error text, which could repeat prompts and tool output. A failed generation or trace sends the error's name, HTTP status and code when Pi reports them, and `Error` otherwise. An aborted run sends `Aborted`. A failed tool sends `ToolError`.
