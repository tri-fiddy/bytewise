export type SystemDesignFloorArticle = {
  title: string;
  summary: string;
  estimatedReadTime: string;
  topicTags: string[];
  articleParagraphs: string[];
};

export const systemDesignFloorArticles: Record<string, SystemDesignFloorArticle> = {
  "introduction-to-system-design": {
    title: "Design the Conversation",
    summary: "A primer on framing ambiguous system design prompts, turning scale into estimates, and keeping the interview collaborative.",
    estimatedReadTime: "5 min",
    topicTags: [
      "system-design-introduction",
      "interview-basics",
      "interview-overview",
      "requirements",
      "back-of-envelope-estimation",
      "latency-estimation",
      "throughput-estimation",
      "storage-estimation",
      "bandwidth-estimation",
      "capacity-planning"
    ],
    articleParagraphs: [
      "A system design interview is not a memory test for infrastructure names. It is a structured conversation about an ambiguous product goal. Strong candidates make the problem smaller without making it shallow: they clarify the user, identify the core action, ask what must be true at launch, and expose the constraints that would change the design.",
      "The first move is requirements. Functional requirements describe what the system must do, such as uploading a file, following a user, or serving a feed. Non-functional requirements describe how the system must behave, such as low latency, high availability, privacy, durability, throughput, cost control, or graceful degradation. Mixing those two categories too early creates noisy designs because a feature list cannot tell you which failure modes matter.",
      "After requirements, estimates give the design weight. Back-of-the-envelope math is useful because it turns vague scale into pressure: requests per second, bytes per day, storage over retention, read-to-write ratio, cache footprint, and bandwidth. The exact number matters less than the habit of stating assumptions, converting units cleanly, and checking whether the result changes a design choice.",
      "Latency and throughput are related but not interchangeable. Latency is the time one request experiences. Throughput is the amount of work the system completes over time. A design can process many requests but still feel slow to a user, or respond quickly to one user while collapsing under load. Good answers name which metric is being optimized and which cost is being accepted.",
      "Capacity planning combines traffic, storage, bandwidth, replication, and operational margin. If a service receives many reads for the same object, caching may matter more than database scale. If writes are large and must be retained, object storage, partitioning, and retention policy matter early. If freshness is critical, cache invalidation and consistency move from implementation detail to design requirement.",
      "The interview loop is iterative. Clarify, estimate, sketch APIs and data, choose core components, discuss bottlenecks, and revisit tradeoffs. A strong answer sounds less like a final architecture diagram and more like an engineer making reversible decisions while checking them against requirements."
    ]
  },
  "distributed-systems-fundamentals": {
    title: "Systems Across Machines",
    summary: "A primer on the pressures that appear when data, requests, and coordination cross machine boundaries.",
    estimatedReadTime: "6 min",
    topicTags: [
      "distributed-systems",
      "scalability",
      "availability",
      "reliability",
      "fault-tolerance",
      "consistency",
      "cap-theorem",
      "pacelc-theorem",
      "replication",
      "partitioning-sharding",
      "concurrency-atomicity",
      "consensus",
      "quorum",
      "leader-election"
    ],
    articleParagraphs: [
      "A distributed system is a system where the useful behavior depends on multiple machines cooperating. That cooperation creates power and trouble at the same time. You can scale reads, survive a node failure, and place work near users, but you also inherit partial failure, duplicate messages, stale data, clock uncertainty, and coordination cost.",
      "Scalability means the system can handle growth in users, requests, data, or regions. Availability means users can keep receiving service. Reliability means the system behaves correctly over time, not merely that an endpoint returns something. Fault tolerance is the design property that lets the system continue operating when a component fails. These terms overlap in real systems, but in interviews they should stay distinct because each one suggests different mitigations.",
      "Consistency describes what clients can observe after reads and writes. Stronger consistency gives clearer behavior but usually requires more coordination. Weaker consistency can improve availability and latency but forces the product to tolerate stale reads, reconciliation, or conflict handling. The right answer depends on user expectations: money movement, inventory, likes, notifications, and analytics do not need the same guarantees.",
      "CAP is useful only when used carefully. During a network partition, a distributed data system cannot provide both perfect consistency and full availability for all requests. PACELC adds the everyday case: even when there is no partition, systems often trade latency against consistency. This is why strong candidates do not drop theorem names as slogans; they connect them to a specific failure or latency scenario.",
      "Replication and partitioning are the two common shape-shifters. Replication creates copies for read scale, durability, and failover, but it raises consistency questions. Partitioning splits data or traffic so the system can grow, but it introduces routing, hotspots, and rebalancing. Choosing a shard key is not clerical; it is a prediction about access patterns.",
      "Coordination appears when nodes must agree. Consensus, quorum reads and writes, and leader election are tools for making shared decisions despite failure. They are powerful, but they cost latency and operational complexity. In an interview, the key is recognizing when coordination is necessary for correctness and when a simpler eventually consistent path is enough."
    ]
  },
  "core-building-blocks": {
    title: "Choose the Right Block",
    summary: "A primer on common infrastructure components and the requirements that make each one useful or dangerous.",
    estimatedReadTime: "7 min",
    topicTags: [
      "core-building-blocks",
      "dns",
      "load-balancing",
      "caching",
      "cdn",
      "databases",
      "consistent-hashing",
      "bloom-filters",
      "partitioning-sharding",
      "replication-strategies",
      "queues-messaging",
      "pub-sub",
      "rate-limiting",
      "blob-object-storage",
      "distributed-search",
      "logging",
      "monitoring-alerting",
      "task-scheduling",
      "unique-id-generation",
      "sharded-counters"
    ],
    articleParagraphs: [
      "System design building blocks are not decorations. Each one exists because a requirement creates pressure somewhere: users need low latency, writes arrive faster than workers can process them, objects are too large for a relational row, search needs inverted indexes, or traffic must be protected from bursts. The strongest designs choose components from requirements instead of listing every component the candidate knows.",
      "Requests often begin with naming and routing. DNS maps names to endpoints and can participate in failover or geo-routing. Load balancers distribute traffic across healthy service instances. Proxies can add policy, isolation, routing, or protocol translation. These blocks shape the request path before application code ever runs, so they affect latency, failure handling, and operational visibility.",
      "Caching reduces repeated work, but it borrows correctness from time. Client caches, CDN caches, and distributed caches sit in different places and solve different problems. A CDN helps global static or cacheable content; a distributed cache helps hot shared data near services; a client cache saves round trips and bandwidth. Every cache choice needs a freshness story: TTLs, invalidation, write-through, write-around, or acceptance of stale reads.",
      "Storage choices follow access patterns. Relational databases fit structured data, transactions, and expressive queries. Key-value stores fit simple lookups at high scale. Document stores fit aggregate-oriented data with flexible shape. Wide-column stores often fit large sparse or high-write workloads. Indexes speed reads at the cost of writes and storage. Partitioning and replication change scale and availability, but also change operational failure modes.",
      "Messaging blocks decouple time. Queues let producers move on while consumers process later, and they introduce retries, dead-letter paths, idempotency, ordering, and backpressure. Publish-subscribe systems fan events out to many consumers, which is useful when downstream services need independent reactions to the same fact. Asynchronous design improves resilience only if duplicate and delayed work is safe.",
      "Operational blocks make systems survivable. Rate limiters protect services and create fairness. Blob storage handles large objects with metadata and retrieval tradeoffs. Distributed search turns text and documents into queryable indexes, often with freshness lag. Logging, metrics, tracing, monitoring, and alerting help teams see failure before users explain it for them. Task schedulers, unique ID generators, and sharded counters look small on a diagram, but they often decide whether the design survives real traffic."
    ]
  },
  "system-design-trade-offs": {
    title: "Tradeoffs Are the Answer",
    summary: "A primer on comparing credible alternatives with requirements, consequences, and interview-ready language.",
    estimatedReadTime: "5 min",
    topicTags: [
      "tradeoffs",
      "consistency",
      "service-state",
      "rest-rpc",
      "push-pull",
      "batch-stream",
      "sync-async",
      "vertical-horizontal-scaling",
      "latency-throughput",
      "monoliths",
      "microservices",
      "denormalization",
      "caching-tradeoffs",
      "availability-consistency"
    ],
    articleParagraphs: [
      "Most system design decisions are not good versus bad. They are fit versus mismatch. A strong candidate compares alternatives by asking what the system values most: freshness, simplicity, latency, independent deployment, operational clarity, low cost, write throughput, or graceful failure. The explanation matters as much as the component choice.",
      "Consistency tradeoffs are product tradeoffs. Strong consistency is valuable when users must never see conflicting truth, but it can increase latency and reduce availability during failures. Eventual consistency can keep systems responsive and available, but it demands product tolerance for stale data and repair paths. The interview move is to name the user-visible consequence, not just the database behavior.",
      "Service shape affects scaling and operations. Stateless services are easier to scale horizontally and replace after failure. Stateful services can reduce external coordination or keep locality, but they complicate load balancing, failover, and deploys. Monoliths simplify early development and local transactions; microservices improve team and deployment boundaries only when the organization can afford distributed operations.",
      "Communication style changes coupling. REST often fits resource-oriented public APIs and cache-friendly semantics. RPC can fit internal service calls where contracts are explicit and latency matters. Push improves freshness but can create connection and fanout pressure. Pull is simpler and controllable but can waste work or increase staleness. Synchronous calls are direct but brittle across dependency chains; asynchronous paths improve decoupling while adding retries and idempotency concerns.",
      "Data and processing tradeoffs rarely disappear. Denormalization speeds reads by duplicating data, then charges interest on writes and consistency. Caching lowers latency, then charges interest on freshness and invalidation. Batch processing is simpler and efficient for delayed work; streams support fresh continuous decisions but add ordering and replay complexity. The right answer names the bill before choosing the tool."
    ]
  },
  "modern-advanced-topics": {
    title: "Modern Systems Without Hype",
    summary: "A primer on advanced topics as requirement-driven choices rather than impressive words to force into every design.",
    estimatedReadTime: "4 min",
    topicTags: [
      "modern-topics",
      "advanced-topics",
      "event-driven-architecture",
      "streaming-systems",
      "geo-distribution",
      "global-load-balancing",
      "ai-llm-systems",
      "observability",
      "monitoring-alerting",
      "service-discovery"
    ],
    articleParagraphs: [
      "Modern system design topics are useful when they answer a real pressure. Event-driven architecture helps when many parts of a system need to react independently to facts. Streaming helps when delayed batch answers are too stale. Geo-distribution helps when users, data, or resilience goals cross regions. None of these patterns is automatically superior; each one creates operational responsibilities.",
      "Event-driven and streaming systems move complexity into time. Events decouple producers and consumers, but they introduce schema evolution, replay, ordering, duplicate delivery, and observability challenges. Streaming systems add windows, watermarks, delivery guarantees, and stateful processing. In interviews, the strong move is to explain what freshness or fanout requirement justifies that complexity.",
      "Global systems trade latency, availability, and data correctness across geography. Global load balancing can route users by health, capacity, or proximity. Geo-replicated data can reduce latency and improve disaster recovery, but it raises questions about data residency, conflict resolution, failover, and consistency. Region placement is a product decision as much as an infrastructure decision.",
      "AI and LLM-powered systems add new constraints to familiar architecture. Model calls can be slow and expensive. Outputs need evaluation, safety checks, caching, fallback behavior, and observability. A useful design treats the model as one component in a system, not as magic. It names latency budgets, cost controls, prompt and retrieval boundaries, and how failures degrade.",
      "Large-scale observability and service discovery are what keep dynamic systems understandable. Services need to find healthy instances as deployments churn. Operators need logs, metrics, traces, and alerts that describe user impact rather than just machine noise. Advanced systems fail in advanced ways; the design is incomplete if nobody can detect, route around, or explain those failures."
    ]
  }
};
