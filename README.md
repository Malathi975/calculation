# Milestone 4 — Three-Question Quiz

## Run the app
1. Extract this ZIP file.
2. Open `index.html` in a modern web browser.
3. Select one answer for each question and press **Next**.
4. After question 3, the final score is displayed out of 3.

No installation or server is required.

## What was implemented
- Reads and displays the supplied three-question array.
- Creates answer buttons using JavaScript and `textContent`.
- Allows only one answer per question; subsequent clicks are ignored.
- Shows correct/incorrect feedback, including the correct answer for a wrong choice.
- Updates the score only for correct answers.
- Displays the final score after the last answer.
- Prevents moving to the next question before answering.

## Test evidence (manual test cases)
**Run A — all correct**
- Q1: h1 — Correct
- Q2: CSS — Correct
- Q3: 7 — Correct
- Final result: 3 out of 3

**Run B — mixed answers**
- Q1: p — Incorrect (correct answer: h1)
- Q2: CSS — Correct
- Q3: 9 — Incorrect (correct answer: 7)
- Final result: 1 out of 3

**Boundary check**
- Tried to press Next before choosing an answer: the button is disabled and the question does not advance.
- Tried to select another answer after choosing one: answer buttons are disabled and the score is not counted again.

## What changed
Completed the TODO sections in `app.js`, added answer-button rendering, one-answer-only handling, feedback, score counting and final-score display. Added a progress label and basic responsive styling.

## What I learned
A boolean flag (`answered`) prevents a question from being counted more than once. Disabling the answer buttons after the first selection also gives clear feedback and prevents accidental repeat clicks.
