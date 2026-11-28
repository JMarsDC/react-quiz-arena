# React Quiz Arena: Answers

Name:
GitHub username:

## Part B · Predict, then run
Write each answer BEFORE you run the code. Do not change an answer after you run it:
a wrong prediction with a correct explanation of what really happened still earns 1 point.

P1: B, because it doesnt have prevent default. Actually: StrictMode in React intentionally double-invokes certain functions during development to help you catch bugs early.
P2: B, because there is no question.json existing. Actually: The file doesnt exist which causes to throw an error
P3: D, because of the default fallback of quizReducer.js showing a message. Actually: The page goes blank and the console shows an error because of the throw error.
P4: A, Option turns red only. Actually, it turns red and green on the correct answer and gray on the others because it rerenders the whole questions after a click.
P5: A, because it focuses the current. Actually: Next appears bus is not focused and shows an error in the console because nextRef.current is null beforehand.
P6:
P7:
P8:
P9:
P10:

## Part C · Bug hunt
For each bug: what you saw, why it happened, and how you fixed it.

Bug 1:
Bug 2:
Bug 3:
Bug 4:
Bug 5:
