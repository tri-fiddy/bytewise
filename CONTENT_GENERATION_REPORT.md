# Content Generation Report

## Summary

Generated structured System Design Interview lesson content for the full canonical course map.

The content lives under:

```txt
src/content/system-design-interview/lessons
```

Shared app-facing content types live in:

```txt
src/content/system-design-interview/types.ts
```

## Generated Files

* `introductionToSystemDesign.ts`
  * Floor: Introduction to System Design
  * Rooms: 11
  * Questions: 110
* `distributedSystemsFundamentals.ts`
  * Floor: Distributed Systems Fundamentals
  * Rooms: 13
  * Questions: 130
* `coreBuildingBlocksPartOne.ts`
  * Floor: Core Building Blocks
  * Rooms: 14
  * Questions: 140
* `coreBuildingBlocksPartTwo.ts`
  * Floor: Core Building Blocks
  * Rooms: 14
  * Questions: 140
* `systemDesignTradeoffs.ts`
  * Floor: System Design Trade-offs
  * Rooms: 12
  * Questions: 120
* `modernAdvancedTopics.ts`
  * Floor: Modern / Advanced Topics
  * Rooms: 7
  * Questions: 70

## Totals

* Floors covered: 5
* Rooms covered: 71
* Questions generated: 710
* Questions per room: 10
* Supported question types used: multiple-choice, matching, sorting

## Content Shape

Every generated room includes:

* `floorId`
* `roomId`
* `title`
* `estimatedDuration`
* `difficulty`
* `topicTags`
* optional reading content using the existing `FloorBriefing` shape
* 10 app-supported questions with explanations

## Generation Notes

* Content is original and does not copy external course prose.
* Questions are designed to test system design understanding, tradeoffs, and interview judgment.
* Multiple-choice distractors are intended to be plausible misconceptions or incomplete tradeoffs.
* Reading sections are intended to align with each room's tags and questions.

## Verification

* `npm run typecheck` passed after generation.
