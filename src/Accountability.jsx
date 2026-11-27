import { useEffect, useMemo, useState } from 'react'
import { getMatches, isOnboardingStepComplete } from './accountabilityLogic.js'
import { bodyTypeQuestions, getBodyTypeResult } from './bodyType.js'
import AccountabilityDashboard from './AccountabilityDashboard.jsx'
import './accountability.css'

const storagePrefix = 'fitness-accountability:'

function useStoredState(name, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(`${storagePrefix}${name}`)
      return stored === null ? initialValue : JSON.parse(stored)
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(`${storagePrefix}${name}`, JSON.stringify(value))
    } catch {
      // The feature still works for the current session if storage is unavailable.
    }
  }, [name, value])

  return [value, setValue]
}

function localDateKey(date = new Date()) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function getWeekDateKeys(date = new Date()) {
  const monday = new Date(date)
  monday.setHours(0, 0, 0, 0)
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7))
  return Array.from({ length: 7 }, (_, index) => {
    const day = new Date(monday)
    day.setDate(monday.getDate() + index)
    return localDateKey(day)
  })
}

// The host app does not provide profile or authentication APIs yet. Keep this
// clearly scoped demo profile until those services are available.
const profile = {
  name: 'Anurag',
  dateOfBirth: '2001-02-01',
  heightCm: 170.2,
  weightKg: 51.5,
}

// Profile measurements alone are not enough to infer a goal.
const suggestedFitnessGoal = 'General Fitness'
const fitnessGoals = ['Weight Gain', 'Weight Loss', 'Muscle Building', 'Strength Improvement', 'General Fitness']

const experienceOptions = [
  'Beginner – Just starting',
  'Beginner – Less than 6 months',
  'Intermediate – 6 months to 2 years',
  'Experienced – More than 2 years',
]

const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
const availabilityOptions = [
  'Early Morning · 5–8 AM',
  'Morning · 8–11 AM',
  'Evening · 4–7 PM',
  'Night · 7–10 PM',
]

const challengeOptions = [
  'Lack of motivation',
  'Busy schedule / no time',
  'Difficulty following my diet',
  'Slow progress',
  'I start but stop after a few days',
  'Poor sleep / feeling tired',
  'Feeling uncomfortable at the gym',
  'Comparing myself with others',
  'Not knowing what to do',
  'Lack of support',
  'Difficulty staying disciplined',
  'Difficulty restarting after a break',
]

const motivationOptions = [
  "Seeing my partner's progress",
  'Someone checking on me',
  'Friendly competition',
  'Achieving weekly goals together',
  'Getting guidance from a coach',
  'Earning rewards',
  'Maintaining workout streaks',
  'Celebrating small achievements',
  'Becoming stronger and healthier',
]

const matchProfiles = [
  { id: 'sample-aarav', name: 'Aarav', goal: 'General Fitness', experience: 1, days: 3, weekDays: ['Monday', 'Wednesday', 'Friday'], time: 1, challenges: [1, 7], motivation: [1, 3] },
  { id: 'sample-maya', name: 'Maya', goal: 'General Fitness', experience: 0, days: 4, weekDays: ['Monday', 'Tuesday', 'Thursday', 'Saturday'], time: 2, challenges: [0, 1], motivation: [1, 4] },
  { id: 'sample-riya', name: 'Riya', goal: 'Weight Gain', experience: 0, days: 3, weekDays: ['Monday', 'Wednesday', 'Friday'], time: 1, challenges: [0, 2], motivation: [1, 4] },
  { id: 'sample-kabir', name: 'Kabir', goal: 'Weight Gain', experience: 1, days: 4, weekDays: ['Tuesday', 'Thursday', 'Saturday', 'Sunday'], time: 0, challenges: [1, 5], motivation: [3, 5] },
  { id: 'sample-nisha', name: 'Nisha', goal: 'Weight Loss', experience: 1, days: 4, weekDays: ['Monday', 'Wednesday', 'Friday', 'Sunday'], time: 2, challenges: [1, 2], motivation: [3, 5] },
  { id: 'sample-dev', name: 'Dev', goal: 'Weight Loss', experience: 2, days: 3, weekDays: ['Tuesday', 'Thursday', 'Saturday'], time: 2, challenges: [0, 7], motivation: [2, 3] },
  { id: 'sample-ishita', name: 'Ishita', goal: 'Muscle Building', experience: 1, days: 5, weekDays: ['Monday', 'Tuesday', 'Wednesday', 'Friday', 'Saturday'], time: 0, challenges: [1, 6], motivation: [0, 3] },
  { id: 'sample-vihaan', name: 'Vihaan', goal: 'Muscle Building', experience: 2, days: 4, weekDays: ['Monday', 'Wednesday', 'Thursday', 'Saturday'], time: 1, challenges: [0, 7], motivation: [2, 5] },
  { id: 'sample-meera', name: 'Meera', goal: 'Strength Improvement', experience: 0, days: 3, weekDays: ['Monday', 'Wednesday', 'Friday'], time: 1, challenges: [0, 5], motivation: [1, 4] },
  { id: 'sample-arjun', name: 'Arjun', goal: 'Strength Improvement', experience: 2, days: 4, weekDays: ['Tuesday', 'Thursday', 'Saturday', 'Sunday'], time: 0, challenges: [1, 7], motivation: [2, 3] },
]

