/**
 * Deterministic recursive-descent arithmetic evaluator.
 * Supports +, -, −, *, ×, /, ÷, decimals, and unary minus.
 * Zero eval() or new Function().
 */

type Operator = '+' | '-' | '*' | '/';

interface NumberToken {
  kind: 'number';
  value: number;
}

interface OperatorToken {
  kind: 'operator';
  op: Operator;
}

type Token = NumberToken | OperatorToken;

const MAX_EXPRESSION_LENGTH = 256;

const normalizeExpression = (raw: string): string =>
  raw
    .replaceAll('−', '-')
    .replaceAll('×', '*')
    .replaceAll('÷', '/')
    .replace(/\s+/g, '');

const tokenize = (expr: string): Token[] | null => {
  const tokens: Token[] = [];
  let i = 0;

  while (i < expr.length) {
    const ch = expr[i];

    // Unary minus at start or immediately following an operator
    const isUnaryMinus =
      ch === '-' &&
      (tokens.length === 0 || tokens[tokens.length - 1].kind === 'operator');

    if (isUnaryMinus || (ch >= '0' && ch <= '9') || ch === '.') {
      let numStr = '';
      if (isUnaryMinus) {
        numStr += '-';
        i += 1;
      }
      let dotCount = 0;
      let digitCount = 0;

      while (i < expr.length) {
        const c = expr[i];
        if (c >= '0' && c <= '9') {
          numStr += c;
          digitCount += 1;
          i += 1;
        } else if (c === '.') {
          dotCount += 1;
          if (dotCount > 1) return null;
          numStr += c;
          i += 1;
        } else {
          break;
        }
      }

      if (digitCount === 0) return null;
      const parsed = Number(numStr);
      if (!Number.isFinite(parsed)) return null;
      tokens.push({ kind: 'number', value: parsed });
      continue;
    }

    if (ch === '+' || ch === '-' || ch === '*' || ch === '/') {
      tokens.push({ kind: 'operator', op: ch });
      i += 1;
      continue;
    }

    return null;
  }

  return tokens;
};

/**
 * Evaluates a basic arithmetic expression respecting standard precedence.
 * Returns null if the expression is empty, incomplete, malformed, or divides by zero.
 */
export function evaluateSafeMath(rawExpression: string): number | null {
  if (rawExpression.length > MAX_EXPRESSION_LENGTH) return null;
  const cleaned = normalizeExpression(rawExpression);
  if (!cleaned || cleaned.length > MAX_EXPRESSION_LENGTH) return null;

  // Strip trailing operator when previewing an in-progress entry
  const trimmed = /[+\-*/]$/.test(cleaned) ? cleaned.slice(0, -1) : cleaned;
  if (!trimmed) return null;

  const tokens = tokenize(trimmed);
  if (!tokens || tokens.length === 0) return null;

  let index = 0;

  const parseTerm = (): number | null => {
    const first = tokens[index];
    if (!first || first.kind !== 'number') return null;
    let value = first.value;
    index += 1;

    while (index < tokens.length) {
      const opToken = tokens[index];
      if (opToken.kind !== 'operator' || (opToken.op !== '*' && opToken.op !== '/')) {
        break;
      }
      index += 1;
      const next = tokens[index];
      if (!next || next.kind !== 'number') return null;
      index += 1;

      if (opToken.op === '/') {
        if (next.value === 0) return null;
        value /= next.value;
      } else {
        value *= next.value;
      }

      if (!Number.isFinite(value)) return null;
    }

    return value;
  };

  let result = parseTerm();
  if (result === null) return null;

  while (index < tokens.length) {
    const opToken = tokens[index];
    if (opToken.kind !== 'operator' || (opToken.op !== '+' && opToken.op !== '-')) {
      return null;
    }
    index += 1;
    const rhs = parseTerm();
    if (rhs === null) return null;

    result = opToken.op === '+' ? result + rhs : result - rhs;
    if (!Number.isFinite(result)) return null;
  }

  // Guard floating-point dust (e.g., 0.1 + 0.2)
  const rounded = Math.round(result * 100) / 100;
  return Number.isFinite(rounded) ? rounded : null;
}

export function hasDivisionByZero(rawExpression: string): boolean {
  if (rawExpression.length > MAX_EXPRESSION_LENGTH) return false;
  const cleaned = normalizeExpression(rawExpression);
  if (!cleaned || cleaned.length > MAX_EXPRESSION_LENGTH) return false;
  return /\/(?:0+(?:\.0*)?|\.0+)(?:[+\-*/]|$)/.test(cleaned);
}

export function formatMoney(
  amountBdt: number,
  currency: { code: string; symbol: string; rateFromBdt: number; decimals: number },
  options?: { showDecimals?: boolean; signed?: boolean },
): string {
  const converted = amountBdt * currency.rateFromBdt;
  const decimals = options?.showDecimals === false ? 0 : currency.decimals;
  const absFormatted = Math.abs(converted).toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  const sign =
    converted < 0 ? '-' : options?.signed && converted > 0 ? '+' : '';
  return `${sign}${currency.symbol}${absFormatted}`;
}
