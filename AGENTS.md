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

* Grant XP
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
5. Earn XP and streak progress
6. Save missed questions for practice
7. Return to Home or Training

The app should reward daily learning behavior through:

* Daily streaks
* Total XP
* Accuracy-based XP scaling
* Daily goals
* Mistake review
* Practice modes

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

## Content Structure

JSON-driven lesson definitions.

Questions should be fully data-driven.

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
    /profile
    /streaks
    /xp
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
* XP/streak indicators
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

Features:

* Large floor artwork
* Topic summary
* Progress metrics
* Estimated completion time
* "Enter Floor" CTA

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
* XP rewards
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

## 7. Profile Screen

Purpose:

* Show player identity and long-term progress

Features:

* Daily streak
* Total XP
* Accuracy history
* Completed lessons
* Badges / achievements

---

# Question Types

## Multiple Choice

Features:

* Large answer buttons
* Instant correctness feedback
* Shake animation on failure
* Confetti/glow on success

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

## Code Ordering (Future)

Features:

* Rearrange code blocks
* Syntax highlighting
* Runtime previews

---

# Mastery-Based Lesson Completion

Lessons should require mastery, not just completion.

Rules:

* Users cannot finish a lesson until all questions are answered correctly.
* Incorrect questions are re-queued at the end of the active lesson attempt.
* Missed questions are persisted for later Training practice.
* Base XP belongs to the lesson.
* Final XP should scale with accuracy and lesson performance.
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
