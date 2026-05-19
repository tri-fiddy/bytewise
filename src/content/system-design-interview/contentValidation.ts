import { systemDesignFloorArticles } from "@/content/system-design-interview/floorArticles";
import {
  systemDesignAuthoredContentBundle,
  systemDesignQuestionsByRoom,
  type SystemDesignAuthoredFloorContent
} from "@/content/system-design-interview/roomQuestions";
import type { Question } from "@/types/question";

export type SystemDesignCourseContentValidationResult = {
  valid: boolean;
  errors: string[];
  floorCount: number;
  roomCount: number;
  questionCount: number;
};

const canonicalFloorRoomIds: Record<string, string[]> = {
  "introduction-to-system-design": [
    "what-is-system-design",
    "why-system-design-matters",
    "system-design-interview-overview",
    "how-to-answer-system-design-questions",
    "back-of-the-envelope-estimation",
    "latency-calculations",
    "throughput-calculations",
    "storage-estimation",
    "bandwidth-estimation",
    "functional-vs-non-functional-requirements",
    "capacity-planning-basics"
  ],
  "distributed-systems-fundamentals": [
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
  "core-building-blocks": [
    "domain-name-system-dns",
    "load-balancers",
    "caching",
    "client-caching",
    "cdn-caching",
    "distributed-caching",
    "content-delivery-networks-cdns",
    "databases",
    "sql-vs-nosql",
    "key-value-stores",
    "wide-column-databases",
    "document-databases",
    "consistent-hashing",
    "bloom-filters",
    "data-partitioning",
    "replication-strategies",
    "indexes",
    "proxies",
    "queues-messaging-systems",
    "publish-subscribe-systems",
    "rate-limiters",
    "blob-object-storage",
    "distributed-search",
    "logging-systems",
    "monitoring-alerting",
    "distributed-task-scheduling",
    "unique-id-generators-sequencers",
    "sharded-counters"
  ],
  "system-design-trade-offs": [
    "strong-vs-eventual-consistency",
    "stateful-vs-stateless-services",
    "rest-vs-rpc",
    "push-vs-pull",
    "batch-vs-stream-processing",
    "synchronous-vs-asynchronous-communication",
    "vertical-vs-horizontal-scaling",
    "latency-vs-throughput",
    "monoliths-vs-microservices",
    "denormalization-trade-offs",
    "caching-trade-offs",
    "availability-vs-consistency"
  ],
  "modern-advanced-topics": [
    "event-driven-architectures",
    "streaming-systems",
    "geo-distributed-systems",
    "global-load-balancing",
    "ai-llm-powered-systems",
    "large-scale-observability",
    "service-discovery"
  ]
};

const canonicalFloorIds = Object.keys(canonicalFloorRoomIds);

function countQuestions() {
  return Object.values(systemDesignQuestionsByRoom).reduce((count, questions) => count + questions.length, 0);
}

function validateQuestion(roomId: string, question: Question, questionIds: Set<string>, errors: string[]) {
  if (questionIds.has(question.id)) {
    errors.push(`Duplicate question id: ${question.id}.`);
  }

  questionIds.add(question.id);

  if (!question.id.startsWith(roomId)) {
    errors.push(`${question.id} should be prefixed with room id ${roomId}.`);
  }

  if (!question.explanation) {
    errors.push(`${question.id} is missing an explanation.`);
  }

  if (question.type === "multiple-choice") {
    if (question.options.length < 4) {
      errors.push(`${question.id} has fewer than 4 options.`);
    }

    if (!question.options.some((option) => option.id === question.correctOptionId)) {
      errors.push(`${question.id} has a missing correct option ${question.correctOptionId}.`);
    }

    return;
  }

  if (question.type === "matching") {
    if (question.pairs.length < 3) {
      errors.push(`${question.id} has fewer than 3 matching pairs.`);
    }

    return;
  }

  const tokenIds = new Set(question.tokens.map((token) => token.id));

  if (question.tokens.length !== question.correctOrder.length) {
    errors.push(`${question.id} has mismatched sorting token and order counts.`);
  }

  question.correctOrder.forEach((tokenId) => {
    if (!tokenIds.has(tokenId)) {
      errors.push(`${question.id} references missing sorting token ${tokenId}.`);
    }
  });
}

function validateCanonicalFloorOrder(floors: SystemDesignAuthoredFloorContent[], errors: string[]) {
  const actualFloorIds = floors.map((floor) => floor.id);

  if (JSON.stringify(actualFloorIds) !== JSON.stringify(canonicalFloorIds)) {
    errors.push(`Expected floor order ${canonicalFloorIds.join(", ")}, found ${actualFloorIds.join(", ")}.`);
  }

  floors.forEach((floor) => {
    const expectedRoomIds = canonicalFloorRoomIds[floor.id];

    if (!expectedRoomIds) {
      errors.push(`Unknown authored floor id ${floor.id}.`);
      return;
    }

    const actualRoomIds = floor.rooms.map((room) => room.id);

    if (JSON.stringify(actualRoomIds) !== JSON.stringify(expectedRoomIds)) {
      errors.push(`${floor.id} expected room order ${expectedRoomIds.join(", ")}, found ${actualRoomIds.join(", ")}.`);
    }
  });
}

export function validateSystemDesignCourseContent(): SystemDesignCourseContentValidationResult {
  const errors: string[] = [];
  const course = systemDesignAuthoredContentBundle.courses[0];
  const authoredFloorIds = new Set(course.floors.map((floor) => floor.id));
  const authoredRoomIds = new Set(course.floors.flatMap((floor) => floor.rooms.map((room) => room.id)));
  const questionIds = new Set<string>();

  validateCanonicalFloorOrder(course.floors, errors);

  course.floors.forEach((floor) => {
    const article = systemDesignFloorArticles[floor.id];

    if (!article) {
      errors.push(`${floor.id} is missing a floor article.`);
    } else {
      const floorTopicTags = new Set(floor.rooms.flatMap((room) => room.topicTags));
      const hasTagOverlap = article.topicTags.some((tag) => floorTopicTags.has(tag));

      if (!hasTagOverlap) {
        errors.push(`${floor.id} article has no tag overlap with authored room tags.`);
      }

      if (article.articleParagraphs.length < 4) {
        errors.push(`${floor.id} article has fewer than 4 paragraphs.`);
      }
    }

    floor.rooms.forEach((room) => {
      if (room.questions.length < 10) {
        errors.push(`${room.id} has fewer than 10 questions.`);
      }

      const questionTypes = new Set(room.questions.map((question) => question.type));

      if (!questionTypes.has("multiple-choice") || !questionTypes.has("matching") || !questionTypes.has("sorting")) {
        errors.push(`${room.id} must include multiple-choice, matching, and sorting questions.`);
      }

      room.questions.forEach((question) => validateQuestion(room.id, question, questionIds, errors));
    });
  });

  Object.keys(systemDesignFloorArticles).forEach((floorId) => {
    if (!authoredFloorIds.has(floorId)) {
      errors.push(`Article exists for unknown authored floor id ${floorId}.`);
    }
  });

  Object.keys(systemDesignQuestionsByRoom).forEach((roomId) => {
    if (!authoredRoomIds.has(roomId)) {
      errors.push(`Question bank exists for unknown authored room id ${roomId}.`);
    }
  });

  return {
    valid: errors.length === 0,
    errors,
    floorCount: course.floors.length,
    roomCount: authoredRoomIds.size,
    questionCount: countQuestions()
  };
}
