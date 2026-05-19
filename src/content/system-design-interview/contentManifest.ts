/**
 * @deprecated Authored course content now lives in roomContent.json and is exposed
 * through roomQuestions.ts/courseContent.ts. Keep this file only as historical
 * source-map reference; do not import it from runtime UI/content paths.
 */
export type ContentTopicTag =
  | "advanced-topics"
  | "ai-llm-systems"
  | "availability"
  | "availability-consistency"
  | "back-of-envelope-estimation"
  | "bandwidth-estimation"
  | "batch-stream"
  | "blob-object-storage"
  | "bloom-filters"
  | "caching"
  | "caching-tradeoffs"
  | "capacity-planning"
  | "cap-theorem"
  | "cdn"
  | "client-caching"
  | "concurrency-atomicity"
  | "consensus"
  | "consistency"
  | "consistent-hashing"
  | "core-building-blocks"
  | "databases"
  | "denormalization"
  | "distributed-caching"
  | "distributed-search"
  | "distributed-systems"
  | "dns"
  | "document-databases"
  | "event-driven-architecture"
  | "fault-tolerance"
  | "functional-requirements"
  | "geo-distribution"
  | "global-load-balancing"
  | "indexes"
  | "interview-basics"
  | "interview-overview"
  | "key-value-store"
  | "latency-estimation"
  | "latency-throughput"
  | "leader-election"
  | "load-balancing"
  | "logging"
  | "microservices"
  | "modern-topics"
  | "monitoring-alerting"
  | "monoliths"
  | "non-functional-requirements"
  | "nosql"
  | "object-storage"
  | "observability"
  | "pacelc-theorem"
  | "partitioning-sharding"
  | "proxies"
  | "pub-sub"
  | "push-pull"
  | "queues-messaging"
  | "quorum"
  | "rate-limiting"
  | "reliability"
  | "replication"
  | "replication-strategies"
  | "requirements"
  | "rest-rpc"
  | "scalability"
  | "service-discovery"
  | "service-state"
  | "sharded-counters"
  | "sql"
  | "storage-estimation"
  | "streaming-systems"
  | "sync-async"
  | "system-design-introduction"
  | "task-scheduling"
  | "throughput-estimation"
  | "tradeoffs"
  | "unique-id-generation"
  | "vertical-horizontal-scaling"
  | "wide-column-databases";

export type ReadingPrompt = {
  id: string;
  title: string;
  intent: string;
  topicTags: ContentTopicTag[];
};

export type QuestionGenerationGuidance = {
  targetChallengeCount: number;
  allowedTypes: Array<"multiple-choice" | "matching" | "sorting">;
  interactionFocus: string[];
  answerQuality: string[];
};

export type ContentRoom = {
  id: string;
  title: string;
  objective: string;
  topicTags: ContentTopicTag[];
  readingPromptIds: string[];
  questionGuidance: QuestionGenerationGuidance;
};

export type ContentFloor = {
  id: string;
  title: string;
  summary: string;
  learningObjectives: string[];
  sourceTopics: string[];
  topicTags: ContentTopicTag[];
  readingPrompts: ReadingPrompt[];
  rooms: ContentRoom[];
};

export type SystemDesignInterviewContentManifest = {
  courseId: string;
  buildingTitle: string;
  learningObjectives: string[];
  sourceTopics: string[];
  sourcePolicy: string;
  generationNotes: string[];
  validationRules: string[];
  floors: ContentFloor[];
};

export type ContentManifestValidationResult = {
  valid: boolean;
  errors: string[];
  floorCount: number;
  roomCount: number;
};

const CANONICAL_FLOOR_COUNT = 5;
const CANONICAL_ROOM_COUNT = 71;

const defaultQuestionGuidance = {
  targetChallengeCount: 10,
  allowedTypes: ["multiple-choice", "matching", "sorting"],
  answerQuality: [
    "Multiple-choice distractors must be plausible interview mistakes, not joke answers.",
    "Every explanation must state why the best answer wins and why tempting alternatives fail.",
    "Question prompts should reuse the room topic tags and the optional reading prompt vocabulary."
  ]
} satisfies Pick<QuestionGenerationGuidance, "targetChallengeCount" | "allowedTypes" | "answerQuality">;

function room(
  id: string,
  title: string,
  objective: string,
  topicTags: ContentTopicTag[],
  readingPromptId: string,
  interactionFocus: string[]
): ContentRoom {
  return {
    id,
    title,
    objective,
    topicTags,
    readingPromptIds: [readingPromptId],
    questionGuidance: {
      ...defaultQuestionGuidance,
      interactionFocus
    }
  };
}

