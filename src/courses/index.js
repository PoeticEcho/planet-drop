// Course registry. Each builder returns a fresh course description consumed by the
// physics core (core/race.js) and the Three.js renderer (render/course-view.js).
// Every call produces a new per-match layout from `layoutSeed` (random when omitted).
import { buildFunnelCourse } from './funnel.js';
import { buildPinballCourse } from './pinball.js';
import { buildSlalomCourse } from './slalom.js';
import { buildTrackCourse } from './track.js';

export const COURSE_META = [
  { id: 'funnel', name: '은하 깔때기', short: '깔때기', nameEn: 'Galaxy Funnel', emoji: '🌀' },
  { id: 'pinball', name: '소행성 핀볼', short: '핀볼', nameEn: 'Asteroid Pinball', emoji: '☄️' },
  { id: 'slalom', name: '궤도 슬라롬', short: '슬라롬', nameEn: 'Orbit Slalom', emoji: '🛸' },
  { id: 'track', name: '오비트 그랑프리', short: '트랙', nameEn: 'Orbit Grand Prix', emoji: '🏁' },
];

const BUILDERS = {
  funnel: buildFunnelCourse,
  pinball: buildPinballCourse,
  slalom: buildSlalomCourse,
  track: buildTrackCourse,
};

export function buildCourse(id, opts = {}) {
  const b = BUILDERS[id];
  if (!b) throw new Error('unknown course: ' + id);
  const layoutSeed = (opts.layoutSeed ?? Math.floor(Math.random() * 0xffffffff)) >>> 0;
  const course = b({ layoutSeed });
  course.layoutSeed = layoutSeed;
  return course;
}
