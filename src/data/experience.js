// Content lives in content/experience.json. This file only shapes it for the components.
import data from '../../content/experience.json' with { type: 'json' };

export const experienceEntries = data.roles.map((r) => ({
  ...r,
  year: r.startYear,
  month: r.startMonth,
  // no end year means the role is current
  end: r.endYear ? { year: r.endYear, month: r.endMonth } : null,
  points: r.points.map((p) => [p.metric, p.text]),
  // plain strings for SEO and the prerendered pages
  description: r.points.map((p) => `${p.metric} ${p.text}`),
}));
