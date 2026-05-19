# AGENTS.md

## Project Overview

Bytewise is a mobile-first React Native learning platform inspired by:

* Elevator/floor metaphors for course progression
* Duolingo-style interactive question flows
* Educative.io / Grokking visual curriculum structures
* Roguelite-inspired progression and engagement loops

The app experience should feel:

* Premium
* Atmospheric
* Slightly futuristic
* Deeply tactile
* Highly animated
* Visually rewarding

The core navigation metaphor:

* Courses = Buildings
* Sections = Floors
* Lessons = Rooms
* Questions = Challenges inside rooms

## First Course / Building

The first Bytewise Course/Building is **System Design Interview Preparation**.

This building should help learners reason and communicate like strong system design interview candidates, not merely memorize component definitions.

Primary floor scope:

Each bullet under a canonical floor is a Room.

1. **Introduction to System Design**
   * What is System Design?
   * Why System Design matters
   * System Design interview overview
   * How to answer System Design questions
   * Back-of-the-envelope estimation
   * Latency calculations
   * Throughput calculations
   * Storage estimation
   * Bandwidth estimation
   * Functional vs non-functional requirements
   * Capacity planning basics
2. **Distributed Systems Fundamentals**
   * Scalability
   * Availability
   * Reliability
   * Fault tolerance
   * Consistency
   * CAP theorem
   * PACELC theorem
   * Replication
   * Partitioning / sharding
   * Concurrency & atomicity
   * Consensus
   * Quorum
   * Leader election
3. **Core Building Blocks**
   * Domain Name System (DNS)
   * Load Balancers
   * Caching
   * Client caching
   * CDN caching
   * Distributed caching
   * Content Delivery Networks (CDNs)
   * Databases
   * SQL vs NoSQL
   * Key-value stores
   * Wide-column databases
   * Document databases
   * Consistent Hashing
   * Bloom Filters
   * Data Partitioning
   * Replication Strategies
   * Indexes
   * Proxies
   * Queues & Messaging Systems
   * Publish-Subscribe Systems
   * Rate Limiters
   * Blob/Object Storage
   * Distributed Search
   * Logging Systems
   * Monitoring & Alerting
   * Distributed Task Scheduling
   * Unique ID Generators / Sequencers
   * Sharded Counters
4. **System Design Trade-offs**
   * Strong vs eventual consistency
   * Stateful vs stateless services
   * REST vs RPC
   * Push vs pull
   * Batch vs stream processing
   * Synchronous vs asynchronous communication
   * Vertical vs horizontal scaling
   * Latency vs throughput
   * Monoliths vs microservices
   * Denormalization trade-offs
   * Caching trade-offs
   * Availability vs consistency
5. **Modern / Advanced Topics**
   * Event-driven architectures
   * Streaming systems
   * Geo-distributed systems
   * Global load balancing
   * AI/LLM-powered systems
   * Large-scale observability
   * Service discovery

Out of scope for the first content pass:

* Real-world product design problem walkthroughs
* Company-specific interview scripts
* Copied course text from Educative, Grokking, or any other external source

External course maps may inspire topic organization only. Bytewise literature, questions, explanations, and answer choices must be original.

---

# Development Philosophy

Bytewise should be built in layers: first make the experience navigable and delightful, then make every visible promise real for the user.

The implementation order should generally be:

1. Build scaffolding first
2. Add navigation
3. Add visual polish
4. Add interactions
5. Add progression systems
6. Add content systems
7. Optimize performance
8. Replace mock/demo behavior with durable user-backed systems

Every feature should graduate through three stages:

* **Scaffolded:** the screen, component, or flow exists and communicates the intended experience.
* **Interactive:** the user can perform the core action locally with responsive feedback.
* **Durable:** the action is persisted, user-scoped, recoverable after restart, and reflected in streak-aware surfaces.

Do not let polished UI imply a completed system when the backend/user logic is still missing. If a feature is frontend-only, mock-backed, or local-session-only, name that clearly in docs and plans.

The product goal is not just to show progress. It is to make progress feel earned, remembered, and consequential.

---

# Core Product Principles

## 1. Mobile-First

Every interaction should feel designed for thumbs.

Requirements:

* Large tap targets
* Gesture-based navigation
* Minimal typing
* Smooth transitions
* Snap scrolling
* Momentum animations

---

## 2. Game-Like Progression

The experience should feel like ascending a tower.

