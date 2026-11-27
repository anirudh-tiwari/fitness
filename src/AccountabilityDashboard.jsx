import { useEffect, useMemo, useRef, useState } from 'react'
import partnerImage from './public/Fitpass-Banner.jpeg'
import ayurvedaImage from './public/ayurveda.jpeg'
import { getBodyTypeResult } from './bodyType.js'
import { dailyRoutine } from './utils.jsx'
import './accountability-dashboard.css'

const samplePartnerWorkoutImage = partnerImage

const sampleDietHistory = [
  { day: 'Today', status: 'Partial', records: ['Breakfast · oats and fruit', 'Lunch · dal, rice and vegetables', 'Dinner · Pending'] },
  { day: 'Yesterday', status: 'Completed', records: ['Breakfast · eggs and toast', 'Lunch · paneer bowl', 'Dinner · roti and vegetables'] },
  { day: '2 days ago', status: 'Completed', records: ['Breakfast · poha', 'Lunch · chicken and rice', 'Dinner · soup and toast'] },
]

const partnerDietHistory = [
  { day: 'Today', status: 'Completed', records: ['Breakfast · fruit and yogurt', 'Lunch · rice and vegetables', 'Dinner · logged'] },
  { day: 'Yesterday', status: 'Completed', records: ['Breakfast · logged', 'Lunch · logged', 'Dinner · logged'] },
  { day: '2 days ago', status: 'Partial', records: ['Breakfast · logged', 'Lunch · pending', 'Dinner · logged'] },
]

const partnerRoutineSample = [
  { label: 'Follow my morning routine', completed: true },
  { label: 'Have my planned breakfast', completed: true },
  { label: 'Complete my planned meals on time', completed: false },
  { label: 'Follow my daily activity plan', completed: true },
  { label: 'Follow my evening routine', completed: true },
]

function getDateOffset(daysAgo) {
  const date = new Date()
  date.setDate(date.getDate() - daysAgo)
  return date
}

function dateLabel(date) {
  return new Intl.DateTimeFormat(undefined, { weekday: 'short', month: 'short', day: 'numeric' }).format(date)
}

function todayWeekday() {
  return new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(new Date())
}

function StatusBadge({ children }) {
  const styleName = String(children).toLowerCase().replaceAll(' ', '-')
  return <span className={`ad-status ad-status--${styleName}`}>{children}</span>
}

function SectionTitle({ icon, title, subtitle }) {
  return (
    <div className="ad-section-title">
      <span aria-hidden="true">{icon}</span>
      <div><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div>
    </div>
  )
}

