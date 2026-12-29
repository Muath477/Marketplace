export function numberFrom(value, label) {
  const isNumberText = typeof value === "string" && /^\s*-?\d+(\.\d+)?\s*$/.test(value);
  const number = typeof value === "number" ? value : isNumberText ? Number(value) : NaN;
  if (!Number.isFinite(number)) {
    throw new Error(`${label} must be a number`);
  }
  return number;
}

export function wholeNumber(value, label, smallest = 1) {
  const number = numberFrom(value, label);
  if (!Number.isInteger(number) || number < smallest) throw new Error(`${label} must be a whole number of at least ${smallest}`);
  return number;
}

export function notNegative(value, label) {
  const number = numberFrom(value, label);
  if (number < 0) throw new Error(`${label} cannot be negative`);
  return number;
}

export function positiveNumber(value, label) {
  const number = numberFrom(value, label);
  if (number <= 0) throw new Error(`${label} must be more than 0`);
  return number;
}

export function shareFrom(value, label) {
  const number = numberFrom(value, label);
  if (number < 0 || number > 1) throw new Error(`${label} must be between 0 and 1`);
  return number;
}

export function listFrom(value, label) {
  if (!Array.isArray(value) || value.length === 0) throw new Error(`${label} must be a non-empty list`);
  return value;
}

export function rounded(number, places = 2) {
  const factor = 10 ** places;
  return Math.round(number * factor) / factor;
}
