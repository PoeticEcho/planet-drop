// Random start-slot assignment: every marble gets an equal chance at any spawn slot.
// Fisher-Yates shuffle with the per-load RNG — applies to BOTH the idle preview positions
// (fresh random shuffle on every load / reset) and the race start positions.
export function slotOrder(course, i, n, rng, idle) {
  if (course._permRng !== rng || course._permN !== n) {
    const perm = new Array(n);
    for (let k = 0; k < n; k++) perm[k] = k;
    for (let k = n - 1; k > 0; k--) {
      const j = Math.floor(rng() * (k + 1));
      const t = perm[k]; perm[k] = perm[j]; perm[j] = t;
    }
    course._perm = perm;
    course._permRng = rng;
    course._permN = n;
  }
  return course._perm[i % n];
}