function CameraDialog({ onClose, onSubmit }) {
  const videoRef = useRef(null)
  const streamRef = useRef(null)
  const mountedRef = useRef(false)
  const [cameraState, setCameraState] = useState('requesting')
  const [cameraError, setCameraError] = useState('')
  const [cameraStream, setCameraStream] = useState(null)
  const [videoReady, setVideoReady] = useState(false)
  const [capture, setCapture] = useState('')
  const [location, setLocation] = useState(null)
  const [locationState, setLocationState] = useState('idle')
  const [locationError, setLocationError] = useState('')

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop())
    streamRef.current = null
    setCameraStream(null)
  }

  const startCamera = async () => {
    setCapture('')
    setLocation(null)
    setLocationState('idle')
    setLocationError('')
    setVideoReady(false)
    setCameraError('')
    setCameraState('requesting')
    stopCamera()

    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraState('error')
      setCameraError('Camera capture is not supported in this browser. Open this page on a device with camera access.')
      return
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false })
      if (!mountedRef.current) {
        stream.getTracks().forEach((track) => track.stop())
        return
      }
      streamRef.current = stream
      setCameraStream(stream)
      setCameraState('ready')
    } catch {
      if (!mountedRef.current) return
      setCameraState('error')
      setCameraError('Camera access is unavailable. Check camera permission and try again.')
    }
  }

  useEffect(() => {
    mountedRef.current = true
    startCamera()
    return () => {
      mountedRef.current = false
      streamRef.current?.getTracks().forEach((track) => track.stop())
    }
    // Camera is started once when the dialog opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (!cameraStream || !videoRef.current) return
    videoRef.current.srcObject = cameraStream
    videoRef.current.play().catch(() => {})
  }, [cameraStream])

  const takePhoto = () => {
    const video = videoRef.current
    if (!video?.videoWidth || !video?.videoHeight) return
    const canvas = document.createElement('canvas')
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    const context = canvas.getContext('2d')
    if (!context) {
      setCameraError('Could not capture this photo. Please try again.')
      return
    }
    context.drawImage(video, 0, 0, canvas.width, canvas.height)
    setCapture(canvas.toDataURL('image/jpeg', 0.86))
    stopCamera()
    setLocationState('requesting')
    if (!navigator.geolocation) {
      setLocationState('error')
      setLocationError('Location access is not available in this browser.')
      return
    }
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLocation({ latitude: coords.latitude, longitude: coords.longitude, accuracy: coords.accuracy })
        setLocationState('ready')
      },
      () => {
        setLocationState('error')
        setLocationError('Allow location access to attach your location to this workout photo.')
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 },
    )
  }

  const close = () => {
    stopCamera()
    onClose()
  }

  const submit = () => {
    if (!capture || !location) return
    onSubmit({ photo: capture, location })
    stopCamera()
  }

  return (
    <div className="ad-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) close() }}>
      <section className="ad-camera-dialog" role="dialog" aria-modal="true" aria-labelledby="ad-camera-title">
        <header><div><span className="ad-eyebrow">TODAY’S SESSION</span><h2 id="ad-camera-title">Log workout</h2></div><button type="button" className="ad-icon-button" onClick={close} aria-label="Close camera">×</button></header>
        {capture ? (
          <>
            <img className="ad-camera-preview" src={capture} alt="Captured workout photo preview" />
            <div className={`ad-location-capture ad-location-capture--${locationState}`} role="status">
              {locationState === 'requesting' && 'Attaching your location…'}
              {locationState === 'ready' && `Location attached · ±${Math.round(location.accuracy)} m accuracy`}
              {locationState === 'error' && locationError}
            </div>
          </>
        ) : cameraState === 'ready' ? (
          <div className="ad-camera-frame"><video ref={videoRef} autoPlay playsInline muted onLoadedMetadata={() => setVideoReady(true)} aria-label="Live camera preview" /></div>
        ) : cameraState === 'requesting' ? (
          <div className="ad-camera-state"><span className="ad-spinner" /><strong>Opening camera…</strong><p>Allow camera access when your device asks.</p></div>
        ) : (
          <div className="ad-camera-state ad-camera-state--error"><span aria-hidden="true">!</span><strong>Camera unavailable</strong><p>{cameraError}</p></div>
        )}
        <div className="ad-camera-actions">
          <button className="ad-secondary-button" type="button" onClick={close}>Cancel</button>
          {capture ? (
            <>
              <button className="ad-secondary-button" type="button" onClick={startCamera}>Retake</button>
              <button className="ad-primary-button" type="button" disabled={locationState !== 'ready'} onClick={submit}>Submit photo</button>
            </>
          ) : cameraState === 'ready' ? (
            <button className="ad-primary-button" type="button" disabled={!videoReady} onClick={takePhoto}>Capture photo</button>
          ) : cameraState === 'error' ? (
            <button className="ad-primary-button" type="button" onClick={startCamera}>Try camera again</button>
          ) : null}
        </div>
      </section>
    </div>
  )
}

function ProgressBar({ value, label }) {
  return (
    <div className="ad-progress">
      <div className="ad-progress-label"><span>{label}</span><strong>{value}%</strong></div>
      <div className="ad-progress-track" role="progressbar" aria-label={label} aria-valuemin="0" aria-valuemax="100" aria-valuenow={value}>
        <span style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
      </div>
    </div>
  )
}

