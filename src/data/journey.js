// How I got here, oldest first. Content lives in content/journey.json.
import data from '../../content/journey.json' with { type: 'json' };

export const journey = data.steps;
