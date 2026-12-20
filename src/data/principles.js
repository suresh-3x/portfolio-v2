// The rules I build by. `to` points at the write-up or case study each one came from.
export const principles = [
  {
    title: 'The queue is the spine',
    text: 'External LLM APIs and remote microservices will fail or throttle. Decouple ingestion, orchestration, and execution through durable disk-backed message queues.',
    to: '/notes/queue-is-the-spine',
  },
  {
    title: 'Idempotency first',
    text: 'Networks drop connections; clients retry. In payments and state machines, every critical mutation must be strictly idempotent to guarantee zero duplicate financial side-effects.',
    to: '/notes/zero-fault-wallet',
  },
  {
    title: 'Isolated failure domains',
    text: 'A model provider outage or cache eviction should gracefully degrade an isolated capability rather than bringing down the entire platform.',
    to: '/projects/revamp-engine',
  },
  {
    title: 'Unglamorous reliability',
    text: 'Sustainable systems are won in clean database indexing, predictable thread pools, observable tracing, and thorough failure testing under realistic load.',
    to: '/experience',
  },
];
