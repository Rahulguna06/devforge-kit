/**
 * Structured error thrown by toolbox utilities on invalid input or parse failures.
 */
export class ToolboxError extends Error {
  /**
   * @param {string} code - Machine-readable error code.
   * @param {string} message - Human-readable error explanation.
   * @param {Record<string, unknown>} [details] - Optional diagnostic metadata.
   */
  constructor(code, message, details = undefined) {
    super(message);
    this.name = 'ToolboxError';
    this.code = code;
    if (details !== undefined) {
      this.details = details;
    }
  }
}

/**
 * Runs a function and returns a discriminated ok/error result object.
 * @template T
 * @param {() => T} fn
 * @returns {{ ok: true, value: T } | { ok: false, error: { code: string, message: string, details?: Record<string, unknown> } }}
 */
export function tryResult(fn) {
  try {
    return { ok: true, value: fn() };
  } catch (err) {
    if (err instanceof ToolboxError) {
      return {
        ok: false,
        error: {
          code: err.code,
          message: err.message,
          ...(err.details !== undefined ? { details: err.details } : {}),
        },
      };
    }
    return {
      ok: false,
      error: {
        code: 'UNKNOWN_ERROR',
        message: err instanceof Error ? err.message : String(err),
      },
    };
  }
}