export const systemDesignInterviewContentManifest = {
  courseId: "system-design-interview-prep",
  buildingTitle: "System Design Interview Preparation",
  learningObjectives: [
    "Structure ambiguous system design prompts into requirements, constraints, estimates, and checkpoints.",
    "Reason about distributed systems fundamentals and common failure modes.",
    "Choose core building blocks based on access patterns, reliability goals, scale, and interview tradeoffs.",
    "Compare system design tradeoffs with practical interview language.",
    "Recognize modern architecture topics that appear in current system design interviews."
  ],
  sourceTopics: [
    "Introduction to System Design",
    "What is System Design?",
    "Why System Design matters",
    "System Design interview overview",
    "How to answer System Design questions",
    "Back-of-the-envelope estimation",
    "Latency calculations",
    "Throughput calculations",
    "Storage estimation",
    "Bandwidth estimation",
    "Functional vs non-functional requirements",
    "Capacity planning basics",
    "Distributed Systems Fundamentals",
    "Scalability",
    "Availability",
    "Reliability",
    "Fault tolerance",
    "Consistency",
    "CAP theorem",
    "PACELC theorem",
    "Replication",
    "Partitioning / sharding",
    "Concurrency & atomicity",
    "Consensus",
    "Quorum",
    "Leader election",
    "Core Building Blocks",
    "Domain Name System (DNS)",
    "Load Balancers",
    "Caching",
    "Client caching",
    "CDN caching",
    "Distributed caching",
    "Content Delivery Networks (CDNs)",
    "Databases",
    "SQL vs NoSQL",
    "Key-value stores",
    "Wide-column databases",
    "Document databases",
    "Consistent Hashing",
    "Bloom Filters",
    "Data Partitioning",
    "Replication Strategies",
    "Indexes",
    "Proxies",
    "Queues & Messaging Systems",
    "Publish-Subscribe Systems",
    "Rate Limiters",
    "Blob/Object Storage",
    "Distributed Search",
    "Logging Systems",
    "Monitoring & Alerting",
    "Distributed Task Scheduling",
    "Unique ID Generators / Sequencers",
    "Sharded Counters",
    "System Design Trade-offs",
    "Strong vs eventual consistency",
    "Stateful vs stateless services",
    "REST vs RPC",
    "Push vs pull",
    "Batch vs stream processing",
    "Synchronous vs asynchronous communication",
    "Vertical vs horizontal scaling",
    "Latency vs throughput",
    "Monoliths vs microservices",
    "Denormalization trade-offs",
    "Caching trade-offs",
    "Availability vs consistency",
    "Modern / Advanced Topics",
    "Event-driven architectures",
    "Streaming systems",
    "Geo-distributed systems",
    "Global load balancing",
    "AI/LLM-powered systems",
    "Large-scale observability",
    "Service discovery"
  ],
  sourcePolicy:
    "Use public course maps, including Educative/Grokking table-of-contents headings, only as topic scaffolding. All Bytewise readings, questions, explanations, examples, and answer choices must be original.",
  generationNotes: [
    "The five canonical floors and their room names come from the product owner's supplied course map.",
    "Every listed room is a real Room, not a subtopic or question cluster.",
    "Do not seed the full question bank in this manifest; use it as the source of truth for generation and validation.",
    "Optional floor reading and room questions must share topic tags so literature and challenges feel connected.",
    "Rooms should target 10+ challenges; review rooms can mix all available question types."
  ],
  validationRules: [
    "The manifest must contain exactly 5 floors.",
    "The manifest must contain exactly 71 rooms.",
    "Each room has at least 10 planned challenges.",
    "Each room has at least one topic tag.",
    "Each room references a valid reading prompt from its floor.",
    "Reading prompt topic tags overlap with the room topic tags that use them.",
    "Multiple-choice questions use at least three plausible options.",
    "Question explanations address both the correct answer and the relevant distractor misconception.",
    "Old temporary floor titles must not appear in the canonical manifest."
  ],
  floors: [
    {
      id: "introduction-to-system-design",
      title: "Introduction to System Design",
      summary: "Learn the interview frame: what system design is, how to answer prompts, and how to estimate system scale.",
      learningObjectives: [
        "Explain what system design means in an interview setting.",
        "Break prompts into requirements, estimates, and first design moves.",
        "Use quick calculations for latency, throughput, storage, bandwidth, and capacity planning."
      ],
      sourceTopics: [
        "What is System Design?",
        "Why System Design matters",
        "System Design interview overview",
        "How to answer System Design questions",
        "Back-of-the-envelope estimation",
        "Latency calculations",
        "Throughput calculations",
        "Storage estimation",
        "Bandwidth estimation",
        "Functional vs non-functional requirements",
        "Capacity planning basics"
      ],
      topicTags: [
        "system-design-introduction",
        "interview-basics",
        "interview-overview",
        "requirements",
        "back-of-envelope-estimation",
        "capacity-planning"
      ],
      readingPrompts: [
        {
          id: "introduction-to-system-design-briefing",
          title: "Design the Conversation",
          intent: "Introduce system design as a structured interview conversation that combines requirements, estimates, and tradeoffs.",
          topicTags: [
            "system-design-introduction",
            "interview-basics",
            "interview-overview",
            "requirements",
            "latency-estimation",
            "back-of-envelope-estimation",
            "capacity-planning"
          ]
        }
      ],
      rooms: [
        room("what-is-system-design", "What is System Design?", "Define system design as the practice of shaping components, data, and tradeoffs into a reliable system.", ["system-design-introduction", "interview-basics"], "introduction-to-system-design-briefing", ["concept definition", "system boundary judgment", "component-role matching"]),
        room("why-system-design-matters", "Why System Design matters", "Recognize why design decisions affect scale, reliability, cost, and user experience.", ["system-design-introduction", "tradeoffs", "reliability", "scalability"], "introduction-to-system-design-briefing", ["impact judgment", "tradeoff recognition", "requirement prioritization"]),
        room("system-design-interview-overview", "System Design interview overview", "Understand the shape, timing, and expectations of a typical system design interview.", ["interview-overview", "interview-basics"], "introduction-to-system-design-briefing", ["interview flow sorting", "best next move", "expectation matching"]),
        room("how-to-answer-system-design-questions", "How to answer System Design questions", "Practice moving from clarifying questions to requirements, estimates, APIs, components, and tradeoffs.", ["interview-basics", "requirements", "tradeoffs"], "introduction-to-system-design-briefing", ["answer sequence sorting", "clarifying question selection", "scope control"]),
        room("back-of-the-envelope-estimation", "Back-of-the-envelope estimation", "Use rough assumptions to convert product scale into system pressure.", ["back-of-envelope-estimation", "capacity-planning"], "introduction-to-system-design-briefing", ["assumption selection", "estimation flow", "sanity checking"]),
        room("latency-calculations", "Latency calculations", "Estimate latency contributors and identify which design choices change response time.", ["latency-estimation", "latency-throughput"], "introduction-to-system-design-briefing", ["latency source matching", "calculation ordering", "tradeoff judgment"]),
        room("throughput-calculations", "Throughput calculations", "Translate traffic assumptions into request rates and processing pressure.", ["throughput-estimation", "latency-throughput", "capacity-planning"], "introduction-to-system-design-briefing", ["rate conversion", "bottleneck identification", "unit reasoning"]),
        room("storage-estimation", "Storage estimation", "Estimate storage needs from record size, write rate, retention, and replication assumptions.", ["storage-estimation", "capacity-planning", "replication"], "introduction-to-system-design-briefing", ["storage math", "assumption selection", "retention tradeoffs"]),
        room("bandwidth-estimation", "Bandwidth estimation", "Estimate data transfer needs and connect bandwidth pressure to architecture choices.", ["bandwidth-estimation", "capacity-planning"], "introduction-to-system-design-briefing", ["bandwidth math", "unit conversion", "traffic pattern judgment"]),
        room("functional-vs-non-functional-requirements", "Functional vs non-functional requirements", "Separate what the system must do from how well it must behave under constraints.", ["functional-requirements", "non-functional-requirements", "requirements"], "introduction-to-system-design-briefing", ["requirement classification", "scope judgment", "tradeoff setup"]),
        room("capacity-planning-basics", "Capacity planning basics", "Combine traffic, storage, bandwidth, and reliability estimates into a first capacity plan.", ["capacity-planning", "back-of-envelope-estimation", "scalability"], "introduction-to-system-design-briefing", ["capacity synthesis", "bottleneck identification", "estimate critique"])
      ]
    },
    {
      id: "distributed-systems-fundamentals",
      title: "Distributed Systems Fundamentals",
      summary: "Build the conceptual base for systems that span many machines and fail in partial, messy ways.",
      learningObjectives: [
        "Explain reliability, availability, scalability, and fault tolerance as separate pressures.",
        "Reason about consistency, replication, sharding, consensus, quorum, and leader election.",
        "Recognize how distributed systems trade latency, coordination, and correctness."
      ],
      sourceTopics: [
        "Scalability",
        "Availability",
        "Reliability",
        "Fault tolerance",
        "Consistency",
        "CAP theorem",
        "PACELC theorem",
        "Replication",
        "Partitioning / sharding",
        "Concurrency & atomicity",
        "Consensus",
        "Quorum",
        "Leader election"
      ],
      topicTags: [
        "distributed-systems",
        "scalability",
        "availability",
        "reliability",
        "fault-tolerance",
        "consistency",
        "replication",
        "partitioning-sharding"
      ],
      readingPrompts: [
        {
          id: "distributed-systems-fundamentals-briefing",
          title: "Systems Across Machines",
          intent: "Explain the core pressures that appear when data, requests, and coordination cross machine boundaries.",
          topicTags: [
            "distributed-systems",
            "scalability",
            "availability",
            "reliability",
            "fault-tolerance",
            "consistency",
            "replication",
            "partitioning-sharding"
          ]
        }
      ],
      rooms: [
        room("scalability", "Scalability", "Identify whether a system can handle growth in users, requests, data, or regions.", ["scalability", "distributed-systems"], "distributed-systems-fundamentals-briefing", ["growth pressure classification", "scaling strategy", "bottleneck recognition"]),
        room("availability", "Availability", "Reason about uptime targets and user-visible service continuity.", ["availability", "distributed-systems"], "distributed-systems-fundamentals-briefing", ["availability math", "failure impact judgment", "mitigation matching"]),
        room("reliability", "Reliability", "Distinguish reliable behavior from simple uptime and connect reliability to correctness over time.", ["reliability", "distributed-systems"], "distributed-systems-fundamentals-briefing", ["quality classification", "failure scenario judgment", "mitigation matching"]),
        room("fault-tolerance", "Fault tolerance", "Recognize how systems continue operating when components fail.", ["fault-tolerance", "reliability", "availability"], "distributed-systems-fundamentals-briefing", ["failure-to-mitigation matching", "redundancy judgment", "degradation strategy"]),
        room("consistency", "Consistency", "Explain how clients observe data and why stronger consistency costs coordination.", ["consistency", "distributed-systems"], "distributed-systems-fundamentals-briefing", ["read/write behavior", "consistency tradeoffs", "scenario classification"]),
        room("cap-theorem", "CAP theorem", "Use CAP carefully to discuss network partitions, consistency, and availability tradeoffs.", ["cap-theorem", "consistency", "availability", "partitioning-sharding"], "distributed-systems-fundamentals-briefing", ["theorem application", "partition scenario judgment", "misconception spotting"]),
        room("pacelc-theorem", "PACELC theorem", "Use PACELC to reason about latency and consistency tradeoffs when partitions are absent.", ["pacelc-theorem", "consistency", "latency-throughput"], "distributed-systems-fundamentals-briefing", ["latency-consistency tradeoffs", "theorem application", "scenario critique"]),
        room("replication", "Replication", "Explain why copies improve read scale and availability while complicating consistency.", ["replication", "availability", "consistency", "scalability"], "distributed-systems-fundamentals-briefing", ["replication role matching", "consistency risk", "failure handling"]),
        room("partitioning-sharding", "Partitioning / sharding", "Split data or traffic across nodes while preserving routing and operational clarity.", ["partitioning-sharding", "scalability", "databases"], "distributed-systems-fundamentals-briefing", ["shard key judgment", "routing sequence", "hotspot detection"]),
        room("concurrency-atomicity", "Concurrency & atomicity", "Identify race conditions and atomic operations in shared-state systems.", ["concurrency-atomicity", "consistency"], "distributed-systems-fundamentals-briefing", ["race condition spotting", "atomicity judgment", "correctness tradeoffs"]),
        room("consensus", "Consensus", "Understand when nodes need agreement and why consensus is expensive but powerful.", ["consensus", "distributed-systems", "fault-tolerance"], "distributed-systems-fundamentals-briefing", ["agreement scenario matching", "cost judgment", "failure model recognition"]),
        room("quorum", "Quorum", "Use read and write quorums to reason about consistency, availability, and latency.", ["quorum", "consistency", "availability", "replication"], "distributed-systems-fundamentals-briefing", ["quorum math", "read/write tradeoffs", "consistency judgment"]),
        room("leader-election", "Leader election", "Explain how systems choose a coordinator and recover when leadership changes.", ["leader-election", "consensus", "fault-tolerance"], "distributed-systems-fundamentals-briefing", ["coordination flow", "failure handling", "role matching"])
      ]
    },
    {
      id: "core-building-blocks",
      title: "Core Building Blocks",
      summary: "Learn the reusable components candidates combine when designing scalable systems.",
      learningObjectives: [
        "Map common infrastructure components to the problems they solve.",
        "Choose storage, caching, messaging, search, observability, and scheduling blocks based on requirements.",
        "Spot common misuse of building blocks in interview designs."
      ],
      sourceTopics: [
        "Domain Name System (DNS)",
        "Load Balancers",
        "Caching",
        "Client caching",
        "CDN caching",
        "Distributed caching",
        "Content Delivery Networks (CDNs)",
        "Databases",
        "SQL vs NoSQL",
        "Key-value stores",
        "Wide-column databases",
        "Document databases",
        "Consistent Hashing",
        "Bloom Filters",
        "Data Partitioning",
        "Replication Strategies",
        "Indexes",
        "Proxies",
        "Queues & Messaging Systems",
        "Publish-Subscribe Systems",
        "Rate Limiters",
        "Blob/Object Storage",
        "Distributed Search",
        "Logging Systems",
        "Monitoring & Alerting",
        "Distributed Task Scheduling",
        "Unique ID Generators / Sequencers",
        "Sharded Counters"
      ],
      topicTags: [
        "core-building-blocks",
        "dns",
        "load-balancing",
        "caching",
        "cdn",
        "databases",
        "queues-messaging",
        "pub-sub",
        "rate-limiting",
        "monitoring-alerting"
      ],
      readingPrompts: [
        {
          id: "core-building-blocks-briefing",
          title: "Choose the Right Block",
          intent: "Frame building blocks as reusable tools selected by access pattern, scale, correctness, and operational needs.",
          topicTags: [
            "core-building-blocks",
            "dns",
            "load-balancing",
            "caching",
            "cdn",
            "databases",
            "consistent-hashing",
            "replication-strategies",
            "blob-object-storage",
            "queues-messaging",
            "pub-sub",
            "rate-limiting",
            "task-scheduling",
            "unique-id-generation",
            "sharded-counters",
            "monitoring-alerting"
          ]
        }
      ],
      rooms: [
        room("domain-name-system-dns", "Domain Name System (DNS)", "Explain how names resolve to service endpoints and where DNS affects latency, routing, and failover.", ["dns", "core-building-blocks"], "core-building-blocks-briefing", ["component role matching", "request lifecycle ordering", "routing tradeoffs"]),
        room("load-balancers", "Load Balancers", "Choose load balancing strategies that distribute traffic and protect service health.", ["load-balancing", "availability", "scalability"], "core-building-blocks-briefing", ["strategy selection", "health check judgment", "traffic distribution"]),
        room("caching", "Caching", "Use caching to reduce repeated work while managing freshness and invalidation risk.", ["caching", "caching-tradeoffs", "latency-estimation"], "core-building-blocks-briefing", ["cache fit judgment", "freshness tradeoffs", "invalidation scenarios"]),
        room("client-caching", "Client caching", "Reason about browser or device-side caching and its impact on latency, freshness, and bandwidth.", ["client-caching", "caching", "bandwidth-estimation"], "core-building-blocks-briefing", ["cache location matching", "freshness judgment", "bandwidth reduction"]),
        room("cdn-caching", "CDN caching", "Explain edge caching behavior and when CDN caches help or hurt correctness.", ["cdn", "caching", "caching-tradeoffs"], "core-building-blocks-briefing", ["edge cache scenarios", "ttl judgment", "freshness tradeoffs"]),
        room("distributed-caching", "Distributed caching", "Use distributed caches for shared hot data while handling consistency and failure modes.", ["distributed-caching", "caching", "consistency"], "core-building-blocks-briefing", ["hot key detection", "failure handling", "cache consistency"]),
        room("content-delivery-networks-cdns", "Content Delivery Networks (CDNs)", "Choose CDNs for global content delivery and understand their routing, caching, and invalidation responsibilities.", ["cdn", "geo-distribution", "latency-estimation"], "core-building-blocks-briefing", ["component role matching", "global latency judgment", "cache invalidation"]),
        room("databases", "Databases", "Pick database responsibilities based on data model, access patterns, consistency, and scale.", ["databases", "consistency", "scalability"], "core-building-blocks-briefing", ["storage fit", "access pattern judgment", "consistency tradeoffs"]),
        room("sql-vs-nosql", "SQL vs NoSQL", "Compare relational and NoSQL choices using schema, query, consistency, and scaling needs.", ["sql", "nosql", "databases"], "core-building-blocks-briefing", ["database tradeoffs", "query pattern matching", "schema judgment"]),
        room("key-value-stores", "Key-value stores", "Use key-value stores for simple high-scale lookups and understand their limitations.", ["key-value-store", "databases", "scalability"], "core-building-blocks-briefing", ["access pattern matching", "data model limits", "scale judgment"]),
        room("wide-column-databases", "Wide-column databases", "Recognize when wide-column stores fit high-write or large sparse dataset patterns.", ["wide-column-databases", "nosql", "databases"], "core-building-blocks-briefing", ["store fit", "write pattern judgment", "partitioning reasoning"]),
        room("document-databases", "Document databases", "Use document databases for aggregate-oriented data and flexible schemas.", ["document-databases", "nosql", "databases"], "core-building-blocks-briefing", ["schema flexibility", "query pattern matching", "data modeling"]),
        room("consistent-hashing", "Consistent Hashing", "Apply consistent hashing to reduce remapping when nodes join or leave.", ["consistent-hashing", "partitioning-sharding", "distributed-caching"], "core-building-blocks-briefing", ["hash ring ordering", "remapping judgment", "load distribution"]),
        room("bloom-filters", "Bloom Filters", "Use Bloom filters to cheaply test possible membership while accepting false positives.", ["bloom-filters", "databases", "distributed-search"], "core-building-blocks-briefing", ["probabilistic judgment", "false positive reasoning", "component fit"]),
        room("data-partitioning", "Data Partitioning", "Choose partitioning strategies that distribute data without creating severe hotspots.", ["partitioning-sharding", "databases", "scalability"], "core-building-blocks-briefing", ["partition key selection", "hotspot detection", "routing tradeoffs"]),
        room("replication-strategies", "Replication Strategies", "Compare replication approaches for read scale, failover, and consistency needs.", ["replication-strategies", "replication", "availability", "consistency"], "core-building-blocks-briefing", ["replication strategy matching", "failover judgment", "consistency risks"]),
        room("indexes", "Indexes", "Understand how indexes speed reads while adding write, storage, and operational costs.", ["indexes", "databases", "latency-throughput"], "core-building-blocks-briefing", ["read/write tradeoffs", "query planning", "storage cost judgment"]),
        room("proxies", "Proxies", "Use proxies to mediate traffic, policy, routing, and isolation between clients and services.", ["proxies", "load-balancing", "service-discovery"], "core-building-blocks-briefing", ["component role matching", "traffic control", "boundary placement"]),
        room("queues-messaging-systems", "Queues & Messaging Systems", "Use queues to decouple producers and consumers while managing retries, ordering, and backpressure.", ["queues-messaging", "sync-async", "reliability"], "core-building-blocks-briefing", ["async fit judgment", "retry flow", "backpressure scenarios"]),
        room("publish-subscribe-systems", "Publish-Subscribe Systems", "Choose pub-sub when events need fanout without tight producer-consumer coupling.", ["pub-sub", "event-driven-architecture", "queues-messaging"], "core-building-blocks-briefing", ["fanout matching", "event flow sorting", "coupling tradeoffs"]),
        room("rate-limiters", "Rate Limiters", "Apply rate limiters to protect services, enforce fairness, and absorb abusive traffic.", ["rate-limiting", "availability", "scalability"], "core-building-blocks-briefing", ["algorithm matching", "fairness judgment", "protection scenarios"]),
        room("blob-object-storage", "Blob/Object Storage", "Use object storage for large immutable or semi-mutable objects and understand retrieval tradeoffs.", ["blob-object-storage", "object-storage", "storage-estimation"], "core-building-blocks-briefing", ["storage fit", "metadata judgment", "access pattern matching"]),
        room("distributed-search", "Distributed Search", "Use distributed search systems for indexing and querying large text or document corpora.", ["distributed-search", "indexes", "databases"], "core-building-blocks-briefing", ["indexing flow", "query tradeoffs", "freshness judgment"]),
        room("logging-systems", "Logging Systems", "Design logging paths that support debugging and audit needs without overwhelming the system.", ["logging", "monitoring-alerting", "observability"], "core-building-blocks-briefing", ["signal classification", "write volume judgment", "retention tradeoffs"]),
        room("monitoring-alerting", "Monitoring & Alerting", "Choose metrics and alerts that reveal user impact and system health.", ["monitoring-alerting", "reliability", "availability"], "core-building-blocks-briefing", ["metric-to-meaning matching", "alert quality", "health signal judgment"]),
        room("distributed-task-scheduling", "Distributed Task Scheduling", "Coordinate background work across workers while handling retries, timing, and duplicate execution.", ["task-scheduling", "reliability", "concurrency-atomicity"], "core-building-blocks-briefing", ["workflow ordering", "retry judgment", "duplicate handling"]),
        room("unique-id-generators-sequencers", "Unique ID Generators / Sequencers", "Generate unique or ordered identifiers without creating fragile bottlenecks.", ["unique-id-generation", "consensus", "scalability"], "core-building-blocks-briefing", ["id strategy selection", "ordering tradeoffs", "bottleneck detection"]),
        room("sharded-counters", "Sharded Counters", "Scale high-write counters by splitting updates while preserving useful aggregate reads.", ["sharded-counters", "scalability", "consistency"], "core-building-blocks-briefing", ["counter strategy", "write hotspot detection", "accuracy tradeoffs"])
      ]
    },
    {
      id: "system-design-trade-offs",
      title: "System Design Trade-offs",
      summary: "Practice comparing credible alternatives and explaining why one choice fits a specific requirement set.",
      learningObjectives: [
        "Compare common architecture alternatives using requirements rather than slogans.",
        "Explain tradeoffs involving consistency, service shape, communication style, scaling, and data modeling.",
        "Choose the stronger option under a specific interview scenario."
      ],
      sourceTopics: [
        "Strong vs eventual consistency",
        "Stateful vs stateless services",
        "REST vs RPC",
        "Push vs pull",
        "Batch vs stream processing",
        "Synchronous vs asynchronous communication",
        "Vertical vs horizontal scaling",
        "Latency vs throughput",
        "Monoliths vs microservices",
        "Denormalization trade-offs",
        "Caching trade-offs",
        "Availability vs consistency"
      ],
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
        "availability-consistency"
      ],
      readingPrompts: [
        {
          id: "system-design-trade-offs-briefing",
          title: "Tradeoffs Are the Answer",
          intent: "Teach learners to compare plausible design choices through requirements, constraints, and consequences.",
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
            "availability-consistency"
          ]
        }
      ],
      rooms: [
        room("strong-vs-eventual-consistency", "Strong vs eventual consistency", "Choose the right consistency model based on user expectations and coordination costs.", ["consistency", "tradeoffs"], "system-design-trade-offs-briefing", ["consistency scenario judgment", "coordination cost", "user impact"]),
        room("stateful-vs-stateless-services", "Stateful vs stateless services", "Compare service state placement and its impact on scaling, failover, and simplicity.", ["service-state", "scalability", "fault-tolerance"], "system-design-trade-offs-briefing", ["state placement judgment", "scaling tradeoffs", "failure handling"]),
        room("rest-vs-rpc", "REST vs RPC", "Choose API styles based on resource modeling, latency, coupling, and operational needs.", ["rest-rpc", "tradeoffs"], "system-design-trade-offs-briefing", ["api style matching", "coupling judgment", "latency tradeoffs"]),
        room("push-vs-pull", "Push vs pull", "Decide whether consumers should receive updates or ask for them based on freshness and scale.", ["push-pull", "latency-throughput"], "system-design-trade-offs-briefing", ["communication mode selection", "freshness judgment", "load tradeoffs"]),
        room("batch-vs-stream-processing", "Batch vs stream processing", "Compare delayed bulk processing with continuous event processing.", ["batch-stream", "streaming-systems"], "system-design-trade-offs-briefing", ["processing model matching", "latency judgment", "complexity tradeoffs"]),
        room("synchronous-vs-asynchronous-communication", "Synchronous vs asynchronous communication", "Choose communication style based on latency, reliability, coupling, and retry behavior.", ["sync-async", "queues-messaging", "reliability"], "system-design-trade-offs-briefing", ["communication tradeoffs", "retry scenarios", "coupling judgment"]),
        room("vertical-vs-horizontal-scaling", "Vertical vs horizontal scaling", "Compare scaling up with scaling out and identify when each move breaks down.", ["vertical-horizontal-scaling", "scalability"], "system-design-trade-offs-briefing", ["scaling strategy", "bottleneck judgment", "cost tradeoffs"]),
        room("latency-vs-throughput", "Latency vs throughput", "Reason about response speed, total work processed, and the tradeoffs between them.", ["latency-throughput", "latency-estimation", "throughput-estimation"], "system-design-trade-offs-briefing", ["metric distinction", "optimization tradeoffs", "scenario classification"]),
        room("monoliths-vs-microservices", "Monoliths vs microservices", "Compare deployment, ownership, latency, reliability, and operational complexity across service boundaries.", ["monoliths", "microservices", "tradeoffs"], "system-design-trade-offs-briefing", ["architecture style judgment", "complexity tradeoffs", "boundary selection"]),
        room("denormalization-trade-offs", "Denormalization trade-offs", "Use duplicated data to improve reads while managing consistency and write complexity.", ["denormalization", "databases", "consistency"], "system-design-trade-offs-briefing", ["data modeling tradeoffs", "read/write judgment", "consistency risk"]),
        room("caching-trade-offs", "Caching trade-offs", "Choose caching approaches while balancing latency, cost, freshness, and invalidation complexity.", ["caching-tradeoffs", "caching", "consistency"], "system-design-trade-offs-briefing", ["cache strategy", "freshness judgment", "invalidation tradeoffs"]),
        room("availability-vs-consistency", "Availability vs consistency", "Explain when a system should prefer continued service over the freshest possible data.", ["availability-consistency", "availability", "consistency"], "system-design-trade-offs-briefing", ["tradeoff judgment", "failure scenario classification", "user impact"])
      ]
    },
    {
      id: "modern-advanced-topics",
      title: "Modern / Advanced Topics",
      summary: "Survey current architecture topics that increasingly shape modern system design interviews.",
      learningObjectives: [
        "Recognize advanced patterns without overusing them.",
        "Explain when global, event-driven, streaming, AI, observability, and discovery systems matter.",
        "Connect modern topics back to requirements, scale, reliability, and operability."
      ],
      sourceTopics: [
        "Event-driven architectures",
        "Streaming systems",
        "Geo-distributed systems",
        "Global load balancing",
        "AI/LLM-powered systems",
        "Large-scale observability",
        "Service discovery"
      ],
      topicTags: [
        "modern-topics",
        "advanced-topics",
        "event-driven-architecture",
        "streaming-systems",
        "geo-distribution",
        "global-load-balancing",
        "ai-llm-systems",
        "monitoring-alerting",
        "service-discovery"
      ],
      readingPrompts: [
        {
          id: "modern-advanced-topics-briefing",
          title: "Modern Systems Without Hype",
          intent: "Frame advanced topics as requirement-driven choices rather than buzzwords to drop into every interview.",
          topicTags: [
            "modern-topics",
            "advanced-topics",
            "event-driven-architecture",
            "streaming-systems",
            "geo-distribution",
            "global-load-balancing",
            "ai-llm-systems",
            "monitoring-alerting",
            "service-discovery"
          ]
        }
      ],
      rooms: [
        room("event-driven-architectures", "Event-driven architectures", "Use events to decouple producers and consumers while managing ordering, replay, and observability.", ["event-driven-architecture", "pub-sub", "queues-messaging"], "modern-advanced-topics-briefing", ["event flow matching", "coupling tradeoffs", "failure handling"]),
        room("streaming-systems", "Streaming systems", "Reason about continuous data processing, windows, ordering, and delivery guarantees.", ["streaming-systems", "batch-stream", "reliability"], "modern-advanced-topics-briefing", ["stream processing concepts", "ordering judgment", "guarantee tradeoffs"]),
        room("geo-distributed-systems", "Geo-distributed systems", "Design across regions while balancing latency, failover, data placement, and consistency.", ["geo-distribution", "consistency", "availability", "latency-estimation"], "modern-advanced-topics-briefing", ["region placement", "failover tradeoffs", "consistency judgment"]),
        room("global-load-balancing", "Global load balancing", "Route users across regions based on latency, health, capacity, and failover needs.", ["global-load-balancing", "load-balancing", "geo-distribution"], "modern-advanced-topics-briefing", ["routing strategy", "health signal judgment", "global failover"]),
        room("ai-llm-powered-systems", "AI/LLM-powered systems", "Recognize system design concerns around model calls, latency, cost, safety, caching, and evaluation.", ["ai-llm-systems", "latency-estimation", "caching", "monitoring-alerting"], "modern-advanced-topics-briefing", ["ai system constraints", "latency-cost tradeoffs", "evaluation signals"]),
        room("large-scale-observability", "Large-scale observability", "Use logs, metrics, traces, and alerts to understand complex production behavior.", ["monitoring-alerting", "logging", "reliability"], "modern-advanced-topics-briefing", ["signal-to-use matching", "debug flow", "alert judgment"]),
        room("service-discovery", "Service discovery", "Help services locate healthy instances while handling churn, routing, and deployment changes.", ["service-discovery", "load-balancing", "availability"], "modern-advanced-topics-briefing", ["discovery flow", "health matching", "routing tradeoffs"])
      ]
    }
  ]
} satisfies SystemDesignInterviewContentManifest;

