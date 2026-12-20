// Systems featured on the homepage. Every figure and every stage in a flow mirrors
// a write-up in notes.js, a case study in projects.js or a role in experience.js.
// Change the source first, then this file.
export const systems = [
  {
    id: 'wallet',
    title: 'Wallet engine',
    where: 'Gridlogic',
    when: '2023 to 2025',
    summary:
      'Real money under live tournament load. Requests are idempotent, events stay in order per user, and the ledger is only ever appended to.',
    stats: [
      ['5M+', 'monthly players'],
      ['10K req/s', 'at peak'],
      ['0', 'data loss'],
    ],
    flow: [
      { name: 'Request', note: 'client idempotency key' },
      { name: 'Redis', note: 'duplicate check, cached result' },
      { name: 'RabbitMQ', note: 'hashed by user, strict FIFO' },
      { name: 'Ledger', note: 'immutable debit and credit pairs' },
    ],
    caption:
      'Three failed attempts move an event to a dead letter exchange and page on-call. Other users keep flowing.',
    links: [{ label: 'Read the write-up', to: '/notes/zero-fault-wallet' }],
  },
  {
    id: 'agents',
    title: 'AI agent platform',
    where: 'T-Systems',
    when: '2025 to now',
    summary:
      'Knowledge-graph RAG and a Google ADK orchestration layer. Answers that took 40 minutes of searching now arrive grounded, with sources.',
    stats: [
      ['<2 min', 'to answer, was 40 min'],
      ['<400 ms', 'to first token'],
      ['10+', 'agents in production'],
    ],
    flow: [
      { name: 'Sources', note: 'wikis, PDFs, sheets, diagrams' },
      { name: 'Index', note: 'embeddings and a knowledge graph' },
      { name: 'Retrieve', note: 'chunks with source and confidence' },
      { name: 'Agent', note: 'Google ADK, grounded prompt' },
      { name: 'Stream', note: 'SSE with citations' },
    ],
    caption: 'If the retrieved chunks do not contain the answer, the agent says so instead of guessing.',
    links: [{ label: 'Read the write-up', to: '/notes/rag-over-60-docs' }],
  },
  {
    id: 'revamp',
    title: 'Revamp Engine',
    where: 'Personal project',
    when: '2026',
    summary:
      'A 24/7 agent pipeline where the queue, not the LLM, is the spine. A model outage stalls one queue and nothing else.',
    stats: [
      ['24/7', 'on a Raspberry Pi 4B'],
      ['4', 'isolated queues'],
      ['1', 'human approves every deploy'],
    ],
    flow: [
      { name: 'q:scrape', note: 'finds builder sites' },
      { name: 'q:import', note: 'property listings' },
      { name: 'q:ai', note: 'circuit breaker', gate: true },
      { name: 'build', note: 'Astro preview' },
      { name: 'approve', note: 'human sign-off', gate: true },
      { name: 'q:deploy', note: 'Vercel or Netlify' },
    ],
    caption: 'SQLite in WAL mode is the source of truth. Redis is a hot cache, rebuilt from it on boot.',
    links: [
      { label: 'Case study', to: '/projects/revamp-engine' },
      { label: 'Read the write-up', to: '/notes/queue-is-the-spine' },
    ],
  },
];

// Smaller builds, shown as a row of cards under the three above.
export const moreSystems = [
  {
    slug: 'mcwm-straddle-edge',
    title: 'StraddleEDGE',
    kind: 'Trading terminal',
    year: 2026,
    text: 'Critical-path JavaScript cut from 12 bundles to 5, so live option chains render through the opening bell.',
    stat: ['<250 ms', 'option chain updates'],
    note: 'zero-blocking-trading-terminal',
  },
  {
    slug: 'tm-nlp-interface',
    title: 'tm',
    kind: 'Open source CLI',
    year: 2024,
    text: 'Plain English to tmux commands with a tokenizer and a synonym map. No LLM, no dependencies.',
    stat: ['7.6 µs', 'to parse a command'],
    note: 'sub-millisecond-deterministic-nlp',
  },
  {
    slug: 'nomad-mind',
    title: 'Nomad Mind',
    kind: 'RAG over video',
    year: 2025,
    text: 'Travel answers grounded in what vlog creators actually said, each one cited to a timestamp.',
    stat: ['100%', 'of answers cite a timestamp'],
    note: 'temporal-video-rag',
  },
];

// The featured system whose diagram belongs on a given case study or note page.
export const systemFor = (path) => systems.find((s) => s.links.some((l) => l.to === path));
