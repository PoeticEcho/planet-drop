// Participant parsing & presets — shared by the UI and the Node simulation tests.
export const PLANET_NAMES = ['수성', '금성', '지구', '화성', '목성', '토성', '천왕성', '해왕성', '명왕성'];
export const MAX_PARTICIPANTS = 100;
export const MIN_PARTICIPANTS = 2;

export function parseParticipants(text) {
  const raw = String(text ?? '')
    .split(/[\n,，]+/)
    .map((s) => s.replace(/\s+/g, ' ').trim())
    .filter(Boolean);
  const list = [];
  let truncated = 0;
  for (const item of raw) {
    let name = item;
    let weight = 1;
    const m = item.match(/^(.+?)\s*[*×xX]\s*([0-9]+(?:\.[0-9]+)?)$/);
    if (m && m[1].trim()) {
      name = m[1].trim();
      weight = Math.min(5, Math.max(0.25, parseFloat(m[2])));
    }
    if (list.length >= MAX_PARTICIPANTS) { truncated++; continue; }
    list.push({ name: name.slice(0, 14), weight });
  }
  return { list, truncated };
}

// Default display name for the auto-generated space marbles (#10 and above).
export function marbleName(num) {
  return `마블 ${num}`;
}

// Returns a default name list of length n: #1–9 are the Solar System planets, #10+ generated marbles.
export function presetList(n) {
  const out = [];
  for (let i = 1; i <= n; i++) {
    out.push(i <= PLANET_NAMES.length ? PLANET_NAMES[i - 1] : marbleName(i));
  }
  return out;
}

export function presetText(n) {
  return presetList(n).join('\n');
}
