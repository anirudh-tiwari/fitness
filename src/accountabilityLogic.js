export function scoreOverlap(selected = [], candidateValues = []) {
  if (!selected.length && !candidateValues.length) return 1
  const shared = selected.filter((value) => candidateValues.includes(value)).length
  const total = new Set([...selected, ...candidateValues]).size
  return total === 0 ? 1 : shared / total
}

export function isOnboardingStepComplete(activeStep, preferences, bodyQuestions = []) {
  if (activeStep === 0) return Boolean(preferences.experience)
  if (activeStep === 1) return preferences.weekDays.length >= 3 && preferences.weekDays.length <= 6
  if (activeStep === 2) return Boolean(preferences.availability)
  if (activeStep === 3) return preferences.challenges.length > 0
  if (activeStep === 4) return preferences.motivations.length > 0
  if (activeStep === 5) return bodyQuestions.every(({ id }) => Boolean(preferences.bodyType?.[id]))
  return false
}

export function getMatches(preferences, candidates, options) {
  const { experienceOptions, availabilityOptions, challengeOptions, motivationOptions } = options
  const currentUserId = options.currentUserId ?? preferences.userId
  const experienceIndex = experienceOptions.indexOf(preferences.experience)
  const preferredTimeIndex = availabilityOptions.indexOf(preferences.availability)
  const challengeIndexes = preferences.challenges.map((value) => challengeOptions.indexOf(value))
  const motivationIndexes = preferences.motivations.map((value) => motivationOptions.indexOf(value))

  return candidates
    .filter((candidate) => candidate.goal === preferences.goal)
    .filter((candidate) => candidate.id !== currentUserId)
    .filter((candidate) => candidate.available !== false && candidate.blocked !== true && candidate.optedOut !== true && candidate.activePartner !== true)
    .map((candidate) => {
      const experienceScore = Math.max(0, 1 - Math.abs(experienceIndex - candidate.experience) / 3)
      const frequencyScore = Math.max(0, 1 - Math.abs(preferences.workoutDays - candidate.days) / 6)
      const scheduleScore = (frequencyScore + scoreOverlap(preferences.weekDays, candidate.weekDays)) / 2
      const timeScore = Math.max(0, 1 - Math.abs(preferredTimeIndex - candidate.time) / 4)
      const availabilityScore = timeScore
      const challengeScore = scoreOverlap(challengeIndexes, candidate.challenges)
      const motivationScore = scoreOverlap(motivationIndexes, candidate.motivation)
      const compatibility = Math.round((
        0.3
        + experienceScore * 0.2
        + scheduleScore * 0.2
        + availabilityScore * 0.15
        + challengeScore * 0.1
        + motivationScore * 0.05
      ) * 100)
      return { ...candidate, compatibility }
    })
    .sort((first, second) => second.compatibility - first.compatibility)
}
