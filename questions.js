// Initialize questions and subjects from localStorage or with default values.
// This acts as a simple in-browser database.
let subjects = JSON.parse(localStorage.getItem("subjects")) || [
  "General Knowledge",
];
let questions = JSON.parse(localStorage.getItem("questions")) || {
  "General Knowledge": [
    {
      text: "What is the capital of France?",
      options: { A: "Berlin", B: "Madrid", C: "Paris", D: "Rome" },
      correct: "C",
    },
    {
      text: "What is 2 + 2?",
      options: { A: "3", B: "4", C: "5", D: "6" },
      correct: "B",
    },
    {
      text: "Which planet is known as the Red Planet?",
      options: { A: "Earth", B: "Mars", C: "Jupiter", D: "Venus" },
      correct: "B",
    },
  ],
};

function saveSubjects() {
  localStorage.setItem("subjects", JSON.stringify(subjects));
}

function saveQuestions() {
  localStorage.setItem("questions", JSON.stringify(questions));
}
