// Supplied three-question quiz data
const questions = [
  { text: 'Which tag is a heading?', choices: ['h1', 'p', 'div'], answer: 0 },
  { text: 'Which language styles a page?', choices: ['CSS', 'SQL', 'C++'], answer: 0 },
  { text: 'How many days in a week?', choices: ['5', '7', '9'], answer: 1 }
];

let index = 0;
let score = 0;
let answered = false;

const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const feedbackEl = document.getElementById('feedback');
const nextButton = document.getElementById('next');
const scoreEl = document.getElementById('score');
const progressEl = document.getElementById('progress');

function renderQuestion() {
  const current = questions[index];
  questionEl.textContent = current.text;
  progressEl.textContent = `Question ${index + 1} of ${questions.length}`;
  feedbackEl.textContent = '';
  scoreEl.textContent = '';
  answersEl.replaceChildren();
  answered = false;
  nextButton.disabled = true;
  nextButton.textContent = index === questions.length - 1 ? 'Finish quiz' : 'Next';

  current.choices.forEach((choice, choiceIndex) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = choice;
    button.addEventListener('click', () => chooseAnswer(choiceIndex, button));
    answersEl.appendChild(button);
  });
}

function chooseAnswer(choiceIndex, selectedButton) {
  // Ignore additional clicks after this question has been answered.
  if (answered) return;

  answered = true;
  const current = questions[index];
  const answerButtons = answersEl.querySelectorAll('button');
  answerButtons.forEach(button => { button.disabled = true; });

  if (choiceIndex === current.answer) {
    score += 1;
    feedbackEl.textContent = 'Correct!';
  } else {
    feedbackEl.textContent = `Incorrect. Correct answer: ${current.choices[current.answer]}`;
  }

  selectedButton.classList.add('selected');
  nextButton.disabled = false;
}

nextButton.addEventListener('click', () => {
  // Do not advance until an answer has been selected.
  if (!answered) return;

  if (index < questions.length - 1) {
    index += 1;
    renderQuestion();
  } else {
    questionEl.textContent = 'Quiz completed!';
    progressEl.textContent = 'All 3 questions answered';
    answersEl.replaceChildren();
    feedbackEl.textContent = 'You have finished the quiz.';
    scoreEl.textContent = `Your final score: ${score} out of ${questions.length}`;
    nextButton.hidden = true;
  }
});

renderQuestion();