export function validateSystemDesignInterviewContentManifest(
  manifest: SystemDesignInterviewContentManifest = systemDesignInterviewContentManifest
): ContentManifestValidationResult {
  const errors: string[] = [];
  const roomCount = manifest.floors.reduce((count, floor) => count + floor.rooms.length, 0);
  const oldTemporaryFloorTitles = new Set([
    ["Interview", "Operating System"].join(" "),
    ["Distributed Systems", "Primitives"].join(" "),
    ["Quality", "and Capacity"].join(" "),
    ["Data and Storage", "Blocks"].join(" "),
    ["Coordination and Control", "Blocks"].join(" ")
  ]);

  if (manifest.floors.length !== CANONICAL_FLOOR_COUNT) {
    errors.push(`Expected ${CANONICAL_FLOOR_COUNT} floors, found ${manifest.floors.length}.`);
  }

  if (roomCount !== CANONICAL_ROOM_COUNT) {
    errors.push(`Expected ${CANONICAL_ROOM_COUNT} rooms, found ${roomCount}.`);
  }

  for (const floor of manifest.floors) {
    if (oldTemporaryFloorTitles.has(floor.title)) {
      errors.push(`Old temporary floor title remains: ${floor.title}.`);
    }

    const readingPromptIds = new Set(floor.readingPrompts.map((prompt) => prompt.id));

    for (const roomItem of floor.rooms) {
      if (roomItem.questionGuidance.targetChallengeCount < 10) {
        errors.push(`${roomItem.id} targets fewer than 10 challenges.`);
      }

      if (roomItem.topicTags.length === 0) {
        errors.push(`${roomItem.id} has no topic tags.`);
      }

      for (const readingPromptId of roomItem.readingPromptIds) {
        if (!readingPromptIds.has(readingPromptId)) {
          errors.push(`${roomItem.id} references missing reading prompt ${readingPromptId}.`);
        }
      }

      const readingTags = floor.readingPrompts
        .filter((prompt) => roomItem.readingPromptIds.includes(prompt.id))
        .flatMap((prompt) => prompt.topicTags);
      const hasReadingOverlap = roomItem.topicTags.some((tag) => readingTags.includes(tag));

      if (!hasReadingOverlap) {
        errors.push(`${roomItem.id} has no topic tag overlap with its reading prompt.`);
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    floorCount: manifest.floors.length,
    roomCount
  };
}
