# PLANS.md

# Bytewise Development Roadmap

This document defines the implementation order for Bytewise.

The first Course/Building is **System Design Interview Preparation**. Course content should focus on interview structure, distributed systems fundamentals, non-functional requirements, capacity estimation, and core building blocks before any real-world product design walkthroughs.

The philosophy:

1. Build scaffolding first
2. Add navigation
3. Add visual polish
4. Add interactions
5. Add streak progression systems
6. Add content systems
7. Optimize performance

---

# PHASE 1 — FOUNDATION SETUP

## Goal

Create the baseline React Native architecture.

## Tasks

### 1. Initialize Project

```bash
npx create-expo-app bytewise
```

Install:

```bash
expo install react-native-reanimated
expo install react-native-gesture-handler
expo install react-native-screens
expo install react-native-safe-area-context
npm install @react-navigation/native
npm install @react-navigation/native-stack
npm install zustand
npm install nativewind
npm install moti
```

---

### 2. Configure TypeScript

Requirements:

* Strict mode enabled
* Absolute imports
* Shared types folder

---

### 3. Configure Theme System

Create:

```txt
/theme
  colors.ts
  spacing.ts
  typography.ts
  shadows.ts
```

Initial goals:

* Dark theme
* Consistent spacing
* Reusable gradients
* Glow presets

---

### 4. Setup Navigation

Create:

```txt
/navigation
  RootNavigator.tsx
  HomeStack.tsx
```

Initial screens:

* HomeScreen
* FloorPreviewScreen
* RoomsScreen
* RoomPreviewScreen
* QuestionScreen

---

# PHASE 2 — HOME SCREEN SCAFFOLD

## Goal

Build the Elevator Menu experience.

## Deliverables

* Vertical floor list
* Animated elevator rail
* Floor cards
* Progress states
* Locked states

---

## Components

Create:

```txt
/components/home
  ElevatorRail.tsx
  FloorCard.tsx
  FloorProgressIndicator.tsx
  StreakHeader.tsx
```

---

## Features

### Floor Card

Must contain:

* Floor number
* Floor title
* Subtitle
* Completion state
* Thumbnail art
* Lock state

---

### Interactions

* Tap animation
* Hover scale (tablet/web)
* Glow pulse on unlocked floor
* Smooth scrolling

---

## Technical Requirements

Use:

* FlatList
* Reanimated scroll tracking
* Snap effects

---

# PHASE 3 — FLOOR PREVIEW SCAFFOLD

## Goal

Create immersive transition into a floor.

## Deliverables

* Hero artwork
* Learning objectives
* Estimated completion
* Progress metrics
* Optional Read More / Briefing surface
* CTA button

---

## Components

```txt
/components/floor
  FloorHero.tsx
  LearningObjectives.tsx
  ProgressStats.tsx
  FloorBriefingPreview.tsx
  FloorBriefingSheet.tsx
  EnterFloorButton.tsx
```

---

## Reading / Literature Flow

The Floor Preview may expose optional reading before room entry.

Rules:

* Reading is optional and must never block the Enter Floor CTA.
* Briefings should be short, original, and scoped to the floor's topic tags.
* Reading content and room questions must share source topic tags and learning objectives.
* A briefing should teach vocabulary, tradeoffs, or mental models that are directly tested by rooms on that floor.
* Do not add decorative lore or disconnected reading that is not represented in the question bank.

---

## Animations

* Elevator door opening
* Hero image fade-up
* Stats stagger animation

---

# PHASE 4 — ROOMS / LESSON MENU

## Goal

Build horizontal room browsing.

## Deliverables

* Swipeable room cards
* Snap scrolling
* Active card focus
* Progress paths

---

## Components

```txt
/components/rooms
  RoomCarousel.tsx
  RoomCard.tsx
  RoomPathConnector.tsx
```

---

## Interactions

Focused room:

* Scale 1.0
* Full opacity
* Bright glow

Non-focused room:

* Slightly smaller
* Reduced opacity

---

## Technical Requirements

Use:

* Reanimated carousel logic
* Gesture Handler
* Shared animated values

---

# PHASE 5 — ROOM PREVIEW

## Goal

Prepare player before entering lesson.

## Deliverables

* Objectives panel
* Rewards panel
* Difficulty indicator
* 10+ planned challenges per room
* Start lesson CTA

---

## Components

```txt
/components/lesson
  LessonObjectives.tsx
  LessonRewards.tsx
  DifficultyBadge.tsx
  StartLessonButton.tsx
```

---

# PHASE 6 — QUESTION SCAFFOLD

## Goal

Create reusable question engine shell.

## Deliverables

* Question layout
* Progress bar
* Navigation logic
* Feedback states
* Result handling

---

## Core Architecture

Create:

```txt
/features/questions
  QuestionEngine.tsx
  QuestionRenderer.tsx
  QuestionProgressBar.tsx
```

---

## Data Model

```ts
interface Question {
  id: string;
  type: QuestionType;
  prompt: string;
  explanation?: string;
}
```

---

## Flow

Question lifecycle:

