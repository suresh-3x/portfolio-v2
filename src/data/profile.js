// Content lives in content/profile.json so it can be edited without touching code
// (see .pages.yml and the README). This file only shapes it for the components.
import data from '../../content/profile.json' with { type: 'json' };

const { summary, coreStack, atsKeywords, impactMetrics, education, seo, ...profile } = data;

export { profile, summary, coreStack, atsKeywords, impactMetrics, education, seo };
