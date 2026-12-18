// Systems featured on the homepage. Every figure, every stage in a flow and every
// branch mirrors a write-up in notes.js, a case study in projects.js or a role in
// experience.js. Change the source first, then this file.
//
// flow:   the request path, left to right. `gate` marks a stage that can stop the line.
// branch: what happens off the main path at that stage (`when` is the condition).
// note:   slug of the write-up whose takeaways are listed as this system's design rules.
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
    figTitle: 'Wallet engine: one transaction, from request to ledger',
    flow: [
      { name: 'Request', note: 'client idempotency key' },
      {
        name: 'Redis',
        note: 'duplicate check before any lock',
        branch: { when: 'on a duplicate retry', name: 'Cached result', note: 'ledger is not touched' },
      },
      {
        name: 'RabbitMQ',
        note: 'hashed by user, strict FIFO',
        branch: { when: 'after 3 failed attempts', name: 'Dead letter exchange', note: 'pages on-call, other users keep flowing' },
      },
      { name: 'Ledger', note: 'immutable debit and credit pairs' },
    ],
    caption:
      'Balances are never updated in place. Every movement is an immutable debit and credit pair, which keeps the ledger auditable.',
    note: 'zero-fault-wallet',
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
      ['40 min → <2 min', 'to find an answer'],
      ['<400 ms', 'to first token'],
      ['10+', 'agents in production'],
    ],
    figTitle: 'AI agent platform: from scattered documents to a cited answer',
    flow: [
      { name: 'Sources', note: 'wikis, PDFs, sheets, diagrams' },
      { name: 'Index', note: 'embeddings and a knowledge graph' },
      { name: 'Retrieve', note: 'chunks with source, page and confidence' },
      {
        name: 'Agent',
        note: 'Google ADK, grounded prompt',
        branch: { when: 'if the chunks lack the answer', name: 'Says it is unavailable', note: 'no guessing' },
      },
      { name: 'Stream', note: 'SSE with citations' },
    ],
    caption:
      'Vector search finds related text. The graph answers the ownership and dependency questions that similarity alone misses.',
    note: 'rag-over-60-docs',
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
    figTitle: 'Revamp Engine: four queues, a circuit breaker and a human gate',
    flow: [
      { name: 'q:scrape' },
      { name: 'q:import' },
      {
        name: 'q:ai',
        note: 'circuit breaker',
        gate: true,
        branch: { when: 'while the breaker is open', name: 'Jobs wait in q:ai', note: 'other queues keep draining' },
      },
      { name: 'build', note: 'Astro preview' },
      {
        name: 'approve',
        note: 'human sign-off',
        gate: true,
        branch: { when: 'until signed off', name: 'Held at built state', note: 'nothing deploys' },
      },
      { name: 'q:deploy' },
    ],
    caption: 'SQLite in WAL mode is the source of truth. Redis is a hot cache, rebuilt from it on boot.',
    note: 'queue-is-the-spine',
    links: [
      { label: 'Case study', to: '/projects/revamp-engine' },
      { label: 'Read the write-up', to: '/notes/queue-is-the-spine' },
    ],
  },
];

// Smaller builds, listed as a table under the three above.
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
