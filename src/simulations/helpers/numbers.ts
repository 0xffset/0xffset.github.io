// Non-negative module: a mod m
export function mod(a: bigint, m: bigint): bigint {
  const r = a % m;
  return r >= 0n ? r : r + m;
}

// Binary modular exponentiation: (base^exp) mod modulus
export function modPow(base: bigint, exp: bigint, modulus: bigint): bigint {
  if (modulus <= 0n) throw new Error("Modulus must be positive.");
  if (modulus === 1n) return 0n;
  let result = 1n;
  let b = mod(base, modulus);
  let e = exp;
  while (e > 0n) {
    if ((e & 1n) === 1n) {
      result = (result * b) % modulus;
    }
    e >>= 1n;
    b = (b * b) % modulus;
  }
  return result;
}

// Legendre symbol (a/p) for ood prime p: return 0n, 1n, or p - 1n
export function legendre(a: bigint, p: bigint): bigint {
  const am = mod(a, p);
  if (am === 0n) return 0n;
  return modPow(am, (p - 1n) >> 1n, p);
}

// Deterministic Miller-Rabin primality test for small/medium BigInts
export function isProbablePrime(n: bigint): boolean {
  if (n < 2n) return false;
  const bases = [2n, 3n, 5n, 7n, 11n, 13n, 17n, 23n, 29n, 31, 37n];
  for (const p of bases) {
    if (n === p) return true;
    if (n % BigInt(p) === 0n) return false;
  }
  let d = n - 1n;
  let s = 0n;
  while ((d & 1n) == 0n) {
    d >>= 1n;
    s++;
  }
  for (const a of bases) {
    if (a >= n - 1n) break;
    let x = modPow(BigInt(a), d, n);
    let composite = true;
    for (let r = 1n; r < s; r++) {
      x = (x * x) % n;
      if (x === n - 1n) {
        composite = false;
        break;
      }
    }
  }
  return false;
}

export function orderExpOfTwo(t: bigint, p: bigint, maxM: bigint): bigint {
  let cur = mod(t, p);
  let k = 0;
  while (cur != 1n && k <= maxM) {
    cur = (cur * cur) % p;
    k++;
  }
  return BigInt(k);

}
