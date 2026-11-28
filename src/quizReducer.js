export const initialState = {
  questions: [],
  status: 'loading', // loading, error, ready, active, finished
  index: 0,
  answer: null,
  points: 0,
  secondsLeft: 0,
  hidden: [],
  fiftyUsed: false,
}

export function quizReducer(state, action) {
  switch (action.type) {
    case 'loaded':
      return { ...state, questions: action.questions, status: 'ready' }
    case 'failed':
      return { ...state, status: 'error' }
    case 'start':
      return {
        ...state,
        status: 'active',
        index: 0,
        answer: null,
        points: 0,
        secondsLeft: state.questions.length * action.secondsPerQuestion,
        questions: action.questions,
        hidden: [],
        fiftyUsed: false,
      }
    case 'answer': {
      const question = state.questions[state.index]
      let points = state.points
      if (action.option === question.answer) points = points + 10
      return { ...state, answer: action.option, points }
    }
    case 'next':
      if (state.index + 1 === state.questions.length) {
        return {
          ...state,
          status: 'finished',
          hidden: [],
        }
      }
      return { ...state, index: state.index + 1, answer: null, hidden: [] }
    case 'tick':
      if (state.secondsLeft <= 1) {
        return { ...state, secondsLeft: 0, status: 'finished' }
      }
      return { ...state, secondsLeft: state.secondsLeft - 1 }
    case 'restart':
      return { ...state, status: 'ready' }
    case 'fifty': {
      if (state.answer !== null || state.fiftyUsed) return state
      const question = state.questions[state.index]
      const wrong = [0, 1, 2, 3].filter((i) => i !== question.answer)
      return { ...state, hidden: wrong.slice(0, 2), fiftyUsed: true }
    }
    default:
      throw new Error('Unknown action: ' + action.type)
  }
}
