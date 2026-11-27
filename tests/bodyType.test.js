import test from 'node:test'
import assert from 'node:assert/strict'
import { bodyTypeQuestions, getBodyTypeResult } from '../src/bodyType.js'

const answersForChoice = (optionIndex) => Object.fromEntries(
  bodyTypeQuestions.map((question) => [question.id, question.options[optionIndex].label]),
)

test('body type step contains all ten requested questions and three choices each', () => {
  assert.equal(bodyTypeQuestions.length, 10)
  assert.ok(bodyTypeQuestions.every((question) => question.options.length === 3))
  assert.ok(bodyTypeQuestions.flatMap((question) => question.options).every((option) => option.label.split(/\s+/).length <= 3))
})

test('body type scoring returns a single leading dosha for consistent answers', () => {
  assert.deepEqual(getBodyTypeResult(answersForChoice(0)).leadingDoshas, ['Vata'])
  assert.deepEqual(getBodyTypeResult(answersForChoice(1)).leadingDoshas, ['Pitta'])
  assert.deepEqual(getBodyTypeResult(answersForChoice(2)).leadingDoshas, ['Kapha'])
})

test('body type scoring preserves a tie as a combined profile', () => {
  const answers = answersForChoice(0)
  bodyTypeQuestions.slice(5).forEach((question) => { answers[question.id] = question.options[1].label })
  assert.deepEqual(getBodyTypeResult(answers).leadingDoshas, ['Vata', 'Pitta'])
})

