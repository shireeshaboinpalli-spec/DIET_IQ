export function fmtN(n) {
  return Number(n).toLocaleString('en-IN');
}

export function fmtRs(n) {
  return '₹' + fmtN(n);
}

export function clamp(v, a, b) {
  return Math.max(a, Math.min(b, v));
}
