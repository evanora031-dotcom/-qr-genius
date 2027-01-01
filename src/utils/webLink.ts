// Allow ordinary web links only. Never fetch the destination to validate it.
export function webLink(input: string): string {
  const value = input.trim();
  if (!value || /[\s\\]/.test(value)) return '';
  if (/^[a-z][\w+.-]*:/i.test(value) && !/^https?:\/\//i.test(value) && !/^[\w.-]+\.\w+:\d+(?:\/|$)/.test(value)) return '';
  try {
    const url = new URL(/^https?:\/\//i.test(value) ? value : 'https://' + value);
    if (url.username || url.password || !url.hostname.includes('.') || url.hostname.includes('..')) return '';
    return url.href;
  } catch {
    return '';
  }
}