function WorkoutSection({ isPartner, partner, todayIsRestDay, submittedWorkout, onLogWorkout }) {
  const myStatus = submittedWorkout ? 'Completed' : todayIsRestDay ? 'Rest Day' : 'Pending'
  const history = [
    { offset: 1, status: 'Completed', detail: 'Strength session · 42 min' },
    { offset: 2, status: 'Rest Day', detail: 'Planned recovery' },
    { offset: 3, status: 'Completed', detail: 'Full body · 35 min' },
    { offset: 4, status: 'Missed', detail: 'Busy schedule' },
  ]

  return (
    <section className="ad-card">
      <SectionTitle icon="▰" title="Workout" subtitle={isPartner ? 'Partner submission · read only' : 'Today’s workout'} />
      {isPartner ? (
        <>
          <div className="ad-status-row"><div><span className="ad-muted-label">TODAY · {dateLabel(new Date())}</span><h3>{partner.name} completed a workout</h3></div><StatusBadge>Completed</StatusBadge></div>
          <div className="ad-workout-photo-frame ad-workout-photo-frame--sample"><img src={samplePartnerWorkoutImage} alt="Sample partner workout photo from a gym session" /></div>
          <p className="ad-submission-time">Submitted today at 10:32 AM</p>
          <div className="ad-readonly-note">This workout was shared by {partner.name}.</div>
        </>
      ) : (
        <>
          <div className="ad-status-row"><div><span className="ad-muted-label">TODAY · {dateLabel(new Date())}</span><h3>{myStatus === 'Rest Day' ? 'Recovery is part of your plan' : myStatus === 'Completed' ? 'Workout logged' : 'Ready when you are'}</h3></div><StatusBadge>{myStatus}</StatusBadge></div>
          {submittedWorkout ? (
            <><div className="ad-workout-photo-frame"><img src={submittedWorkout.photo} alt="Your submitted workout photo" /></div><p className="ad-submission-time">Submitted today at {submittedWorkout.time}</p></>
          ) : myStatus === 'Rest Day' ? (
            <div className="ad-rest-message"><span aria-hidden="true">☾</span><p>Today is a planned rest day. Take the recovery you scheduled.</p></div>
          ) : (
            <div className="ad-pending-message"><p>Capture a photo after your session to mark today as complete.</p><button type="button" className="ad-primary-button" onClick={onLogWorkout}>＋ Log Workout</button></div>
          )}
          <h3 className="ad-subheading">Workout history</h3>
          <div className="ad-history-list">
            {history.map((item) => <div className="ad-history-row" key={item.offset}><span className="ad-history-date">{dateLabel(getDateOffset(item.offset))}</span><span className="ad-history-detail">{item.detail}</span><StatusBadge>{item.status}</StatusBadge></div>)}
          </div>
        </>
      )}
    </section>
  )
}

function DietSection({ isPartner }) {
  const records = isPartner ? partnerDietHistory : sampleDietHistory
  const today = records[0]
  return (
    <section className="ad-card">
      <SectionTitle icon="◉" title="Diet" subtitle="From Nutrition · sample food logs" />
      <div className="ad-status-row"><div><span className="ad-muted-label">TODAY’S LOGGING</span><h3>{isPartner ? `${today.records.length} planned meals logged` : 'Your meal log'}</h3></div><StatusBadge>{today.status}</StatusBadge></div>
      <div className="ad-meal-list">{today.records.map((record) => <div className="ad-meal-row" key={record}><span className={record.endsWith('Pending') ? 'ad-meal-dot is-pending' : 'ad-meal-dot'} />{record}</div>)}</div>
      <h3 className="ad-subheading">Diet history</h3>
      <div className="ad-history-list">
        {records.slice(1).map((entry) => <div className="ad-history-row" key={entry.day}><span className="ad-history-date">{entry.day}</span><span className="ad-history-detail">{entry.records.length} meal logs</span><StatusBadge>{entry.status}</StatusBadge></div>)}
      </div>
      <p className="ad-footnote">Food logging stays in Nutrition. This dashboard only shows sample records.</p>
    </section>
  )
}

