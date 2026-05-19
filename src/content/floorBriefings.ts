import { FloorBriefing } from "@/types/briefing";
import { Floor } from "@/types/floor";

function formatList(items: string[]) {
  if (items.length <= 1) {
    return items[0] ?? "the floor's core ideas";
  }

  if (items.length === 2) {
    return `${items[0]} and ${items[1]}`;
  }

  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}

export function getFloorBriefing(floor: Floor): FloorBriefing {
  const objectivePreview = floor.objectives.slice(0, 3);
  const coreIdeas = formatList(objectivePreview.map((objective) => objective.toLowerCase()));

  return {
    id: `${floor.id}-briefing`,
    eyebrow: `Floor ${floor.floorNumber} briefing`,
    title: `${floor.title} field notes`,
    summary: floor.summary,
    estimatedReadTime: "2 min",
    topicTags: objectivePreview,
    articleParagraphs: [
      floor.subtitle,
      `The central thread is ${coreIdeas}. Strong answers keep those ideas connected instead of treating each room as a separate fact.`,
      "Look for the moment where a concept becomes a decision: which constraint matters, which tradeoff is acceptable, and which next step keeps the design honest."
    ]
  };
}
