import test from 'node:test'
import assert from 'node:assert/strict'
import { getMatches, isOnboardingStepComplete, scoreOverlap } from '../src/accountabilityLogic.js'

const options = {
  experienceOptions: ['Beginner', 'Intermediate', 'Experienced'],
  availabilityOptions: ['Early', 'Morning', 'Evening', 'Night'],
  challengeOptions: ['Time', 'Motivation', 'Recovery'],
  motivationOptions: ['Encouragement', 'Progress'],
}

const preferences = {
  userId: 'self',
  goal: 'General Fitness',
  experience: 'Intermediate',
  workoutDays: 3,
  weekDays: ['Monday', 'Wednesday', 'Friday'],
  availability: 'Morning',
  challenges: ['Time'],
  motivations: ['Encouragement'],
}

const candidate = (overrides = {}) => ({
  id: 'candidate', goal: 'General Fitness', experience: 1, days: 3,
  weekDays: ['Monday', 'Wednesday', 'Friday'], time: 1,
  challenges: [0], motivation: [0], ...overrides,
})

test('matching requires the same goal and excludes self, unavailable, blocked, opted-out, and active-partner candidates', () => {
  const candidates = [
    candidate({ id: 'self' }),
    candidate({ id: 'other-goal', goal: 'Weight Loss' }),
    candidate({ id: 'unavailable', available: false }),
    candidate({ id: 'blocked', blocked: true }),
    candidate({ id: 'opted-out', optedOut: true }),
    candidate({ id: 'already-matched', activePartner: true }),
    candidate({ id: 'eligible' }),
  ]

  assert.deepEqual(getMatches(preferences, candidates, options).map(({ id }) => id), ['eligible'])
})

test('weighted matching ranks the closer schedule and preferences first', () => {
  const close = candidate({ id: 'close' })
  const lessClose = candidate({
    id: 'less-close', experience: 2, days: 5,
    weekDays: ['Tuesday', 'Thursday', 'Saturday'], time: 3,
    challenges: [2], motivation: [1],
  })

  const matches = getMatches(preferences, [lessClose, close], options)
  assert.equal(matches[0].id, 'close')
  assert.ok(matches[0].compatibility > matches[1].compatibility)
})

test('overlap score uses intersection over union and handles empty preferences', () => {
  assert.equal(scoreOverlap(['a', 'b'], ['b', 'c']), 1 / 3)
  assert.equal(scoreOverlap([], []), 1)
})

test('each onboarding step stays incomplete until its required inputs are selected', () => {
  const empty = { experience: '', weekDays: [], availability: '', challenges: [], motivations: [], bodyType: {} }
  const questions = [{ id: 'one' }, { id: 'two' }]
  for (let step = 0; step < 6; step += 1) {
    assert.equal(isOnboardingStepComplete(step, empty, questions), false, `step ${step + 1} should start disabled`)
  }

  const filled = {
    experience: 'Beginner', weekDays: ['Monday', 'Wednesday', 'Friday'], availability: 'Morning',
    challenges: ['Time'], motivations: ['Encouragement'], bodyType: { one: 'Thin', two: 'Dry' },
  }
  for (let step = 0; step < 6; step += 1) {
    assert.equal(isOnboardingStepComplete(step, filled, questions), true, `step ${step + 1} should enable after selection`)
  }

  assert.equal(isOnboardingStepComplete(1, { ...empty, weekDays: ['Monday'] }, questions), false)
  assert.equal(isOnboardingStepComplete(1, { ...empty, weekDays: ['Monday', 'Wednesday'] }, questions), false)
  assert.equal(isOnboardingStepComplete(1, { ...empty, weekDays: ['Monday', 'Wednesday', 'Friday'] }, questions), true)
  assert.equal(isOnboardingStepComplete(1, { ...empty, weekDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] }, questions), false)
})