function RoutineSection({ isPartner, tasks, onToggleTask, partnerName }) {
  const completed = isPartner ? partnerRoutineSample.filter((task) => task.completed).length : tasks.filter((task) => task.completed).length
  const taskList = isPartner ? partnerRoutineSample : tasks
  const percent = Math.round((completed / Math.max(1, taskList.length)) * 100)
  const history = isPartner
    ? [{ day: 'Yesterday', completed: 4, total: 5 }, { day: '2 days ago', completed: 3, total: 5 }]
    : [{ day: 'Yesterday', completed: 4, total: 5 }, { day: '2 days ago', completed: 3, total: 5 }]

  return (
    <section className="ad-card">
      <SectionTitle icon="✓" title="Daily Routine" subtitle={isPartner ? `${partnerName}’s shared routine · read only` : 'Small daily actions, built around your goal'} />
      <div className="ad-routine-count"><strong>{completed}/{taskList.length}</strong><span>tasks completed</span></div>
      <ProgressBar value={percent} label="Daily routine completion" />
      <div className="ad-task-list">
        {taskList.map((task, index) => (
          <label className={`ad-task ${task.completed ? 'is-complete' : ''} ${isPartner ? 'is-readonly' : ''}`} key={task.label}>
            {isPartner ? <span className="ad-task-check" aria-hidden="true">{task.completed ? '✓' : ''}</span> : <input type="checkbox" checked={task.completed} onChange={() => onToggleTask(index)} />}
            <span>{task.label}</span>
            {isPartner && <small>{task.completed ? 'Completed' : 'Pending'}</small>}
          </label>
        ))}
      </div>
      <h3 className="ad-subheading">Previous days</h3>
      <div className="ad-history-list">{history.map((item) => <div className="ad-history-row" key={item.day}><span className="ad-history-date">{item.day}</span><span className="ad-history-detail">{item.completed}/{item.total} tasks</span><StatusBadge>{Math.round((item.completed / item.total) * 100)}% complete</StatusBadge></div>)}</div>
    </section>
  )
}

function WeeklySummary({ isPartner, plannedWorkouts, completedWorkouts, routinePercent, summaryRef }) {
  const workoutPercent = Math.min(100, Math.round((completedWorkouts / Math.max(1, plannedWorkouts)) * 100))
  const dietPercent = isPartner ? 86 : 71
  const previousWeek = isPartner ? 63 : 54
  const improvement = workoutPercent - previousWeek
  return (
    <section className="ad-card ad-weekly-summary" ref={summaryRef}>
      <SectionTitle icon="↗" title={isPartner ? 'Partner weekly summary' : 'Your weekly summary'} subtitle="Habits and consistency, without body comparisons." />
      <div className="ad-weekly-stat-grid">
        <div><span>Planned workouts</span><strong>{plannedWorkouts}</strong></div>
        <div><span>Completed workouts</span><strong>{completedWorkouts}</strong></div>
        <div><span>Missed activities</span><strong>{isPartner ? '1' : '1 workout · 2 tasks'}</strong></div>
        <div><span>Vs previous week</span><strong className={improvement >= 0 ? 'ad-positive' : 'ad-neutral'}>{improvement >= 0 ? '+' : ''}{improvement}%</strong></div>
      </div>
      <ProgressBar value={workoutPercent} label={`Workout attendance · ${completedWorkouts}/${plannedWorkouts}`} />
      <ProgressBar value={dietPercent} label={`Diet logging consistency · ${isPartner ? '6/7' : '5/7'} days`} />
      <ProgressBar value={routinePercent} label={`Daily Routine completion · ${routinePercent}%`} />
      <p className="ad-footnote">Progress reflects each person’s own plan and commitments.</p>
    </section>
  )
}

