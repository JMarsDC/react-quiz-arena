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
P6: B, because Timer tag is only in the 'active' case. Actually: When the quiz finishes it goes 'finish' case proceeding to the next jsx without the timer.
P7: B, because the interval is not cleared. Actually: Because of the StrictMode double invoke, the first invoke is kept in the progam making it tick twice.
P8: B, because they have their own state. Actually: Each call to useLocalStorage runs its own useState meaning it can create its own state.
P9: C, six because of its change state per letter. Actually: Every press change FinishScreen renders again and because of StrictMode it doubles making it 6.
P10: B, becuse difficulty shouldnt is null. Actually: createContext stores null and returns that value making difficulty null.

## Part C · Bug hunt
For each bug: what you saw, why it happened, and how you fixed it.

Bug 1: The onlick in PlayerCard calls the function immediately even if its not clicked.
Bug 2: NameField is inside the PlayerCard so every change rerenders the PlayerCard making you click every input.
Bug 3: It was not an updater function
Bug 4: badges.push(...) edits the old array instead of making a new one
Bug 5: Change {badges.length && (...)} to {badges.length > 0 && (...)}—when badges.length is 0, 0 && ... renders 0 on screen instead of nothing.
