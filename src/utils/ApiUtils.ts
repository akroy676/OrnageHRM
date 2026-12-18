export function redactSensitiveData(value: unknown): unknown {
  if (!value || typeof value !== 'object') {
    return value;
  }
  const redacted = { ...value as Record<string, unknown> };
  for (const key of Object.keys(redacted)) {
    if (/password|token|cookie|authorization/i.test(key)) {
      redacted[key] = '[REDACTED]';
    }
  }
  return redacted;
}
