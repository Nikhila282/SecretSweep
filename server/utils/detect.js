const rules = [
  { type: 'Private key', severity: 'high', regex: /-----BEGIN [A-Z ]*PRIVATE KEY-----/, fix: 'Remove the key and generate a new one' },
  { type: 'AWS access key', severity: 'high', regex: /AKIA[0-9A-Z]{16}/, fix: 'Revoke the key and use environment variables' },
  { type: 'Database URL with password', severity: 'high', regex: /(mongodb(\+srv)?|postgres(ql)?|mysql):\/\/[^\s:/]+:[^\s@]+@/i, fix: 'Move the URL to .env and change the password' },
  { type: 'Hardcoded secret', severity: 'medium', regex: /(password|secret|token|api_?key)\w*["']?\s*[:=]\s*["'][^"']{6,}["']/i, fix: 'Read this value from an environment variable' },
];

// Never keep the secret itself: show only its first 4 characters
export const mask = (value) => `${value.slice(0, 4)}********`;

export function detect(text) {
  return text.split('\n').flatMap((line, i) =>
    rules.flatMap((rule) => {
      const hit = line.match(rule.regex);
      return hit ? [{ line: i + 1, type: rule.type, severity: rule.severity, fix: rule.fix, preview: mask(hit[0]) }] : [];
    }));
}
