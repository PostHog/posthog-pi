import type { PostHogToolCall } from './messages.js'

export interface PostHogPiConfig {
    apiKey: string
    host: string
    privacyMode: boolean
    enabled: boolean
    traceGrouping: 'message' | 'session'
    sessionWindowMinutes: number
    /** Project name override (defaults to cwd basename) */
    projectName?: string
    /** Agent name override (defaults to projectName, with subagent detection) */
    agentName?: string
    /** Custom tags/properties added to all events */
    tags: Record<string, string>
    groups?: Record<string, string | number>
    /** Override event distinct_id (defaults to session id) */
    distinctId?: string
    /** Max length for serialized tool input/output attributes */
    maxAttributeLength: number
}

export interface PostHogMcpConfig {
    enabled: boolean
    url: string
    version: number
    features: string[]
    tools: string[]
    maxInlineChars: number
    spillToFile: boolean
    tempDir: string
}

export interface LastAssistantInfo {
    stopReason?: string
    errorMessage?: string
    /** The error without its text, sent as `$ai_error` in privacy mode. */
    errorSummary?: string
    model?: string
    provider?: string
    /** Text content from the assistant response */
    outputText?: string
    /** Tool calls the assistant made, in OpenAI format */
    toolCalls?: PostHogToolCall[]
    cost?: {
        input: number
        output: number
        cacheRead: number
        cacheWrite: number
        total: number
    }
    usage?: {
        input: number
        output: number
        cacheRead: number
        cacheWrite: number
        totalTokens: number
    }
    /** LLM request latency in ms, from the request start to the end of the response */
    llmLatencyMs?: number
}

export interface TurnState {
    traceId: string
    spanId: string
    startTime: number
    model: string
    provider: string
    input: unknown[] | null
    sessionId?: string
    /** Raw user prompt that triggered this turn */
    userPrompt?: string
    /** When the turn's latest model request started (its `context` event) */
    requestStartTime?: number
    /** Whether a generation was already sent for this turn */
    generationCaptured?: boolean
}
