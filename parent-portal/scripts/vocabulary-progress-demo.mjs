/** Hardcoded vocabulary quiz progress (matches admin Learning / Learnt vocabulary view). */

function at(year, month, day, hour, minute, second = 0) {
  return new Date(year, month - 1, day, hour, minute, second).getTime()
}

function row(word, diff, vocabShown = null) {
  const empty = { passed: null, failed: null }
  return {
    word,
    diff,
    fillIn: { ...empty },
    typeIn: { ...empty },
    question: { ...empty },
    listening: { ...empty },
    image: { ...empty },
    vocabShown,
  }
}

const LEARNING_WORDS = [
  row('hello', 1),
  row('goodbye', 1, at(2026, 8, 23, 15, 56, 13)),
  row('please', 1, at(2026, 8, 23, 15, 56, 10)),
  row('thank', 1),
  row('water', 2, at(2026, 8, 23, 15, 56, 14)),
  row('food', 2),
  row('house', 2),
  row('family', 2),
  row('friend', 2),
  row('book', 3),
  row('school', 3, at(2026, 8, 23, 15, 56, 13)),
  row('work', 3, at(2026, 8, 23, 15, 56, 12)),
  row('day', 3, at(2026, 8, 23, 15, 56, 15)),
  row('morning', 1),
  row('night', 1),
  row('happy', 2),
  row('read', 2),
  row('write', 3),
  row('cat', 1),
  row('dog', 1),
]

export const VOCABULARY_PROGRESS_DEMO = {
  user01: {
    learning: LEARNING_WORDS,
    learnt: [],
  },
  demo: {
    learning: LEARNING_WORDS.slice(0, 8),
    learnt: [],
  },
}