const initialPreferences = {
  goal: suggestedFitnessGoal,
  experience: '',
  workoutDays: 0,
  weekDays: [],
  availability: '',
  challenges: [],
  motivations: [],
  bodyType: {},
}

const steps = [
  { emoji: '👋', title: 'What’s your', highlight: 'experience?', description: 'We’ll find someone with similar experience.' },
  { emoji: '🗓️', title: 'What does your', highlight: 'week look like?', description: 'Choose how often you want to work out and which days suit you.' },
  { emoji: '⏰', title: 'When do you like', highlight: 'to work out?', description: 'Pick a time that works for you. We’ll look for someone on a similar schedule.' },
  { emoji: '🧩', title: 'What’s stopping your', highlight: 'progress', description: 'Choose all the things that make it hard to keep going.' },
  { emoji: '✨', title: 'What gives you', highlight: 'motivation?', description: 'Choose all the things that motivate you.' },
  { emoji: '🌿', title: 'Get to know your', highlight: 'body type', description: 'Answer a few simple questions to find your Ayurvedic body type.' },
]

function ageFromDate(dateString) {
  const birthDate = new Date(`${dateString}T00:00:00`)
  const today = new Date()
  let age = today.getFullYear() - birthDate.getFullYear()
  const hasHadBirthday = today.getMonth() > birthDate.getMonth()
    || (today.getMonth() === birthDate.getMonth() && today.getDate() >= birthDate.getDate())
  if (!hasHadBirthday) age -= 1
  return age
}

