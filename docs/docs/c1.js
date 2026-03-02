// Example quiz data file: data/c1.js
// Place this file at data/c1.js (or load another file via ?file=data/yourfile.js)
//
// Structure:
// window.QUIZ = {
//   title: 'Title',
//   badgeText: 'Discovered',
//   settings: { lives: 3, scorePerCorrect: 1, xpPerCorrect: 10 },
//   feedback: { correct: 'Nice!', incorrect: 'Try again' },
//   questions: [
//     { question: 'Question text', answers: ['A','B','C','D'], correct: 0 },
//     ...
//   ],
//   results: { title: 'Finished', message: 'Well done' }
// };

window.QUIZ = {
  title: 'B5: Human Nutrition',
  badgeText: 'Discovered',
  settings: {
    lives: 3,
    scorePerCorrect: 1,
    xpPerCorrect: 15,
    xpPerWrong: 0
  },
  feedback: {
    correct: 'Correct — nice!',
    incorrect: 'Incorrect — the correct answer is highlighted.'
  },
  questions: [
    {
      question: 'What is the primary function of the Large\nIntestine?',
      answers: [
        'It absorbs remaining salts and water',
        'It chemically digests food',
        'It produces digestive enzymes',
        'It stores bile'
      ],
      correct: 0,
      highlight: ["Large", "Intestine", "?"]
    },
    {
      question: 'Which vitamin is fat-soluble?',
      answers: [
        'Vitamin C',
        'Vitamin B12',
        'Vitamin A',
        'Vitamin B6'
      ],
      correct: 2
    }
  ],
  results: {
    title: 'Quiz complete',
    message: 'Check your answers and replay to improve your score.'
  }
};