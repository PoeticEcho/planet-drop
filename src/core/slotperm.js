// Random start-slot assignment per run: every marble gets an equal chance at any spawn slot.
// In idle (preview) the identity order is used so the layout stays stable.
export function slotOrder(course, i, n, rng, idle) {
  if (idle) return i;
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
  return course._perm[i];
}