1. Render question
2. Await interaction
3. Validate
4. Show feedback
5. Animate transition
6. Load next question

---

# PHASE 7 — QUESTION TYPES

## Goal

Implement reusable question systems.

---

# 7A — Multiple Choice

## Components

```txt
/components/questions/multiple-choice
  MultipleChoiceQuestion.tsx
  AnswerButton.tsx
```

---

## Features

* Instant feedback
* Correct/wrong states
* Haptic response
* Streak-safe completion feedback
* Plausible distractors that reflect real misconceptions or incomplete tradeoffs
* Explanations that clarify why the correct answer is stronger and why distractors fail

## System Design Interaction Patterns

Use multiple choice for:

* Tradeoff judgment
* Requirement classification
* Best next interview move
* Choosing between plausible architecture constraints

---

# 7B — Matching Questions

## Components

```txt
/components/questions/matching
  MatchingQuestion.tsx
  MatchNode.tsx
```

---

## Features

* Connect pairs
* Prefilled randomized left and right columns
* Instant pair validation
* First wrong pair retries
* Second wrong pair fails the question

## System Design Interaction Patterns

Use matching for:

* Component-to-role mapping
* Failure-to-mitigation mapping
* Metric-to-meaning mapping
* Storage or communication pattern fit

---

# 7C — Sort Order Questions

## Components

```txt
/components/questions/sorting
  SortingQuestion.tsx
  SortableItem.tsx
```

---

## Features

* Drag and reorder
* Snap physics
* Auto validation

## System Design Interaction Patterns

Use sort order for:

* Interview flow
* Request lifecycle
* Scaling sequence
* Debugging and incident-response sequence

---

# PHASE 7D — FUTURE SYSTEM DESIGN INTERACTIONS

## Goal

Add richer interactions once the foundational question engine is stable.

## Candidate Interactions

* Diagram assembly for placing components and data flows
* Capacity estimate sliders or steppers
* Architecture critique cards
* Scenario-based boss rooms that combine requirements, estimates, components, and tradeoffs

---

# PHASE 8 — LESSON COMPLETION FLOW

## Goal

Celebrate mastery and streak progress.

## Deliverables

* Streak animation
* Rank screen
* Accuracy stats
* Continue CTA

---

## Components

```txt
/components/results
  StreakCelebration.tsx
  AccuracyStats.tsx
  RankBadge.tsx
```

---

# PHASE 9 — PROGRESSION SYSTEMS

## Features

* Streaks
* Unlocking floors
* Daily goals

---

# PHASE 10 — CORE RETENTION LOOP

## Goal

Make lessons replayable, rewarding, and mastery-based before scaling content.

## Deliverables

* Daily streak tracking
* Lesson completion requires all questions answered correctly
* Rooms target 10+ challenges so completion feels meaningful
* Missed questions are queued again at the end of the lesson
* Missed questions are saved to a practice bank
* Lesson attempt history
* Daily goal tracking

---

## Core Rules

* A lesson is not complete until every question has been answered correctly.
* Incorrect questions should reappear at the end of the active lesson attempt.
* Missed questions should be persisted for future Training practice.
* Streak progress should be updated from completed learning activity, not screen navigation.
* UI components render interactions; hooks, stores, services, and feature modules own mastery, retries, streaks, and missed-question persistence.

---

## Core Architecture

Create:

```txt
/features/progress
  streakService.ts
  lessonAttemptService.ts
  missedQuestionService.ts

/state
  progressStore.ts
  practiceStore.ts
```

---

## Lesson Attempt Flow

Question lifecycle:

1. Render current question
2. Validate answer
3. Record correctness
4. If incorrect, add question to retry queue
5. Continue through remaining questions
6. Replay retry queue at the end
7. Complete lesson only when all questions have been answered correctly
8. Update streak progress and completion state

---

# PHASE 11 — APP TABS & TRAINING SURFACES

## Goal

Expand Bytewise from a single progression surface into a full learning loop.

## Deliverables

* Bottom tab navigation
* Home tab
* Training tab
* Shared progress summary UI

---

## Tabs

### Home

Primary elevator/building progression experience.

Features:

* Floor stack
* Room progression
* Streak indicators
* Current daily goal progress

---

### Training

Practice and reinforcement hub.

Features:

* Practice previous mistakes
* Daily challenges
* Timed matching mode inspired by Match Madness
* Weak-topic review
* Replay completed lessons

---

## Components

Create:

```txt
/navigation
  MainTabs.tsx

/screens
  TrainingScreen.tsx

/components/training
  MistakePracticeCard.tsx
  DailyChallengeCard.tsx
  TimedMatchCard.tsx
```

---

# PHASE 12 — SYSTEM DESIGN CONTENT BACKBONE

## Goal

Create the source of truth for the System Design Interview Preparation building before scaling the question bank.

## Deliverables

* Typed JSON-compatible content manifest under `src/content/system-design-interview/`
* Floor and room topic tags shared by readings and questions
* Original floor briefing prompts
* Question-generation guidance per room
* Validation rules for room density and answer quality

## Content Scope