const mealTypes = ['Breakfast', 'Morning snack', 'Lunch', 'Evening snack', 'Dinner']

function AyurvedaHighlight({ onOpen }) {
  return (
    <section className="ad-card ad-ayurveda-highlight">
      <div className="ad-ayurveda-copy">
        <span className="ad-ayurveda-mark"><img src={ayurvedaImage} alt="Ayurveda wellness" /></span>
        <div>
          <div className="ad-ayurveda-tags"><span>PERSONALIZED</span><span>AYURVEDA</span></div>
          <h2>Want Faster Results ?</h2>
          <p>Follow Ayurveda tips and see the difference.</p>
          <button className="ad-text-link" type="button" onClick={onOpen}>Explore All Tips <span aria-hidden="true">→</span></button>
        </div>
      </div>
    </section>
  )
}

export function AyurvedaDetailsPage() {
  return (
    <main className="accountability-page ad-dashboard ad-ayurveda-page">
      <div className="ad-dashboard-scroll">
        <section className="ad-vata-hero">
          <div className="ad-vata-hero-copy">
            <span className="ad-vata-kicker"><span aria-hidden="true">✳</span> YOUR AYURVEDA PROFILE</span>
            <h1>Your body type is <strong>VATA</strong></h1>
          </div>
          <a className="ad-vata-search-preview" href="https://www.youtube.com/results?search_query=Vata+Weight+Gain+Secret" target="_blank" rel="noreferrer" aria-label="Search YouTube for Vata Weight Gain Secret">
            <div className="ad-vata-search-top"><span className="ad-vata-youtube-mark"><span aria-hidden="true">▶</span> YouTube</span><span className="ad-vata-search-label">SEARCH PREVIEW</span></div>
            <div className="ad-vata-search-query"><span aria-hidden="true">⌕</span><strong>Vata Weight Gain Secret</strong><span className="ad-vata-search-submit" aria-hidden="true">⌕</span></div>
            <div className="ad-vata-search-bottom"><strong>Tap to search on YouTube</strong><span aria-hidden="true">↗</span></div>
          </a>
        </section>

        <section className="ad-vata-routine-section" aria-labelledby="ad-vata-routine-title">
          <div className="ad-vata-section-heading ad-vata-routine-heading">
            <h2 id="ad-vata-routine-title">Vata Weight Gain Tips</h2>
          </div>
          <div className="ad-vata-routine-grid">
            {dailyRoutine.map((routine, index) => (
              <article className="ad-vata-routine-card" key={routine.title}>
                <div className="ad-vata-routine-card-heading"><span>{String(index + 1).padStart(2, '0')}</span><h3>{routine.title}</h3></div>
                <ul>{routine.items.map((item) => <li key={item}><span aria-hidden="true">✳</span><p>{item}</p></li>)}</ul>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}

function DietLogDialog({ onClose, onSave, existingTypes }) {
  const [mealType, setMealType] = useState(mealTypes.find((type) => !existingTypes.includes(type)) || mealTypes[0])
  const [description, setDescription] = useState('')
  return (
    <div className="ad-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <form className="ad-meal-dialog" onSubmit={(event) => { event.preventDefault(); if (description.trim()) onSave({ type: mealType, description: description.trim(), loggedAt: new Date() }) }}>
        <header><div><span className="ad-eyebrow">TODAY’S NUTRITION</span><h2>Log a meal</h2></div><button type="button" className="ad-icon-button" onClick={onClose} aria-label="Close meal log">×</button></header>
        <label><span>Meal</span><select value={mealType} onChange={(event) => setMealType(event.target.value)}>{mealTypes.map((type) => <option value={type} key={type}>{type}{existingTypes.includes(type) ? ' · update' : ''}</option>)}</select></label>
        <label><span>What did you have?</span><input autoFocus maxLength="90" placeholder="For example, oats and fruit" value={description} onChange={(event) => setDescription(event.target.value)} /></label>
        <div className="ad-camera-actions"><button className="ad-secondary-button" type="button" onClick={onClose}>Cancel</button><button className="ad-primary-button" type="submit" disabled={!description.trim()}>Save meal</button></div>
      </form>
    </div>
  )
}

function TodaySection({ isPartner, workout, todayIsRestDay, mealLogs, onLogWorkout, onLogMeal, partnerName }) {
  const partnerMealCount = 4
  const allMealsLogged = mealTypes.every((type) => mealLogs.some((meal) => meal.type === type))
  const mealCount = isPartner ? partnerMealCount : mealLogs.length
  const dietTone = (isPartner ? true : Boolean(workout)) && mealCount === mealTypes.length ? 'green' : mealCount >= 3 ? 'yellow' : 'red'
  const workoutTone = isPartner ? 'red' : workout ? 'green' : todayIsRestDay ? 'neutral' : 'red'

  return (
    <section className="ad-card ad-today-section">
      <div className="ad-plain-section-heading"><h2>Today</h2></div>
      <div className="ad-today-log-list">
        <article className={`ad-today-log-card ad-tone-${workoutTone}`}>
          <div className="ad-today-log-copy"><span className="ad-today-log-label">WORKOUT</span><p>{isPartner ? 'Preferred day | Preferred time missed | Not Logged' : 'Add your gym photo'}</p></div>
          {!isPartner && <button type="button" className="ad-log-icon-button" onClick={onLogWorkout} disabled={todayIsRestDay} aria-label="Add gym workout photo">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h3l1.5-2h7L17 7h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/><circle cx="12" cy="13" r="3.5" fill="none" stroke="currentColor" strokeWidth="1.8"/></svg>
          </button>}
        </article>

        <article className={`ad-today-log-card ad-tone-${dietTone}`}>
          {isPartner ? <div className="ad-diet-log-trigger ad-diet-log-readonly"><span className="ad-today-log-copy"><span className="ad-today-log-label">DIET</span><span className="ad-today-log-hint">{mealCount}/{mealTypes.length} meals</span></span></div> : <button type="button" className="ad-diet-log-trigger" onClick={onLogMeal}>
            <span className="ad-today-log-copy"><span className="ad-today-log-label">DIET</span><span className="ad-today-log-hint">{mealCount}/{mealTypes.length} meals</span></span>
            <span className="ad-log-icon-button" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg></span>
          </button>}
        </article>
      </div>
      <p className="ad-week-legend ad-today-legend"><span className="ad-legend-dot ad-legend-dot--red" /> Needs attention <span className="ad-legend-dot ad-legend-dot--yellow" /> In progress <span className="ad-legend-dot ad-legend-dot--green" /> Complete</p>
    </section>
  )
}

function getWeekRange(weekOffset) {
  const today = new Date()
  const monday = new Date(today)
  monday.setHours(0, 0, 0, 0)
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7) - (weekOffset * 7))
  const sunday = new Date(monday)
  sunday.setDate(monday.getDate() + 6)
  const format = (date) => new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' }).format(date)
  return `${format(monday)} – ${format(sunday)}`
}

function WeekSection({ isPartner, partner, weekOffset, setWeekOffset, preferences, workoutLogged, mealLogs }) {
  const target = isPartner ? Math.max(1, partner.days || 4) : Math.max(1, preferences.workoutDays || preferences.weekDays?.length || 3)
  const workoutCount = isPartner ? (weekOffset === 0 ? 3 : weekOffset === 1 ? 4 : 2) : weekOffset === 0 ? 2 + Number(workoutLogged) : weekOffset === 1 ? 4 : 2
  const workoutTone = workoutCount >= 3 ? 'yellow' : 'red'
  const mealCount = isPartner ? 4 : mealLogs.length
  const allMealsLoggedToday = mealTypes.every((type) => mealLogs.some((meal) => meal.type === type))
  const dietTone = weekOffset >= 2 ? 'red' : weekOffset === 1 ? 'green' : isPartner ? 'yellow' : mealCount === 0 ? 'red' : allMealsLoggedToday ? 'green' : 'yellow'
  const dietMessage = weekOffset >= 2
    ? 'A previous day has a missed meal.'
    : weekOffset === 1
      ? 'No missed days or meals in this sample week.'
      : isPartner
        ? `${mealCount} of ${mealTypes.length} meals logged today.`
        : mealCount === 0
        ? 'Start logging today’s meals. Previous days are up to date.'
        : allMealsLoggedToday
          ? 'All previous days and today’s meals are logged.'
          : 'Previous days are logged; today’s meals are in progress.'

  return (
    <section className="ad-card ad-week-section">
      <div className="ad-week-heading">
        <div className="ad-plain-section-heading"><h2>This week</h2></div>
        <div className="ad-week-controls"><button type="button" aria-label="Previous week" onClick={() => setWeekOffset((offset) => offset + 1)}>‹</button><span>{getWeekRange(weekOffset)}</span><button type="button" aria-label="Next week" disabled={weekOffset === 0} onClick={() => setWeekOffset((offset) => Math.max(0, offset - 1))}>›</button></div>
      </div>
      <div className="ad-week-report-grid">
        <article className={`ad-week-report-card ad-tone-${workoutTone}`}>
          <span className="ad-today-log-label">WORKOUT</span>
          <strong>{workoutCount}/{target} days</strong>
          <p>{workoutCount >= 3 ? 'Three or more workout days completed.' : 'Complete 3 workout days to reach yellow.'}</p>
          <div className="ad-week-mini-track"><span style={{ width: `${Math.min(100, Math.round((workoutCount / target) * 100))}%` }} /></div>
        </article>
        <article className={`ad-week-report-card ad-tone-${dietTone}`}>
          <span className="ad-today-log-label">DIET</span>
          <strong>{weekOffset === 0 ? `${mealCount}/${mealTypes.length} today` : weekOffset === 1 ? '7/7 days' : 'Missed meals'}</strong>
          <p>{dietMessage}</p>
          <div className="ad-week-mini-track"><span style={{ width: `${weekOffset === 0 ? Math.round((mealCount / mealTypes.length) * 100) : weekOffset === 1 ? 100 : 72}%` }} /></div>
        </article>
      </div>
    </section>
  )
}

export default function AccountabilityDashboard({ preferences, partner, onBack }) {
  const [activeTab, setActiveTab] = useState('mine')
  const [submittedWorkout, setSubmittedWorkout] = useState(null)
  const [cameraOpen, setCameraOpen] = useState(false)
  const [notice, setNotice] = useState('')
  const [sentMessages, setSentMessages] = useState([])
  const [showPreviousDays, setShowPreviousDays] = useState(false)
  const [showAyurvedaPage, setShowAyurvedaPage] = useState(false)
  const [mealLogs, setMealLogs] = useState([
    { type: 'Breakfast', description: 'Oats and fruit' },
    { type: 'Morning snack', description: 'Yogurt' },
    { type: 'Lunch', description: 'Rice and vegetables' },
  ])
  const [mealDialogOpen, setMealDialogOpen] = useState(false)
  const [weekOffset, setWeekOffset] = useState(0)
  const weeklySummaryRef = useRef(null)
  const isPartner = activeTab === 'partner'
  const bodyType = getBodyTypeResult(preferences.bodyType || {}).label || 'personal'
  const fitnessGoal = preferences.goal || 'General Fitness'
  const routineLabels = useMemo(() => [
    `Follow my ${bodyType} morning routine`,
    'Have my planned breakfast',
    'Complete my planned meals on time',
    `Follow my ${fitnessGoal.toLowerCase()} daily activity`,
    'Follow my evening routine',
  ], [bodyType, fitnessGoal])
  const [routineTasks, setRoutineTasks] = useState(() => routineLabels.map((label, index) => ({ label, completed: index === 0 || index === 2 })))

  const todayIsRestDay = Array.isArray(preferences.weekDays) && preferences.weekDays.length > 0 && !preferences.weekDays.includes(todayWeekday())
  const plannedWorkouts = isPartner ? 4 : Math.max(1, preferences.workoutDays || preferences.weekDays?.length || 3)
  const completedWorkouts = isPartner ? 3 : 2 + Number(Boolean(submittedWorkout))
  const myRoutinePercent = Math.round((routineTasks.filter((task) => task.completed).length / routineTasks.length) * 100)
  const partnerRoutinePercent = Math.round((partnerRoutineSample.filter((task) => task.completed).length / partnerRoutineSample.length) * 100)
  const routinePercent = isPartner ? partnerRoutinePercent : myRoutinePercent
  if (showAyurvedaPage) return <AyurvedaDetailsPage preferences={preferences} onBack={() => setShowAyurvedaPage(false)} />

  const sendSampleMessage = (kind) => {
    const message = kind === 'encouragement'
      ? 'You’re doing great. Keep showing up for yourself!'
      : 'A gentle reminder: your next small step is waiting when you are.'
    const sentAt = new Date()
    setSentMessages((current) => [{ message, sentAt }, ...current])
    setNotice(`${kind === 'encouragement' ? 'Encouragement' : 'Reminder'} sent to ${partner.name} (sample).`)
  }

  return (
    <main className="accountability-page ad-dashboard">
      <header className="account-topbar ad-topbar">
        <button className="account-back" type="button" aria-label="Back to home" onClick={onBack}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <div className="ad-topbar-title"><strong>ACCOUNTABILITY</strong><span>PARTNER DASHBOARD</span></div>
        <span className="account-topbar__spacer" />
      </header>

      <div className="ad-dashboard-scroll">
        <div className="ad-tabs" role="tablist" aria-label="Progress views">
          <button type="button" role="tab" id="ad-tab-mine" aria-selected={!isPartner} aria-controls="ad-progress-panel" className={!isPartner ? 'is-active' : ''} onClick={() => setActiveTab('mine')}>My Progress</button>
          <button type="button" role="tab" id="ad-tab-partner" aria-selected={isPartner} aria-controls="ad-progress-panel" className={isPartner ? 'is-active' : ''} onClick={() => setActiveTab('partner')}>{partner.name}’s Progress</button>
        </div>

        <div id="ad-progress-panel" role="tabpanel" aria-labelledby={isPartner ? 'ad-tab-partner' : 'ad-tab-mine'}>
          <TodaySection isPartner={isPartner} partnerName={partner.name} workout={submittedWorkout} todayIsRestDay={todayIsRestDay} mealLogs={mealLogs} onLogWorkout={() => setCameraOpen(true)} onLogMeal={() => setMealDialogOpen(true)} />
          {!isPartner && <AyurvedaHighlight onOpen={() => setShowAyurvedaPage(true)} />}
          <WeekSection isPartner={isPartner} partner={partner} weekOffset={weekOffset} setWeekOffset={setWeekOffset} preferences={preferences} workoutLogged={Boolean(submittedWorkout)} mealLogs={mealLogs} />
        </div>
      </div>

      {cameraOpen && <CameraDialog onClose={() => setCameraOpen(false)} onSubmit={({ photo, location }) => { setSubmittedWorkout({ photo, location, gymName: 'Fitpass Central Gym', time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) }); setCameraOpen(false) }} />}
      {mealDialogOpen && <DietLogDialog onClose={() => setMealDialogOpen(false)} existingTypes={mealLogs.map((meal) => meal.type)} onSave={(meal) => { setMealLogs((current) => [...current.filter((item) => item.type !== meal.type), meal]); setMealDialogOpen(false) }} />}
    </main>
  )
}
