/** Curated catalog of common HTTP response status codes. */
export const HTTP_STATUS_CODES = [
  { code: 100, text: 'Continue', category: '1xx Informational', summary: 'Initial request received; client may continue sending body.' },
  { code: 101, text: 'Switching Protocols', category: '1xx Informational', summary: 'Server agrees to upgrade protocol (e.g. WebSocket).' },
  { code: 200, text: 'OK', category: '2xx Success', summary: 'Request succeeded.' },
  { code: 201, text: 'Created', category: '2xx Success', summary: 'Request succeeded and created a new resource.' },
  { code: 202, text: 'Accepted', category: '2xx Success', summary: 'Request accepted for asynchronous processing.' },
  { code: 204, text: 'No Content', category: '2xx Success', summary: 'Request succeeded with no response body.' },
  { code: 206, text: 'Partial Content', category: '2xx Success', summary: 'Delivering part of a resource via Range header.' },
  { code: 301, text: 'Moved Permanently', category: '3xx Redirection', summary: 'Resource permanently relocated to a new URI.' },
  { code: 302, text: 'Found', category: '3xx Redirection', summary: 'Resource temporarily located at another URI.' },
  { code: 304, text: 'Not Modified', category: '3xx Redirection', summary: 'Cached response is still fresh.' },
  { code: 307, text: 'Temporary Redirect', category: '3xx Redirection', summary: 'Temporary redirect preserving HTTP method.' },
  { code: 308, text: 'Permanent Redirect', category: '3xx Redirection', summary: 'Permanent redirect preserving HTTP method.' },
  { code: 400, text: 'Bad Request', category: '4xx Client Error', summary: 'Malformed syntax or invalid request parameters.' },
  { code: 401, text: 'Unauthorized', category: '4xx Client Error', summary: 'Authentication is required or failed.' },
  { code: 403, text: 'Forbidden', category: '4xx Client Error', summary: 'Client is authenticated but lacks permission.' },
  { code: 404, text: 'Not Found', category: '4xx Client Error', summary: 'Target resource does not exist.' },
  { code: 405, text: 'Method Not Allowed', category: '4xx Client Error', summary: 'HTTP method is not supported on this route.' },
  { code: 409, text: 'Conflict', category: '4xx Client Error', summary: 'Request conflicts with current resource state.' },
  { code: 413, text: 'Payload Too Large', category: '4xx Client Error', summary: 'Request entity exceeds server limits.' },
  { code: 418, text: "I'm a teapot", category: '4xx Client Error', summary: 'RFC 2324 April Fools status code.' },
  { code: 422, text: 'Unprocessable Content', category: '4xx Client Error', summary: 'Syntax is valid, but semantic validation failed.' },
  { code: 429, text: 'Too Many Requests', category: '4xx Client Error', summary: 'Client exceeded rate limit.' },
  { code: 500, text: 'Internal Server Error', category: '5xx Server Error', summary: 'Unhandled failure on the server.' },
  { code: 502, text: 'Bad Gateway', category: '5xx Server Error', summary: 'Invalid response from an upstream server.' },
  { code: 503, text: 'Service Unavailable', category: '5xx Server Error', summary: 'Server temporarily overloaded or under maintenance.' },
  { code: 504, text: 'Gateway Timeout', category: '5xx Server Error', summary: 'Upstream server failed to respond in time.' },
];

/**
 * Finds HTTP status entries matching a numeric code or keyword query.
 * @param {string | number} query
 */
export function lookupHttpStatus(query) {
  const q = String(query ?? '').trim().toLowerCase();
  if (!q) return HTTP_STATUS_CODES;
  return HTTP_STATUS_CODES.filter(
    (entry) =>
      String(entry.code).includes(q) ||
      entry.text.toLowerCase().includes(q) ||
      entry.category.toLowerCase().includes(q) ||
      entry.summary.toLowerCase().includes(q),
  );
}