Use the public Educative/Grokking course map only as topic scaffolding. Do not copy lesson text, examples, explanations, or answer choices.

Canonical floors and room counts:

* Introduction to System Design: 11 rooms
* Distributed Systems Fundamentals: 13 rooms
* Core Building Blocks: 28 rooms
* System Design Trade-offs: 12 rooms
* Modern / Advanced Topics: 7 rooms

Each listed topic in the canonical product map is a Room. Preserve overlapping concepts as separate rooms when named separately, such as Caching, Client caching, CDN caching, Distributed caching, and Content Delivery Networks (CDNs).

Real-world product design problems remain out of scope for this phase.

## Validation Plan

Add content validation tests once generated question data exists:

* The manifest has exactly 5 floors.
* The manifest has exactly 71 rooms.
* Each room has 10+ questions.
* Each question references valid floor or room topic tags.
* Multiple choice questions have at least three plausible options.
* Reading tags overlap with room question tags.
* Explanations address why the correct answer wins and why distractors fail.
* Old temporary floor titles do not appear.

---

# PHASE 13 — POLISH PASS

## Goals

* Improve animations
* Improve transitions
* Ensure mobile view looks proper, that the navigation bar at the bottom only displays when it needs to (i.e. not during lessons)
* Ensure Historian, navigation works appropriately when cancelling out of a lesson
* Exit lesson confirmation
* Add ambient effects
* Add haptics
* Add sound FX

---

# PHASE 14 — PERFORMANCE OPTIMIZATION

## Goals

* Eliminate frame drops
* Optimize gestures
* Reduce rerenders
* Improve startup speed

---

# PHASE 15 — STREAK RETENTION

## Features

* Daily streak reminders
* Streak recovery messaging
* Lightweight daily goal copy

---

# PHASE 16 — STREAK DATA BACKBONE

## Goal

Introduce real user-scoped streak persistence without changing the current UI feel.

## Current Smoke-and-Mirrors Surfaces

The app has strong frontend scaffolding, but streaks are not yet durable or user-scoped:

* Streak and last learning date are seeded and updated only in in-memory Zustand.
* Restarting the app resets streak state back to the bootstrap values.
* Lesson completion updates streak locally, but the update is not persisted by user.
* Older point/profile-style surfaces have been removed from the implementation priority.

## Key Changes

* Create a `StreakRepository` interface with a temporary local fallback for development.
* Persist streak count and last learning date by `userId`.
* Hydrate the streak slice of Zustand from the repository on app startup.
* Replace seeded streak defaults with an explicit guest/demo bootstrap state.
* Keep UI screens thin: screens read streak state; stores/services own streak updates.
* Defer Firebase auth/Firestore setup until the streak repository seam is stable and ready for a remote implementation.

## Acceptance Criteria

* Restarting the app preserves streak count and last learning date.
* A fresh guest/demo user starts from a deterministic streak state.
* Completing a lesson updates streak through a service/repository path, not direct screen logic.
* Point-based progression, profile identity, badges, and broad user progress persistence remain out of scope.

---

# PHASE 17 — STREAK COMPLETION PIPELINE

## Goal

Make mastered lesson completion the single source of truth for streak updates.

## Key Changes

* Create a `completeLessonForStreak(userId, completedAt)` service that validates and applies streak changes.
* Move streak update rules out of direct UI-owned store mutation.
* Track only the minimum streak metadata needed now: current streak, last learning date, and whether today's activity advanced the streak.
* Preserve mastery behavior: a lesson only counts for streak after all questions are answered correctly.

## Acceptance Criteria

* Completing a lesson updates streak in one service path.
* Incorrect questions still re-queue until mastered.
* Replaying a room on the same day does not increment streak more than once.
* Completing on the next local day increments streak by one.
* Missing a day resets streak according to `streakService` rules.

---

# STREAK REALITY TEST PLAN

## Automated Tests

* Unit test `streakService` date behavior.
* Add repository tests for streak hydration, persistence, and failed writes.
* Add an integration test for one full lesson completion: answer wrong, retry, complete, persist streak, restart, and verify state.

## Manual QA

Validate on iOS and web:

* New guest/demo streak state.
* Returning user hydration.
* Same-day replay behavior.
* Next-day completion behavior.
* Missed-day reset behavior.
* Offline or failed streak write behavior.

---

# SIMPLIFIED IMPLEMENTATION ASSUMPTIONS

* Streaks are the only durable user system in scope right now.
* Point-based progression, profile identity, badges, achievements, broad live ops, and full user progress persistence are intentionally deferred.
* Existing mock content remains useful as seed/demo content while streak persistence becomes real.
* A local repository fallback is acceptable before adding Firebase auth/Firestore.

---

# Future Enhancements

## AI Features

* Adaptive question generation
* Personalized learning paths
* AI tutor assistant
* Dynamic difficulty

---

## Visual Enhancements

* Animated backgrounds
* Dynamic lighting
* Particle FX
* Interactive buildings
* Elevator transitions

---

## Advanced Learning Types

* Architecture diagrams
* Timed blitz modes
* Boss battle assessments
* Capacity estimate sliders
* Architecture critique challenges
