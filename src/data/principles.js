// The rules I build by. Content lives in content/principles.json.
// `to` points at the write-up or case study each one came from.
import data from '../../content/principles.json' with { type: 'json' };

export const principles = data.principles;
