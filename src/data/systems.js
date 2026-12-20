// The systems shown on the homepage. Content lives in content/systems.json.
import data from '../../content/systems.json' with { type: 'json' };

export const systems = data.systems.map((s) => ({
  ...s,
  stats: s.stats.map((x) => [x.value, x.label]),
}));

export const moreSystems = data.more.map((m) => ({ ...m, stat: [m.statValue, m.statLabel] }));

export const systemFor = (path) => systems.find((s) => s.links.some((l) => l.to === path));
