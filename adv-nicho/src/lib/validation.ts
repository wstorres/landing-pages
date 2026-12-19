// Validação de formulário — mensagens amigáveis, sem dado sensível.

export interface FieldRule {
  name: string;
  required: boolean;
  type: string;
  errorMessage: string;
}

export type FieldValues = Record<string, string>;

export function cleanDigits(value: string): string {
  return value.replace(/\D/g, '');
}

// Máscara de telefone BR: (11) 99999-9999 ou (11) 9999-9999
export function maskPhoneBR(value: string): string {
  const d = cleanDigits(value).slice(0, 11);
  if (d.length === 0) return '';
  if (d.length <= 2) return `(${d}`;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10)
    return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

// Telefone BR válido: DDD (2 dígitos, não começa com 0) + 8 ou 9 dígitos
export function isValidPhoneBR(value: string): boolean {
  const d = cleanDigits(value);
  if (d.length !== 10 && d.length !== 11) return false;
  const ddd = d.slice(0, 2);
  if (ddd[0] === '0') return false;
  if (d.length === 11 && d[2] !== '9') return false;
  return true;
}

export function validateFields(
  rules: FieldRule[],
  values: FieldValues
): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const rule of rules) {
    const raw = (values[rule.name] ?? '').trim();
    if (rule.required && !raw) {
      errors[rule.name] = rule.errorMessage;
      continue;
    }
    if (raw && rule.type === 'tel' && !isValidPhoneBR(raw)) {
      errors[rule.name] = rule.errorMessage;
    }
  }
  return errors;
}
