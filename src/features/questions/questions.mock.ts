import { Question } from "@/types/question";

const syntaxVariableQuestions: Question[] = [
  {
    id: "var-meaning",
    type: "multiple-choice",
    prompt: "What does a variable do in a program?",
    explanation: "A variable gives a value a reusable name so later instructions can refer to it.",
    xpReward: 10,
    correctOptionId: "store-name",
    options: [
      { id: "store-name", label: "Stores a value behind a name" },
      { id: "erase-code", label: "Deletes earlier code" },
      { id: "speed-up", label: "Makes every expression faster" },
      { id: "draw-ui", label: "Draws something on screen" }
    ]
  },
  {
    id: "var-pairs",
    type: "matching",
    prompt: "Connect each assignment to the value it stores.",
    explanation: "Read the right side first, then attach that result to the name on the left.",
    xpReward: 15,
    pairs: [
      { id: "energy", prompt: "energy = 7", match: "7" },
      { id: "label", prompt: "label = \"core\"", match: "\"core\"" },
      { id: "ready", prompt: "ready = true", match: "true" }
    ]
  },
  {
    id: "var-order",
    type: "sorting",
    prompt: "Arrange the steps for reading an assignment.",
    explanation: "Assignment flows right to left: compute the value, name it, then reuse it.",
    xpReward: 15,
    tokens: [
      { id: "compute", label: "Evaluate the expression" },
      { id: "name", label: "Store it in the variable name" },
      { id: "reuse", label: "Use the name later" }
    ],
    correctOrder: ["compute", "name", "reuse"]
  },
  {
    id: "var-predict",
    type: "multiple-choice",
    prompt: "After `score = 4` then `score = score + 3`, what is `score`?",
    explanation: "The second assignment reads the current score, adds 3, then stores 7 back into score.",
    xpReward: 10,
    correctOptionId: "seven",
    options: [
      { id: "three", label: "3" },
      { id: "four", label: "4" },
      { id: "seven", label: "7" },
      { id: "score", label: "\"score\"" }
    ]
  }
];

const primerQuestions: Question[] = [
  {
    id: "primer-signal",
    type: "multiple-choice",
    prompt: "Which item is a value?",
    explanation: "Values are the concrete pieces a program can store, compare, and transform.",
    xpReward: 10,
    correctOptionId: "value",
    options: [
      { id: "value", label: "\"elevator\"" },
      { id: "equals", label: "=" },
      { id: "if", label: "if" },
      { id: "return", label: "return" }
    ]
  },
  {
    id: "primer-match",
    type: "matching",
    prompt: "Pair each signal word with its role.",
    explanation: "Small syntax signals tell you whether code is naming, comparing, or returning data.",
    xpReward: 15,
    pairs: [
      { id: "const", prompt: "const", match: "Names a value" },
      { id: "if", prompt: "if", match: "Starts a condition" },
      { id: "return", prompt: "return", match: "Sends a result back" }
    ]
  },
  {
    id: "primer-sort",
    type: "sorting",
    prompt: "Put the challenge loop in order.",
    explanation: "Bytewise challenges run as a tight loop: choose, validate, learn, advance.",
    xpReward: 15,
    tokens: [
      { id: "choose", label: "Choose an answer" },
      { id: "validate", label: "Validate instantly" },
      { id: "learn", label: "Read the feedback" },
      { id: "advance", label: "Move to the next challenge" }
    ],
    correctOrder: ["choose", "validate", "learn", "advance"]
  }
];

const questionsByRoom: Record<string, Question[]> = {
  "syntax-variables": syntaxVariableQuestions,
  "syntax-syntax-variables": syntaxVariableQuestions,
  "syntax-signals": primerQuestions,
  "syntax-syntax-signals": primerQuestions,
  "orientation-lobby": primerQuestions,
  "orientation-orientation-lobby": primerQuestions,
  "orientation-controls": primerQuestions,
  "orientation-orientation-controls": primerQuestions
};

export function getQuestionsForRoom(roomId: string): Question[] {
  return questionsByRoom[roomId] ?? primerQuestions;
}