function ArrowIcon({ direction = 'right' }) {
  return (
    <svg className={`arrow-icon arrow-icon--${direction}`} viewBox="0 0 32 24" aria-hidden="true">
      <path d="M3 12h25M18 3l10 9-10 9" fill="none" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ProgressDots({ activeStep }) {
  return (
    <div className="account-progress" aria-label={`Step ${activeStep + 1} of ${steps.length}`}>
      {steps.map((step, index) => (
        <span
          aria-current={index === activeStep ? 'step' : undefined}
          className={`account-progress__dot ${index === activeStep ? 'is-active' : ''} ${index < activeStep ? 'is-complete' : ''}`}
          key={step.highlight}
        />
      ))}
    </div>
  )
}

function TopBar({ activeStep, onBack, onExit }) {
  return (
    <header className="account-topbar">
      <button className="account-back" type="button" aria-label="Go back" onClick={onBack || onExit}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      {typeof activeStep === 'number' ? <ProgressDots activeStep={activeStep} /> : <span className="account-topbar__label">ACCOUNTABILITY</span>}
      <span className="account-topbar__spacer" />
    </header>
  )
}

function Intro({ emoji, title, highlight, description }) {
  return (
    <div className="account-intro">
      <span className="account-intro__emoji" aria-hidden="true">{emoji}</span>
      <h1>{title} <em>{highlight}</em></h1>
      <p>{description}</p>
    </div>
  )
}

function ChoiceButton({ selected, onClick, children, detail, compact = false }) {
  return (
    <button
      aria-pressed={selected}
      className={`account-choice ${selected ? 'is-selected' : ''} ${compact ? 'account-choice--compact' : ''}`}
      onClick={onClick}
      type="button"
    >
      <span className="account-choice__copy">
        <strong>{children}</strong>
        {detail && <small>{detail}</small>}
      </span>
      <span className="account-choice__check" aria-hidden="true">{selected ? '✓' : ''}</span>
    </button>
  )
}

function ChoiceGrid({ options, value, onChange, columns = 1, compact = false }) {
  return (
    <div className={`account-choice-grid account-choice-grid--${columns}`}>
      {options.map((option) => (
        <ChoiceButton
          compact={compact}
          key={option.label || option}
          selected={value === option.value || value === option}
          onClick={() => onChange(option.value ?? option)}
          detail={option.detail}
        >
          {option.label || option}
        </ChoiceButton>
      ))}
    </div>
  )
}

function MultiChoiceGrid({ options, values, onToggle, columns = 2, compact = false }) {
  return (
    <div className={`account-choice-grid account-choice-grid--${columns}`}>
      {options.map((option) => (
        <ChoiceButton
          compact={compact}
          key={option}
          selected={values.includes(option)}
          onClick={() => onToggle(option)}
        >
          {option}
        </ChoiceButton>
      ))}
    </div>
  )
}

function SectionHeading({ children, note }) {
  return <div className="account-section-heading"><h2>{children}</h2>{note && <span>{note}</span>}</div>
}

function ProfileSummary() {
  return (
    <div className="profile-summary">
      <div><span>Current weight</span><strong>{profile.weightKg} <small>kg</small></strong></div>
      <div><span>Height</span><strong>{profile.heightCm} <small>cm</small></strong></div>
      <div><span>Age</span><strong>{ageFromDate(profile.dateOfBirth)} <small>years</small></strong></div>
    </div>
  )
}

function GoalTransition({ goal, onExit, leaving }) {
  const goalAim = {
    'Weight Gain': 'Gain weight slowly and build strength.',
    'Weight Loss': 'Lose weight at a steady pace and build habits that last.',
    'General Fitness': 'Feel fitter, get stronger, and build a routine you can keep.',
  }

  return (
    <main className={`accountability-page goal-transition-page ${leaving ? 'is-leaving' : ''}`}>
      <TopBar onExit={onExit} />
      <div className="goal-transition-content">
        <span className="goal-transition-mark" aria-hidden="true">
          <svg viewBox="0 0 48 48"><path d="m10 34 11-11 7 7 11-14m-8 0h8v8" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
        <div className="goal-transition-copy">
          <span className="goal-transition-eyebrow">YOUR STARTING FOCUS</span>
          <h1>You’re looking for <em>{goal.toLowerCase()}</em></h1>
          <p>We’ll find you a partner with the same goal.</p>
        </div>
        <ProfileSummary />
        <div className="goal-focus-card"><span aria-hidden="true">✓</span><p>{goalAim[goal]}</p></div>
      </div>
      <div className="goal-transition-progress" aria-hidden="true"><span /></div>
    </main>
  )
}

function WorkoutWeekStep({ preferences, toggle }) {
  return (
    <>
      <div className="weekday-options">
        {weekDays.map((day) => (
          <button
            aria-pressed={preferences.weekDays.includes(day)}
            className={preferences.weekDays.includes(day) ? 'is-selected' : ''}
            key={day}
            onClick={() => toggle('weekDays', day)}
            type="button"
          >
            <span>{day.slice(0, 3)}</span>
          </button>
        ))}
      </div>
      <div className="week-advice">
        <span aria-hidden="true">↗</span>
        <p>Try to work out at least <strong>3 days a week.</strong></p>
      </div>
    </>
  )
}

function StepContent({ activeStep, preferences, update, toggle }) {
  if (activeStep === 0) return <ChoiceGrid options={experienceOptions} value={preferences.experience} onChange={(value) => update('experience', value)} />
  if (activeStep === 1) return <WorkoutWeekStep preferences={preferences} toggle={toggle} />
  if (activeStep === 2) return <ChoiceGrid options={availabilityOptions} value={preferences.availability} onChange={(value) => update('availability', value)} compact />
  if (activeStep === 3) return <MultiChoiceGrid options={challengeOptions} values={preferences.challenges} onToggle={(item) => toggle('challenges', item)} columns={1} compact />
  if (activeStep === 4) return <MultiChoiceGrid options={motivationOptions} values={preferences.motivations} onToggle={(item) => toggle('motivations', item)} columns={1} compact />
  if (activeStep === 5) return (
    <div className="body-type-question-list">
      {bodyTypeQuestions.map((question, index) => (
        <section className="body-type-question" key={question.id} aria-labelledby={`body-type-question-${question.id}`}>
          <h2 id={`body-type-question-${question.id}`}>{index + 1}. {question.question}</h2>
          <ChoiceGrid
            options={question.options.map(({ label }) => ({ label, value: label }))}
            value={(preferences.bodyType || {})[question.id] || ''}
            onChange={(value) => update('bodyType', { ...(preferences.bodyType || {}), [question.id]: value })}
            columns={3}
            compact
          />
        </section>
      ))}
    </div>
  )
  return null
}

function SetupFlow({ onExit, onComplete, startingPreferences = initialPreferences }) {
  const [activeStep, setActiveStep] = useState(0)
  const [showingGoal, setShowingGoal] = useState(true)
  const [goalLeaving, setGoalLeaving] = useState(false)
  const [preferences, setPreferences] = useState(() => ({
    ...startingPreferences,
    bodyType: Object.fromEntries(bodyTypeQuestions.map((question) => {
      const savedAnswer = startingPreferences.bodyType?.[question.id]
      const matchedOption = question.options.find((option) => option.label === savedAnswer || option.legacyLabels?.includes(savedAnswer))
      return [question.id, matchedOption?.label || savedAnswer || '']
    })),
  }))
  const step = steps[activeStep]

  useEffect(() => {
    if (!showingGoal) return undefined

    const leaveTimerId = window.setTimeout(() => setGoalLeaving(true), 3000)
    const finishTimerId = window.setTimeout(() => setShowingGoal(false), 3450)
    return () => {
      window.clearTimeout(leaveTimerId)
      window.clearTimeout(finishTimerId)
    }
  }, [showingGoal])

  const update = (key, value) => setPreferences((current) => ({ ...current, [key]: value }))
  const toggle = (key, value) => setPreferences((current) => {
    if (key === 'weekDays' && !current[key].includes(value) && current[key].length >= 6) return current
    const values = current[key].includes(value)
      ? current[key].filter((item) => item !== value)
      : [...current[key], value]

    return {
      ...current,
      [key]: values,
      ...(key === 'weekDays' ? { workoutDays: values.length } : {}),
    }
  })

  const goBack = () => {
    if (activeStep === 0) onExit()
    else setActiveStep((current) => current - 1)
  }

  const continueFlow = () => {
    if (!isOnboardingStepComplete(activeStep, preferences, bodyTypeQuestions)) return
    if (activeStep === steps.length - 1) onComplete(preferences)
    else setActiveStep((current) => current + 1)
  }

  if (showingGoal) return <GoalTransition goal={preferences.goal} onExit={onExit} leaving={goalLeaving} />

  return (
    <main className={`accountability-page setup-page ${activeStep >= 3 ? 'setup-page--choice-list' : ''}`}>
      <TopBar activeStep={activeStep} onBack={goBack} />
      <div className="setup-scroll">
        <Intro {...step} />
        <div className="setup-form">
          <StepContent activeStep={activeStep} preferences={preferences} update={update} toggle={toggle} />
        </div>
      </div>
      <div className="setup-action-bar">
        <span className="setup-step-count">{String(activeStep + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}</span>
        <button className="primary-action" type="button" disabled={!isOnboardingStepComplete(activeStep, preferences, bodyTypeQuestions)} onClick={continueFlow}>
          <span>{activeStep === steps.length - 1 ? 'Find my partner' : 'Continue'}</span><ArrowIcon />
        </button>
      </div>
    </main>
  )
}

function MatchCard({ candidate }) {
  return (
    <article className="match-card">
      <div className="match-card__top">
        <span className="partner-avatar">{candidate.name.slice(0, 1)}</span>
        <div className="match-card__identity"><strong>{candidate.name}</strong><span>{candidate.goal}</span></div>
        <span className="compatibility"><strong>{candidate.compatibility}%</strong><small>match</small></span>
      </div>
      <div className="match-card__details">
        <span>{experienceOptions[candidate.experience].split(' – ')[0]}</span>
        <span>{candidate.days} days / week</span>
        <span>{availabilityOptions[candidate.time].split(' · ')[0]}</span>
      </div>
    </article>
  )
}

function BodyTypeResult({ answers }) {
  const { scores, leadingDoshas, label } = getBodyTypeResult(answers)
  if (!label) return null
  return (
    <section className="body-type-result" aria-label="Indicative Ayurveda body type">
      <span className="dashboard-eyebrow">AYURVEDA BODY TYPE · SELF-ASSESSMENT</span>
      <h2>{label} {leadingDoshas.length === 1 ? 'leaning' : 'blend'}</h2>
      <p>Based on your answers: Vata {scores.Vata}, Pitta {scores.Pitta}, Kapha {scores.Kapha}.</p>
      <small>This is an indicative wellness summary, not a medical diagnosis.</small>
    </section>
  )
}

function MatchResults({ preferences, onBack, onContinue, onEdit }) {
  const candidate = useMemo(() => getMatches(preferences, matchProfiles, {
    experienceOptions, availabilityOptions, challengeOptions, motivationOptions,
  })[0] || null, [preferences])

  return (
    <main className="accountability-page results-page">
      <TopBar onBack={onBack} />
      <div className="results-scroll">
        <Intro
          emoji="🤝"
          title="Your match is"
          highlight="ready"
          description={candidate
            ? `Based on your answers, ${candidate.name} is your suggested accountability partner.`
            : 'We couldn’t find a partner yet. Try changing your answers.'}
        />
        {/* <BodyTypeResult answers={preferences.bodyType} /> */}
        {candidate ? (
          <>
            <div className="results-note"><span className="results-note__sparkle">✦</span><span><strong>Preview match · {candidate.compatibility}% compatible</strong><small>This prototype uses sample profiles and saves your choice on this device.</small></span></div>
            <MatchCard candidate={candidate} />
          </>
        ) : (
          <div className="empty-matches"><strong>We couldn’t find a partner yet.</strong><p>Try changing your answers.</p></div>
        )}
      </div>
      <div className="results-actions">
        <button className="text-action" type="button" onClick={onEdit}>Change my answers</button>
        {candidate && <button className="primary-action" type="button" onClick={() => onContinue(candidate)}><span>Continue</span><ArrowIcon /></button>}
      </div>
    </main>
  )
}

const checkinReasons = ['Busy schedule', 'Lack of motivation', 'Not feeling well', 'Poor sleep', 'Personal reasons', 'Other']
const nextStepByReason = {
  'Busy schedule': 'Pick a shorter session or move this workout to a day that works better.',
  'Lack of motivation': 'Send your partner a quick note and choose one small next step together.',
  'Not feeling well': 'Rest is part of progress. Return when you feel ready.',
  'Poor sleep': 'Take time to recover, or choose a lighter session next time.',
  'Personal reasons': 'That happens. You can plan your next workout when it feels right.',
  Other: 'Be kind to yourself and make a simple plan for your next session.',
}

function PillChoices({ options, value, onChange }) {
  return <div className="pill-choice-list">{options.map((option) => <button className={value === option ? 'is-selected' : ''} key={option} type="button" aria-pressed={value === option} onClick={() => onChange(option)}>{option}</button>)}</div>
}

const defaultCheckin = { workout: '', diet: '', sleep: '', energy: '', mood: '', reason: '', note: '' }

function CheckInCard({ onSave, savedCheckin }) {
  const [checkin, setCheckin] = useState(() => savedCheckin || defaultCheckin)
  const [status, setStatus] = useState('')
  useEffect(() => setCheckin(savedCheckin || defaultCheckin), [savedCheckin])
  const update = (key, value) => setCheckin((current) => ({ ...current, [key]: value }))
  const canEdit = !savedCheckin || Date.now() - savedCheckin.savedAt <= 24 * 60 * 60 * 1000
  const complete = Boolean(checkin.workout && checkin.diet && checkin.sleep && checkin.energy && checkin.mood)

  return (
    <section className="dashboard-card checkin-card">
      <div className="dashboard-card__heading"><span className="section-icon">✓</span><div><h2>Today’s check-in</h2><p>Your check-in is saved for today and can be edited for 24 hours.</p></div></div>
      <div className="checkin-field"><h3>Workout</h3><PillChoices options={['Completed', 'Rest day', 'Missed workout']} value={checkin.workout} onChange={(value) => update('workout', value)} /></div>
      <div className="checkin-field"><h3>Diet</h3><PillChoices options={['Followed my plan', 'Partially followed', 'Couldn’t follow']} value={checkin.diet} onChange={(value) => update('diet', value)} /></div>
      <div className="checkin-field"><h3>Sleep</h3><PillChoices options={['Good', 'Average', 'Poor']} value={checkin.sleep} onChange={(value) => update('sleep', value)} /></div>
      <div className="checkin-field"><h3>Energy</h3><PillChoices options={['High', 'Normal', 'Low']} value={checkin.energy} onChange={(value) => update('energy', value)} /></div>
      <div className="checkin-field"><h3>Mood</h3><PillChoices options={['Motivated', 'Normal', 'Demotivated']} value={checkin.mood} onChange={(value) => update('mood', value)} /></div>
      {checkin.workout === 'Missed workout' && (
        <div className="recovery-prompt">
          <h3>No worries. What got in the way?</h3>
          <PillChoices options={checkinReasons} value={checkin.reason} onChange={(value) => update('reason', value)} />
          {checkin.reason && <p>{nextStepByReason[checkin.reason]}</p>}
        </div>
      )}
      <label className="checkin-note"><span>Anything you’d like to share? (optional)</span><textarea rows="2" value={checkin.note} onChange={(event) => update('note', event.target.value)} /></label>
      <button className="dashboard-primary" type="button" disabled={!canEdit || !complete || (checkin.workout === 'Missed workout' && !checkin.reason)} onClick={() => { onSave({ ...checkin, date: localDateKey(), savedAt: Date.now() }); setStatus('Saved. Rest and recovery count too.') }}>{savedCheckin ? 'Update check-in' : 'Save today’s check-in'}</button>
      {!canEdit && <p className="account-note">The 24-hour edit window has closed for today’s check-in.</p>}
      {status && <p className="success-note" role="status">{status}</p>}
    </section>
  )
}

function PartnerCard({ partner, onMessage }) {
  const [message, setMessage] = useState('')
  const [sentMessages, setSentMessages] = useStoredState('partner-messages', [])
  const sendMessage = () => {
    const newMessage = message.trim()
    if (!newMessage) return
    const item = { text: newMessage, sentAt: Date.now() }
    setSentMessages((current) => [...current, item])
    onMessage?.()
    setMessage('')
  }
  const sendQuickMessage = (text) => {
    setSentMessages((current) => [...current, { text, sentAt: Date.now() }])
    onMessage?.()
  }

  return (
    <section className="dashboard-card partner-card">
      <div className="dashboard-card__heading"><span className="section-icon section-icon--partner">♡</span><div><h2>Your suggested partner</h2><p>Preview profile for {partner.goal.toLowerCase()}.</p></div></div>
      <div className="partner-profile"><span className="partner-avatar partner-avatar--large">{partner.name.slice(0, 1)}</span><div><strong>{partner.name}</strong><span>{partner.days} workout days · {availabilityOptions[partner.time].split(' · ')[0].toLowerCase()}</span></div><span className="partner-status">Preview</span></div>
      <p className="account-note">Messages are saved on this device. A real partner cannot receive them until the app has accounts and a messaging service.</p>
      <div className="partner-message-list" aria-live="polite">
        {sentMessages.length === 0 && <p className="account-note">Your messages will appear here.</p>}
        {sentMessages.map((item, index) => <div className="partner-message partner-message--mine" key={`${item.sentAt}-${index}`}><strong>You</strong><p>{item.text}</p><small>{new Date(item.sentAt).toLocaleString()}</small></div>)}
      </div>
      <div className="message-composer"><input aria-label="Message your partner" placeholder="Send an encouraging note" value={message} onChange={(event) => setMessage(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') sendMessage() }} /><button type="button" onClick={sendMessage} aria-label="Send message"><ArrowIcon /></button></div>
      <div className="partner-actions"><button type="button" onClick={() => sendQuickMessage('I’m cheering you on. One step at a time!')}>Send encouragement</button><button type="button" onClick={() => sendQuickMessage('Did you complete your workout today?')}>Ask about today</button><button type="button" onClick={() => sendQuickMessage('A quick reminder: your next small step is enough.')}>Send reminder</button></div>
    </section>
  )
}

function WeeklyCommitmentCard({ commitment, setCommitment }) {
  const [saved, setSaved] = useState(false)
  const toggleDay = (day) => setCommitment((current) => {
    if (current.workoutDays.includes(day) && current.workoutDays.length === 1) return current
    const workoutDays = current.workoutDays.includes(day)
      ? current.workoutDays.filter((item) => item !== day)
      : [...current.workoutDays, day]
    return { ...current, workoutDays, workoutTarget: Math.max(1, Math.min(current.workoutTarget, workoutDays.length)) }
  })

  return (
    <section className="dashboard-card weekly-card">
      <div className="dashboard-card__heading"><span className="section-icon section-icon--weekly">↗</span><div><h2>This week’s commitment</h2><p>Your plan is personal and can change with your schedule.</p></div></div>
      <div className="checkin-field"><h3>Planned workout days</h3><div className="weekday-options">{weekDays.map((day) => <button key={day} className={commitment.workoutDays.includes(day) ? 'is-selected' : ''} type="button" aria-pressed={commitment.workoutDays.includes(day)} onClick={() => toggleDay(day)}>{day.slice(0, 3)}</button>)}</div></div>
      <div className="commitment-fields">
        <label>Workout target <input type="number" min="1" max={Math.max(1, commitment.workoutDays.length)} value={commitment.workoutTarget} onChange={(event) => setCommitment((current) => ({ ...current, workoutTarget: Math.max(1, Math.min(Number(event.target.value) || 1, current.workoutDays.length)) }))} /> sessions</label>
        <label>Diet check-ins <input type="number" min="0" max="7" value={commitment.dietTarget} onChange={(event) => setCommitment((current) => ({ ...current, dietTarget: Math.max(0, Math.min(Number(event.target.value) || 0, 7)) }))} /> days</label>
        <label>Sleep goal <input type="number" min="4" max="12" value={commitment.sleepTarget} onChange={(event) => setCommitment((current) => ({ ...current, sleepTarget: Math.max(4, Math.min(Number(event.target.value) || 4, 12)) }))} /> hours</label>
      </div>
      <label className="checkin-note"><span>Personal goal for this week</span><textarea rows="2" value={commitment.personalGoal} onChange={(event) => setCommitment((current) => ({ ...current, personalGoal: event.target.value }))} placeholder="For example: get outside for a walk on rest days" /></label>
      <button className="dashboard-primary" type="button" onClick={() => { setSaved(true); window.setTimeout(() => setSaved(false), 2200) }}>Save weekly commitment</button>
      {saved && <p className="success-note" role="status">Commitment saved for this browser.</p>}
    </section>
  )
}

function Dashboard({ preferences, partner, onBack }) {
  return <AccountabilityDashboard preferences={preferences} partner={partner} onBack={onBack} />
}

export default function Accountability({ onExit }) {
  const [stage, setStage] = useStoredState('stage-v2', 'setup')
  const [preferences, setPreferences] = useStoredState('preferences-v2', initialPreferences)
  const [partner, setPartner] = useStoredState('partner-v2', null)

  if (stage === 'setup') {
    return <SetupFlow startingPreferences={preferences} onExit={onExit} onComplete={(nextPreferences) => { setPreferences(nextPreferences); setStage('matches') }} />
  }

  if (stage === 'matches') {
    return <MatchResults preferences={preferences} onBack={() => setStage('setup')} onEdit={() => setStage('setup')} onContinue={(matchedPartner) => { setPartner(matchedPartner); setStage('dashboard') }} />
  }

  if (!partner) {
    return <SetupFlow startingPreferences={preferences} onExit={onExit} onComplete={(nextPreferences) => { setPreferences(nextPreferences); setStage('matches') }} />
  }

  return <Dashboard preferences={preferences} partner={partner} onBack={onExit} />
}