Players should feel:

* Momentum
* Discovery
* Progression
* Mastery
* Anticipation

Every completed room should:

* Increase streaks
* Unlock animations
* Advance visual progression
* Trigger positive feedback

---

## 3. Highly Visual UI

The app should avoid dense educational layouts.

UI should emphasize:

* Depth
* Glow
* Motion
* Layering
* Cards
* Ambient gradients
* Parallax
* Soft shadows
* Neon-accent highlights

Visual inspiration:

* Duolingo
* Supercell games
* Apple Fitness
* Arc Browser
* Destiny UI
* Cyberpunk minimalism
* Monument Valley transitions

---

## 4. Retention Loop

The core loop should be:

1. Start lesson
2. Answer challenges
3. Retry missed questions
4. Complete with mastery
5. Earn streak progress
6. Save missed questions for practice
7. Return to Home or Training

The app should reward daily learning behavior through:

* Daily streaks
* Streak-safe daily goals
* Clear feedback when today's streak is already protected

---

# Technical Stack

## Framework

* React Native
* Expo
* TypeScript

## Navigation

* React Navigation

## Animation

Primary:

* Reanimated
* Gesture Handler

Secondary:

* Moti
* React Native Skia (optional later)

## State Management

* Zustand

## Styling

Recommended:

* NativeWind

Alternative:

* Tamagui

## Backend

Initial:

* Firebase

Later:

* Supabase or custom backend

Backend work should prioritize:

* User-scoped streak persistence
* App restart recovery for streak state
* Offline/failure-aware state handling
* Deterministic guest/demo bootstrap data
* Clear repository/service boundaries before UI consumption

## Content Structure

JSON-driven lesson definitions.

Questions should be fully data-driven.

The System Design Interview Preparation building should use `src/content/system-design-interview/` as its source-of-truth area for course maps, floor topics, room objectives, reading prompts, question-generation prompts, and validation rules.

Floor and room content should share topic tags across:

* Optional reading/literature
* Question prompts
* Answer explanations
* Practice-bank metadata

Reading and questions must have likeness. If a floor briefing teaches tradeoffs, vocabulary, system components, or mental models, the related room questions should test those same ideas. Do not add decorative reading that is disconnected from the challenge bank.

---

# Folder Structure

```txt
/src
  /app
  /components
  /screens
  /navigation
  /features
    /home
    /floors
    /rooms
    /questions
    /progress
    /training
    /streaks
    /practice
  /animations
  /theme
  /hooks
  /services
  /state
  /content
  /types
```

---

# Visual Design System

## Theme

Dark-first.

Background:

* Near-black blues
* Deep navy gradients
* Subtle grid/noise textures

Accent Colors:

* Electric blue
* Purple
* Cyan
* Emerald
* Gold

## Card Style

Every card should:

* Float slightly above background
* Have subtle glow
* Use layered gradients
* Have soft borders
* Animate on press

## Motion Philosophy

Nothing should appear instantly.

Use:

* Fade-in
* Scale-up
* Slide transitions
* Elastic snap
* Parallax
* Momentum scrolling

Animations should feel:

* Responsive
* Smooth
* Physical
* Premium

---

# Core Navigation Structure

## 1. Home / Elevator Screen

Purpose:

* Primary progression overview
* Course selection
* Building ascent fantasy

Features:

* Vertical floor stack
* Animated elevator rail
* Progress indicators
* Locked/unlocked floors
* Streak indicators
* Current daily goal progress
* Ambient animated background

Gestures:

* Vertical scrolling
* Tap floor
* Elevator transition animation

---

## 2. Floor Preview Screen

Purpose:

* Introduce floor theme
* Preview lessons/rooms
* Explain learning objectives
* Offer optional reading/literature before entering rooms

Features:

* Large floor artwork
* Topic summary
* Progress metrics
* Estimated completion time
* Optional "Read More" or "Briefing" surface
* "Enter Floor" CTA

Important:
Reading should never block room entry in the first implementation. It should deepen context for learners who want it while preserving the fast Duolingo-like loop.

Transition:
Elevator doors opening into hallway.

---

## 3. Rooms / Lesson Carousel

Purpose:

* Browse lessons on a floor

Features:

* Horizontal swipe navigation
* Room cards
* Unlock paths
* Progress bars
* Lesson metadata

Gestures:

* Swipe left/right
* Snap scrolling
* Card focus scaling

Important:
Focused room should:

