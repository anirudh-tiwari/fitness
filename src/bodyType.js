export const bodyTypeQuestions = [
  { id: 'shape', question: 'What is your body shape?', options: [{ label: 'Thin', dosha: 'Vata' }, { label: 'Medium', dosha: 'Pitta' }, { label: 'Heavy', dosha: 'Kapha' }] },
  { id: 'skin', question: 'How is your skin?', options: [{ label: 'Dry', dosha: 'Vata' }, { label: 'Normal', dosha: 'Pitta' }, { label: 'Oily', dosha: 'Kapha' }] },
  { id: 'appetite', question: 'How is your appetite?', options: [{ label: 'Varies often', legacyLabels: ['Changes often'], dosha: 'Vata' }, { label: 'Often hungry', legacyLabels: ['Feel hungry often'], dosha: 'Pitta' }, { label: 'Mostly steady', dosha: 'Kapha' }] },
  { id: 'digestion', question: 'How is your digestion?', options: [{ label: 'Gas / bloating', legacyLabels: ['Gas / Bloating'], dosha: 'Vata' }, { label: 'Fast', legacyLabels: ['Fast digestion'], dosha: 'Pitta' }, { label: 'Slow', legacyLabels: ['Slow digestion'], dosha: 'Kapha' }] },
  { id: 'cold', question: 'How do you feel in cold weather?', options: [{ label: 'Very cold', legacyLabels: ['Feel very cold'], dosha: 'Vata' }, { label: 'Comfortable', legacyLabels: ['Feel comfortable'], dosha: 'Pitta' }, { label: 'Cold tolerant', legacyLabels: ['Can tolerate cold'], dosha: 'Kapha' }] },
  { id: 'energy', question: 'How is your energy?', options: [{ label: 'Up and down', dosha: 'Vata' }, { label: 'High energy', legacyLabels: ['High and active'], dosha: 'Pitta' }, { label: 'Steady', dosha: 'Kapha' }] },
  { id: 'sleep', question: 'How do you sleep?', options: [{ label: 'Light sleep', dosha: 'Vata' }, { label: 'Normal sleep', dosha: 'Pitta' }, { label: 'Deep sleep', dosha: 'Kapha' }] },
  { id: 'stress', question: 'How do you react to stress?', options: [{ label: 'Overthinks', legacyLabels: ['Worry / Overthink'], dosha: 'Vata' }, { label: 'Gets angry', legacyLabels: ['Get angry'], dosha: 'Pitta' }, { label: 'Stays calm', legacyLabels: ['Stay calm'], dosha: 'Kapha' }] },
  { id: 'focus', question: 'How do you focus on work?', options: [{ label: 'Easily distracted', legacyLabels: ['Easily distracted; switch between tasks'], dosha: 'Vata' }, { label: 'Single-task focus', legacyLabels: ['Focus on one task at a time'], dosha: 'Pitta' }, { label: 'Slow and steady', legacyLabels: ['Prefer doing one task slowly'], dosha: 'Kapha' }] },
  { id: 'weight', question: 'How easily do you gain weight?', options: [{ label: 'Hard to gain', legacyLabels: ['Difficult to gain'], dosha: 'Vata' }, { label: 'Gain and lose', legacyLabels: ['Gain and lose easily'], dosha: 'Pitta' }, { label: 'Gain easily', dosha: 'Kapha' }] },
]

export function getBodyTypeResult(answers = {}) {
  const scores = { Vata: 0, Pitta: 0, Kapha: 0 }
  bodyTypeQuestions.forEach((question) => {
    const selected = question.options.find((option) => option.label === answers[question.id] || option.legacyLabels?.includes(answers[question.id]))
    if (selected) scores[selected.dosha] += 1
  })
  const highestScore = Math.max(...Object.values(scores))
  const leadingDoshas = Object.keys(scores).filter((dosha) => scores[dosha] === highestScore && highestScore > 0)
  return { scores, leadingDoshas, label: leadingDoshas.join('–') }
}