* Scale larger
* Glow brighter
* Slightly elevate

---

## 4. Room Preview Screen

Purpose:

* Explain lesson goals
* Prepare player

Features:

* Objectives
* Question count
* Difficulty
* Estimated time
* Start button

---

## 5. Question Experience

Purpose:

* Fast, addictive interactions

Rules:

* One question per screen
* Immediate feedback for why the answer was right or wrong
* Minimal cognitive overload
* Extremely responsive transitions

Question flow should feel like:

* Duolingo
* QuizUp
* Mini-game sequences

---

## 6. Training Screen

Purpose:

* Reinforce previous mistakes
* Provide daily practice loops
* Host fast mini-game modes

Features:

* Practice previous mistakes
* Daily challenges
* Timed matching mode inspired by Match Madness
* Weak-topic review
* Replay completed lessons

---

# Question Types

## Multiple Choice

Features:

* Large answer buttons
* Instant correctness feedback
* Shake animation on failure
* Confetti/glow on success

Question quality requirements:

* Multiple choice questions should test judgment, tradeoffs, requirement classification, or the best next interview move.
* There should not be throwaway answers.
* Every wrong option should be plausible and represent a real misconception, incomplete tradeoff, overloaded assumption, or tempting interview mistake.
* Explanations should clarify why the correct option is stronger and why the distractors fail.

---

## Matching

Features:

* Connect pairs
* Left column and right column for the matching will be prefilled and randomized
* Instant validation on if the pair was correct or not. If it's wrong, try again. If it's wrong a second time, fail the question for the user.

---

## Sort Order

Features:

* Drag-and-drop reorder
* Snap animations
* Auto-spacing


---

# Mastery-Based Lesson Completion

Lessons should require mastery, not just completion.

Rules:

* Rooms should target 10+ challenges so completing one feels meaningful.
* Boss and review rooms may mix multiple question types and should feel consequential.
* Users cannot finish a lesson until all questions are answered correctly.
* Incorrect questions are re-queued at the end of the active lesson attempt.
* Missed questions are persisted for later Training practice.
* Daily streak progress should be updated from completed learning activity.
* UI components should not own mastery logic; question flow belongs in hooks, stores, services, or feature modules.

---

# Performance Requirements

Target:

* 60 FPS minimum
* Instant screen response
* No dropped frames

Requirements:

* Virtualized lists
* Lazy loading
* Memoization
* Avoid rerender storms
* Use Reanimated for UI-thread animations

---

# Accessibility Requirements

Requirements:

* Dynamic text scaling
* High contrast mode
* VoiceOver support
* Haptic feedback
* Reduced motion fallback

---

# Engineering Guidelines

## Architecture

Keep screens thin.

Business logic belongs in:

* hooks
* stores
* services
* feature modules

Screens should render state and trigger user intent. They should not own mastery rules, streak updates, or backend persistence.

Use repository/service boundaries for user data:

* Repositories load and persist user-scoped records.
* Services apply product rules such as lesson completion, streaks, and missed-question updates.
* Stores hydrate UI state and expose focused actions to screens/components.

---

## Mock vs Real Feature Policy

Mock data is acceptable for scaffolding visual systems, but production-facing behavior should not depend on hidden mock state.

Treat these as incomplete until they are user-scoped and persisted:

* Streaks

Point-based progression, profile identity, badges, broad live ops, and achievement systems are out of scope for the simplified streak-first product. Do not add new point/profile surfaces unless the roadmap explicitly reintroduces them.

When extending a feature, prefer making one loop real end-to-end over adding more decorative surfaces. A completed loop means: user action, validation, feedback, persisted result, hydration on restart, and visible reflection in the relevant surfaces.

---

## Components

Components should be:

* Reusable
* Highly composable
* Presentation-focused

Avoid giant monolithic screens.

---

## Content System

Lessons/questions should come from:

* JSON
* CMS
* Remote API

Never hardcode question logic into UI screens.

---

## Animations

Animation timing must be consistent.

Recommended durations:

* Tap: 120ms
* Screen transition: 300–450ms
* Success celebration: 600–900ms

---

## Naming Conventions

Examples:

* FloorCard.tsx
* RoomCarousel.tsx
* QuestionMultipleChoice.tsx
* LessonProgressBar.tsx
* ElevatorRail.tsx

Hooks:

* useLessonProgress
* useFloorNavigation
* useQuestionEngine
