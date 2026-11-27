import { Fragment, useEffect, useState } from 'react'
import Accountability from './Accountability.jsx'
import { AyurvedaDetailsPage } from './AccountabilityDashboard.jsx'
import banner from './public/Fitpass-Banner-1.jpeg'
import bannerTwo from './public/Fitpass-Banner-2.jpeg'
import abhaIcon from './public/icons/abha.png'
import coachIcon from './public/icons/fitcoach.png'
import feastIcon from './public/icons/fitfeast.png'
import healIcon from './public/icons/fitheal.png'
import fitpassIcon from './public/icons/fitpass.png'
import tvIcon from './public/icons/fitpass_tv.png'
import sportsIcon from './public/icons/sports.png'
import storeIcon from './public/icons/store.png'
import bananaShakeImage from './public/banana-shake.jpeg'
import paranthaImage from './public/meal-parantha.jpeg'

const services = [
  { label: 'FITPASS', image: fitpassIcon },
  { label: 'SPORTS', image: sportsIcon },
  { label: 'FITFEAST', image: feastIcon },
  { label: 'FITCOACH', image: coachIcon },
  { label: 'STORE', image: storeIcon, sale: true },
  { label: 'FITPASS-TV', image: tvIcon },
  { label: 'FITHEAL', image: healIcon },
  { label: 'ABHA', image: abhaIcon },
]

const banners = [
  { image: banner, alt: "Let's reserve your first workout. Reserve now." },
  { image: bannerTwo, alt: 'FITPASS 360 fitness, nutrition, coaching, and health services.' },
]

function LocationArrow() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <path d="M8 5.5 33.7 17a2 2 0 0 1-.2 3.7l-10.1 3.4-3.4 10.1a2 2 0 0 1-3.7.2L4.8 8.8a2.4 2.4 0 0 1 3.2-3.3Z" fill="currentColor" />
    </svg>
  )
}

function CoinMark() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <ellipse cx="15.5" cy="21" rx="11.5" ry="5" fill="#e8ad32" />
      <path d="M4 11.5v8.8c0 2.8 5.1 5 11.5 5s11.5-2.2 11.5-5v-8.8" fill="#f4c94f" />
      <ellipse cx="15.5" cy="11.5" rx="11.5" ry="5" fill="#ffe18a" />
      <ellipse cx="15.5" cy="11.5" rx="7.3" ry="2.7" fill="#f5cf61" />
    </svg>
  )
}

function ProfileMark() {
  return (
    <span className="profile-mark" aria-label="Profile">
      <svg viewBox="0 0 44 44" aria-hidden="true">
        <path d="M10 19c0-10 5-15 12-15s12 5 12 15v4H10z" fill="#d7d1c5" />
        <path d="M13 17c1-8 5-11 10-11s9 3 10 11" fill="none" stroke="#a39d92" strokeWidth="2" />
        <ellipse cx="22" cy="22" rx="10" ry="12" fill="#f1c8a6" />
        <path d="M12 21c.3-7 4-11 10-11 6 0 10 4 10 11-3-1-5-3-6-6-3 3-8 5-14 6Z" fill="#68645d" />
        <circle cx="18.5" cy="22" r="1" fill="#34332f" />
        <circle cx="25.5" cy="22" r="1" fill="#34332f" />
        <path d="M19 28c2 1.5 4 1.5 6 0" fill="none" stroke="#a76c5c" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    </span>
  )
}

function Header() {
  return (
    <header className="home-header">
      <div className="location-block">
        <span className="location-mark"><LocationArrow /></span>
        <span className="location-copy">
          <span className="location-city">III, India <span className="chevron" /></span>
          <span className="location-weather"><strong>24.6°</strong><span> - Sunny</span></span>
        </span>
      </div>
      <div className="account-block">
        <span className="balance"><CoinMark /><strong>₹0</strong></span>
        <ProfileMark />
      </div>
    </header>
  )
}

function ServiceGrid() {
  return (
    <section className="services" aria-label="Explore fitness services">
      {services.map(({ label, image, sale }) => (
        <a className="service" href="#" key={label} onClick={(event) => event.preventDefault()}>
          <span className="service-image-wrap">
            {sale && <span className="sale-tag">SALE</span>}
            <img className="service-image" src={image} alt="" />
          </span>
          <span className="service-label">{label}</span>
        </a>
      ))}
    </section>
  )
}

function VerificationIcon() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="27" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M17 22h30M21 22v8c0 7 5 12 11 12s11-5 11-12v-8M26 22v8m12-8v8M32 42v6m-9 0h18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M28 31h8l4 5H24z" fill="currentColor" />
      <circle cx="32" cy="33" r="2" fill="#f7dfe1" />
    </svg>
  )
}

function VerificationPrompt() {
  return (
    <aside className="verification">
      <span className="verification-icon"><VerificationIcon /></span>
      <span className="verification-copy">
        <strong>Verification Required</strong>
        <span>Please verify your email address</span>
      </span>
      <span className="verification-arrow" aria-hidden="true" />
    </aside>
  )
}

function NavGlyph({ name }) {
  const shared = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round' }
  if (name === 'Home') return <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M9 12 20 5l11 7-2 17-9 6-9-6z" fill="currentColor" /><path d="M15 20h10v8H15zM17 17v-2h6v2m-3 3v4m-3-2h6" {...shared} stroke="#fff" /></svg>
  if (name === 'Accountability') return <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 34s-14-8.4-14-18a8 8 0 0 1 14-5.2A8 8 0 0 1 34 16c0 9.6-14 18-14 18Z" {...shared} /><path d="m13 20 4.3 4.2L27 15" {...shared} /></svg>
  if (name === 'Nutrition') return <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M10 8h20v24H10zM15 5h10v6H15zM14 17h8m-8 5h8m-8 5h6" {...shared} /><path d="M26 24c0-4 7-4 7 0 0 3-3 7-4 7s-3-4-3-7Zm3-3c0-2 1-3 3-4" {...shared} /></svg>
  return <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M8 14h24l-2 21H10zM14 14V9a6 6 0 0 1 12 0v5" {...shared} /></svg>
}

function BottomNavigation({ activeTab, onSelect }) {
  const items = ['Home', 'Accountability', 'Nutrition', 'Store']
  return (
    <nav className="bottom-navigation" aria-label="Main navigation">
      <div className="nav-items">
        {items.slice(0, 2).map((label) => (
          <button className={`nav-item ${activeTab === label ? 'active' : ''}`} type="button" key={label} onClick={() => onSelect(label)}>
            <span className="nav-glyph"><NavGlyph name={label} /></span><span>{label}</span>
          </button>
        ))}
        <button className="nav-add" type="button" aria-label="Add"><span /></button>
        <button className={`nav-item ${activeTab === 'Nutrition' ? 'active' : ''}`} type="button" onClick={() => onSelect('Nutrition')}>
          <span className="nav-glyph"><NavGlyph name="Nutrition" /></span><span>Nutrition</span>
        </button>
        <a className="nav-item" href="#" onClick={(event) => event.preventDefault()}>
          <span className="nav-glyph"><NavGlyph name="Store" /></span><span>Store</span>
        </a>
      </div>
    </nav>
  )
}

function App() {
  const [activeBanner, setActiveBanner] = useState(0)
  const [activeTab, setActiveTab] = useState('Home')
  const [activeSection, setActiveSection] = useState('DIET')

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveBanner((current) => (current + 1) % banners.length)
    }, 2000)

    return () => window.clearInterval(intervalId)
  }, [])

  if (activeTab === 'Accountability') {
    return <><Accountability onExit={() => setActiveTab('Home')} /><BottomNavigation activeTab={activeTab} onSelect={setActiveTab} /></>
  }

  if (activeTab === 'Nutrition' && activeSection === 'AYURVEDA') {
    return <><SectionSelector activeSection={activeSection} onSelect={setActiveSection} /><AyurvedaDetailsPage /><BottomNavigation activeTab={activeTab} onSelect={setActiveTab} /></>
  }

  if (activeTab === 'Nutrition' && activeSection === 'DIET') {
    return <main className="nutrition-screen"><SectionSelector activeSection={activeSection} onSelect={setActiveSection} /><DietScreen /><BottomNavigation activeTab={activeTab} onSelect={setActiveTab} /></main>
  }
  if (activeTab === 'Nutrition' && activeSection === 'WORKOUT') {
    return <main className="nutrition-screen"><SectionSelector activeSection={activeSection} onSelect={setActiveSection} /><WorkoutScreen /><BottomNavigation activeTab={activeTab} onSelect={setActiveTab} /></main>
  }

  return (
    <main className="home-screen">
      <Header />
      <section className="hero" aria-label="Featured fitness offers">
        <img
          className={activeBanner === 1 ? 'hero-image hero-image--portrait' : 'hero-image'}
          src={banners[activeBanner].image}
          alt={banners[activeBanner].alt}
        />
        <div className="carousel-dots" role="group" aria-label="Choose banner">
          {banners.map((item, index) => (
            <button
              aria-label={`Show banner ${index + 1}`}
              aria-pressed={activeBanner === index}
              className={activeBanner === index ? 'selected' : ''}
              key={item.image}
              onClick={() => setActiveBanner(index)}
              type="button"
            />
          ))}
        </div>
      </section>
      <ServiceGrid />
      <VerificationPrompt />
      <BottomNavigation activeTab={activeTab} onSelect={(tab) => { setActiveTab(tab); if (tab === 'Nutrition') setActiveSection('DIET') }} />
    </main>
  )
}

function SectionSelector({ activeSection, onSelect }) {
  return (
    <nav className="section-selector" aria-label="Nutrition sections">
      {['DIET', 'WORKOUT', 'AYURVEDA'].map((section) => (
        <button type="button" key={section} className={activeSection === section ? 'is-active' : ''} onClick={() => onSelect(section)}>{section}</button>
      ))}
    </nav>
  )
}

function MealGlyph({ name }) {
  if (name === 'cookie') return <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M33 19a6 6 0 0 1-7-8 14 14 0 1 0 13 14 6 6 0 0 1-6-6Z" fill="currentColor"/><circle cx="14" cy="17" r="1.7" fill="white"/><circle cx="22" cy="25" r="1.7" fill="white"/><circle cx="13" cy="27" r="1.5" fill="white"/></svg>
  if (name === 'cutlery') return <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M12 7v10m-4-10v7a4 4 0 0 0 8 0V7m-4 11v16M27 7v27m0-27c-5 5-5 12 0 14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
  if (name === 'tea') return <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M9 17h20v10a7 7 0 0 1-7 7h-6a7 7 0 0 1-7-7V17Zm20 3h3a4 4 0 0 1 0 8h-4M14 12V8m7 4V6m7 6V8" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
  if (name === 'moon') return <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M31 25A14 14 0 0 1 15 8a14 14 0 1 0 17 17Z" fill="currentColor"/></svg>
  return <svg viewBox="0 0 40 40" aria-hidden="true"><path d="m20 4 3.4 10.6L34 18l-10.6 3.4L20 32l-3.4-10.6L6 18l10.6-3.4L20 4Zm12 21 1.5 4.5L38 31l-4.5 1.5L32 37l-1.5-4.5L26 31l4.5-1.5L32 25Z" fill="currentColor"/></svg>
}

function DietScreen() {
  const meals = [
    { title: 'Early Morning', food: 'Banana Shake', kcal: '184', time: '09:51 am', photo: bananaShakeImage, summary: 'Add yogurt or a few nuts for more protein.', complete: true },
    { title: 'Breakfast', food: 'Aloo Parantha', kcal: '406', time: '09:52 am', photo: paranthaImage, summary: 'Pair it with curd and add fruit or vegetables for balance.', complete: true },
    { title: 'Mid Morning', icon: 'cookie' }, { title: 'Lunch', icon: 'cutlery' }, { title: 'Tea Time', icon: 'tea' }, { title: 'Dinner', icon: 'moon' }, { title: 'Post Dinner', icon: 'sparkle' },
  ]
  return (
    <div className="diet-screen">
      <div className="diet-day"><span>‹</span><div><strong>Today</strong></div><span>›</span></div>
      <section className="calorie-summary">
        <div className="calorie-gauge"><svg viewBox="0 0 600 250" aria-hidden="true"><path d="M45 220 A255 210 0 0 1 555 220"/><path className="gauge-progress" d="M45 220 A255 210 0 0 1 555 220"/></svg></div>
        <strong className="calories-left">1367.5</strong><span className="calories-caption">calories left</span>
        <div className="calorie-equation"><span>1957.45 budget + <b>0.0 exercise</b> − <em>590.0 food</em></span></div>
      </section>
      <div className="macro-stats">{[['108 g','Carbs'],['76 g','Protein'],['108 g','Fat'],['138 g','Fiber']].map(([value,label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
      <div className="macro-bar"><i/><i/><i/><i/></div>
      {/* MEAL UI */}
      <h2 className="meals-heading">YOUR MEALS</h2>
      <section className="meal-list">{meals.map((meal) => (
        <Fragment key={meal.title}>
          <article className={`meal-card ${meal.complete ? 'meal-card--complete' : ''}`}>
            <span className={`meal-icon ${meal.complete ? '' : `meal-icon--${meal.icon}`}`}>{meal.complete ? '✓' : <MealGlyph name={meal.icon} />}</span><div className="meal-copy">{meal.complete && <strong><b>{meal.kcal} kcal</b> {meal.title}</strong>}{!meal.complete && <strong>{meal.title}</strong>}{meal.food && !meal.photo && <span>{meal.food}</span>}{meal.photo && <div className="meal-photo-time"><img className="meal-food-photo" src={meal.photo} alt="" /><span className="meal-food-label">{meal.food}</span><time>{meal.time}</time></div>}{meal.summary && <div className="meal-ai-summary"><span aria-hidden="true">✦</span><div><h3>AI Summary</h3><p>{meal.summary}</p></div></div>}</div>
            <button type="button" aria-label={`Add ${meal.title}`} className="meal-add">+</button>{meal.time && !meal.photo && <time>{meal.time}</time>}
          </article>
        </Fragment>
      ))}</section>
    </div>
  )
}

const workoutImages = import.meta.glob('./public/workout/*.{gif,jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' })
const WORKOUT_MAXES_STORAGE_KEY = 'fitness-workout-maxes-v1'

function readWorkoutMaxes() {
  try {
    const stored = window.localStorage.getItem(WORKOUT_MAXES_STORAGE_KEY)
    return stored ? JSON.parse(stored) : {}
  } catch {
    return {}
  }
}

function WorkoutScreen() {
  const [activeDay, setActiveDay] = useState('MONDAY')
  const [maxWeights, setMaxWeights] = useState(readWorkoutMaxes)
  const [editingWeight, setEditingWeight] = useState('')
  const [draftWeight, setDraftWeight] = useState('')

  useEffect(() => {
    try {
      window.localStorage.setItem(WORKOUT_MAXES_STORAGE_KEY, JSON.stringify(maxWeights))
    } catch {
      // Keep the workout screen usable if browser storage is unavailable.
    }
  }, [maxWeights])

const days = [
  {
    day: 'MONDAY',
    focus: 'PULL DAY',
    exercises: [
      {
        tag: 'BACK',
        name: 'Bent Over Barbell Row',
        image: 'Barbell-Bent-Over-Row-Back.gif',
        sets: '3 sets · 8–12 reps',
        points: [
          'Dono pair kandhon ki chaudai par rakho aur barbell ko palms neeche ki taraf rakhkar pakdo.',
          'Knees ko halka bend karo, hips peeche le jao aur upper body ko lagbhag 45 degree tak aage jhukao. Back seedhi rakho.',
          'Barbell ko pet ki taraf kheecho aur elbows ko peeche le jao. Back muscles ko squeeze karo.',
          'Barbell kheechte waqt saans bahar chhodo aur dheere neeche laate waqt saans andar lo.',
          'Poori exercise mein body ki position same rakho. Back gol mat karo aur weight uthane ke liye jhatka mat lagao.'
        ]
      },
      {
        tag: 'BACK',
        name: 'Dumbbell Pullover',
        image: 'Dumbbell-Pullover-Back.gif',
        sets: '3 sets · 10–12 reps',
        points: [
          'Flat bench par peeth ke bal leto aur dono pair zameen par rakho.',
          'Ek dumbbell ko dono haathon se achhe se pakdo aur chest ke upar rakho. Elbows halka bend rakho.',
          'Dumbbell ko dheere-dheere sir ke peeche le jao, jab tak back aur chest mein comfortable stretch feel ho.',
          'Dumbbell ko wapas chest ke upar laate waqt saans bahar chhodo aur peeche le jaate waqt saans andar lo.',
          'Kamar ko zyada upar mat uthao aur elbows ka bend baar-baar mat badlo. Halka weight lo aur stretch ko force mat karo.'
        ]
      },
      {
        tag: 'BICEPS',
        name: 'Incline Dumbbell Curl',
        image: 'Incline-Dumbbell-Curl-Biceps.gif',
        sets: '3 sets · 10–12 reps',
        points: [
          'Bench ko 45–60 degree par set karo aur us par baithkar poori back ko support do.',
          'Dono haathon mein dumbbells pakdo, palms aage ki taraf rakho aur haathon ko naturally neeche latakne do.',
          'Sirf elbows ko bend karke dumbbells ko kandhon ki taraf uthao aur biceps ko squeeze karo.',
          'Dumbbells upar uthate waqt saans bahar chhodo aur dheere neeche laate waqt saans andar lo.',
          'Elbows ko aage mat lao aur body ko hilakar weight mat uthao. Neeche jaate waqt haathon ko comfortably seedha hone do.'
        ]
      },
      {
        tag: 'BICEPS',
        name: 'Hammer Curls',
        image: 'Dumbbell-Hammer-Curl.gif',
        sets: '3 sets · 10–12 reps',
        points: [
          'Seedhe khade ho jao aur dono haathon mein dumbbells pakdo. Dono palms ek doosre ki taraf hon.',
          'Elbows ko body ke paas rakho aur kalai seedhi rakho.',
          'Sirf elbows ko bend karke dumbbells ko kandhon ki taraf uthao. Haathon ki grip mat ghumao.',
          'Dumbbells upar uthate waqt saans bahar chhodo aur dheere neeche laate waqt saans andar lo.',
          'Body ko aage-peeche mat hilao aur elbows ko aage mat lao. Weight ko control ke saath uthao aur neeche lao.'
        ]
      },
      {
        tag: 'TRAPS',
        name: 'Barbell Shrugs',
        image: 'Barbell-Shrugs.gif',
        sets: '3 sets · 12–15 reps',
        points: [
          'Seedhe khade ho jao aur barbell ko kandhon ki chaudai par pakdo. Haath neeche seedhe rakho.',
          'Elbows ko bend kiye bina dono kandhon ko seedha kaanon ki taraf uthao.',
          'Kandhon ko upar 1–2 seconds rok kar gardan aur kandhon ke beech wale muscles ko squeeze karo.',
          'Kandhe upar uthate waqt saans bahar chhodo aur dheere neeche laate waqt saans andar lo.',
          'Kandhon ko gol-gol mat ghumao, gardan seedhi rakho aur knees se jhatka dekar weight mat uthao.'
        ]
      }
    ]
  },

  {
    day: 'TUESDAY',
    focus: 'PUSH DAY',
    exercises: [
      {
        tag: 'CHEST',
        name: 'Dumbbell Bench Press',
        image: 'Dumbbell-Bench-Press.gif',
        maxWeight: '40',
        previousMaxWeight: '37.5',
        sets: '4 sets · 8–10 reps',
        points: [
          'Flat bench par peeth ke bal leto aur dono pair zameen par achhe se tikao.',
          'Kandhon ko halka peeche aur neeche rakho. Dono dumbbells ko chest ke upar pakdo aur palms aage ki taraf rakho.',
          'Dumbbells ko dheere-dheere chest ke dono sides mein neeche lao. Elbows ko body se lagbhag 45–60 degree door rakho.',
          'Dumbbells ko wapas upar push karo. Upar push karte waqt saans bahar chhodo aur neeche laate waqt saans andar lo.',
          'Kalai seedhi rakho, hips ko bench se mat uthao aur dumbbells ko upar aapas mein mat takrao. Weight utna hi lo jitna control kar sako.'
        ]
      },
      {
        tag: 'CHEST',
        name: 'Dumbbell Fly',
        image: 'Dumbbell-Chest-Fly.gif',
        sets: '3 sets · 10–12 reps',
        points: [
          'Flat bench par leto, pair zameen par rakho aur dono dumbbells ko chest ke upar pakdo. Palms ek doosre ki taraf hon.',
          'Elbows ko halka bend rakho aur poori exercise mein utna hi bend maintain karo.',
          'Dono haathon ko dheere-dheere sides mein kholo, jaise kisi ko hug karne ke liye haath kholte ho. Chest mein comfortable stretch feel karo.',
          'Dono haathon ko wapas chest ke upar lao aur chest ko squeeze karo. Upar laate waqt saans bahar chhodo aur neeche jaate waqt saans andar lo.',
          'Haathon ko bahut zyada neeche mat le jao aur elbows ko baar-baar bend mat karo. Is exercise mein heavy weight ki jagah stretch aur control important hai.'
        ]
      },
      {
        tag: 'SHOULDERS',
        name: 'Overhead Barbell Press',
        image: 'Barbell-Standing-Shoulders-Press-Shoulder.gif',
        sets: '3 sets · 8–10 reps',
        points: [
          'Dono pair kandhon ki chaudai par rakho aur pet ke muscles tight rakho.',
          'Barbell ko upper chest ke paas pakdo. Grip kandhon se thodi chaudi rakho aur kalai seedhi rakho.',
          'Chin ko halka peeche karke barbell ko seedha sir ke upar push karo. Bar upar pahunchne par sir ko normal position mein lao.',
          'Barbell upar push karte waqt saans bahar chhodo aur dheere upper chest tak laate waqt saans andar lo.',
          'Kamar ko zyada peeche mat modo aur knees se jhatka mat lagao. Barbell ko gardan ke peeche mat le jao.'
        ]
      },
      {
        tag: 'SHOULDERS',
        name: 'Dumbbell Lateral Raise',
        image: 'Dumbbell-Lateral-Raise-shoulder-AFIX.gif',
        sets: '3 sets · 12–15 reps',
        points: [
          'Seedhe khade ho jao aur dono haathon mein dumbbells pakdo. Haath body ke sides mein rakho.',
          'Elbows ko halka bend karo aur dono haathon ko sides se thoda aage ki direction mein uthao.',
          'Haathon ko kandhon ki height tak uthao. Kalai normal rakho aur kandhon ko kaanon ki taraf mat uthao.',
          'Dumbbells upar uthate waqt saans bahar chhodo aur dheere neeche laate waqt saans andar lo.',
          'Body ko hilakar weight mat uthao aur haathon ko kandhon se bahut upar mat le jao. Halke weight se bhi ye exercise achhe se hoti hai.'
        ]
      },
      {
        tag: 'TRICEPS',
        name: 'Overhead Dumbbell Triceps Extension',
        image: 'Dumbbell-Overhead-Triceps-Extension.gif',
        sets: '3 sets · 10–12 reps',
        points: [
          'Seedhe khade ho jao ya back support wali bench par baith jao. Ek dumbbell ko dono haathon se achhe se pakdo.',
          'Dumbbell ko sir ke upar uthao aur elbows ko sir ke paas rakho.',
          'Sirf elbows ko bend karke dumbbell ko dheere-dheere sir ke peeche le jao. Triceps mein comfortable stretch feel karo.',
          'Elbows ko seedha karke dumbbell wapas upar uthao. Upar uthate waqt saans bahar chhodo aur neeche laate waqt saans andar lo.',
          'Elbows ko zyada bahar mat failao aur kamar ko peeche mat modo. Dumbbell par grip achhi rakho aur halka weight use karo.'
        ]
      },
      {
        tag: 'TRICEPS',
        name: 'Close Grip Bench Press',
        image: 'Close-Grip-Barbell-Bench-Press.gif',
        sets: '3 sets · 8–10 reps',
        points: [
          'Flat bench par leto, dono pair zameen par tikao aur kandhon ko halka peeche aur neeche rakho.',
          'Barbell ko kandhon ki chaudai ya usse thodi kam grip mein pakdo. Dono haathon ko bahut paas mat rakho.',
          'Barbell ko dheere-dheere chest ke neeche wale hisse ki taraf lao. Elbows ko body ke paas rakho.',
          'Barbell ko wapas upar push karo. Upar push karte waqt saans bahar chhodo aur neeche laate waqt saans andar lo.',
          'Kalai seedhi rakho aur barbell ko chest par bounce mat karo. Heavy weight lagane par spotter ya safety bars ki help lo.'
        ]
      }
    ]
  },

  {
    day: 'WEDNESDAY',
    focus: 'LEGS DAY',
    exercises: [
      {
        tag: 'QUADS',
        name: 'Barbell Stiff Leg',
        image: 'Barbell-Stiff-Leg.gif',
        sets: '3 sets · 8–10 reps each side',
        points: [
          'Dono pair hips ki chaudai par rakho aur barbell ko thighs ke saamne pakadkar seedhe khade ho jao.',
          'Knees ko lagbhag seedha rakho, bas halka bend rakho. Knees ko poori tarah lock mat karo.',
          'Hips ko peeche le jaate hue upper body ko aage jhukao aur barbell ko legs ke paas se dheere neeche lao.',
          'Jab thighs ke peeche wale muscles mein achha stretch feel ho, hips ko aage laakar wapas seedhe khade ho jao. Neeche jaate waqt saans andar lo aur upar aate waqt saans bahar chhodo.',
          'Back ko gol mat karo aur barbell ko zabardasti floor tak mat le jao. Dono pair zameen par rakho aur halka weight use karo.'
        ]
      },
      {
        tag: 'QUADS',
        name: 'Barbell Lunge',
        image: 'Barbell-Lunge.gif',
        sets: '3 sets · 10 steps each leg',
        points: [
          'Rack ki help se barbell ko upper back ke muscles par rakho, gardan par nahi. Dono haathon se barbell ko achhe se pakdo.',
          'Seedhe khade ho jao, pet tight rakho aur ek pair se aage comfortable bada step lo.',
          'Dono knees ko bend karke neeche jao. Peeche wale pair ka knee zameen ke paas lao, lekin zameen par mat patko.',
          'Aage wale pair se push karke upar aao aur doosre pair se agla step lo. Neeche jaate waqt saans andar lo aur upar aate waqt saans bahar chhodo.',
          'Aage wale pair ki heel zameen par rakho aur knee ko andar mat jaane do. Balance ke liye pehle bina weight ke practice karo.'
        ]
      },
      {
        tag: 'HAMSTRINGS',
        name: 'Romanian Deadlift',
        image: 'Barbell-Romanian-Deadlift-Hips-FIX.gif',
        sets: '3 sets · 10 reps',
        points: [
          'Barbell ko thighs ke saamne pakadkar seedhe khade ho jao. Dono pair hips ki chaudai par rakho.',
          'Knees ko halka bend karo aur hips ko peeche le jao, jaise peeche rakhi wall ko hips se touch karna ho.',
          'Barbell ko legs ke bilkul paas rakhte hue dheere neeche lao. Back seedhi rakho aur knees ko zyada bend mat karo.',
          'Jab thighs ke peeche stretch feel ho, hips ko aage laakar seedhe khade ho jao. Neeche jaate waqt saans andar lo aur upar aate waqt saans bahar chhodo.',
          'Back ko gol mat karo aur upar aakar kamar ko peeche mat modo. Barbell ko floor tak le jaana zaroori nahi hai.'
        ]
      },
      {
        tag: 'HAMSTRINGS',
        name: 'Leg Curl',
        image: 'Leg-Curl.gif',
        sets: '3 sets · 10 reps',
        points: [
          'Leg curl machine par machine ke type ke hisaab se pet ke bal leto ya seat par baitho.',
          'Machine ko apni height ke hisaab se adjust karo. Roller pad ko ankle ke thoda upar rakho aur knee ko machine ke ghoomne wale joint ke saamne rakho.',
          'Knees ko bend karke heels ko hips ki taraf kheecho. Thighs ke peeche wale muscles ko squeeze karo.',
          'Pair bend karte waqt saans bahar chhodo aur dheere wapas seedhe karte waqt saans andar lo.',
          'Hips ko seat ya bench se mat uthao aur weight ko jhatke se mat kheecho. Pairon ko neeche chhodne ki jagah control se wapas lao.'
        ]
      },
      {
        tag: 'CALVES',
        name: 'Standing Calf Raises',
        image: 'Barbell-Standing-CalfRaise.gif',
        sets: '3 sets · 12–15 reps',
        points: [
          'Agar barbell use kar rahe ho toh use upper back ke muscles par rakho, gardan par nahi. Dono pair hips ki chaudai par rakho.',
          'Agar platform use kar rahe ho toh pairon ke aage wale hisse ko platform par rakho aur heels ko bahar rakho.',
          'Heels ko dheere neeche lao, phir pairon ke aage wale hisse par pressure dekar heels ko jitna comfortably ho sake upar uthao.',
          'Upar 1–2 seconds rukkar calves ko squeeze karo. Upar jaate waqt saans bahar chhodo aur neeche aate waqt saans andar lo.',
          'Knees ko baar-baar bend mat karo aur bounce mat karo. Beginners pehle bina weight ke balance aur movement ki practice karein.'
        ]
      }
    ]
  },

  {
    day: 'FRIDAY',
    focus: 'PUSH DAY',
    exercises: [
      {
        tag: 'CHEST',
        name: 'Incline Dumbbell Press',
        image: 'Dumbbell-Incline-Bench-Press-Chest.gif',
        sets: '3 sets · 10–12 reps',
        points: [
          'Bench ko 30–45 degree par set karo aur us par letkar dono pair zameen par tikao.',
          'Kandhon ko halka peeche aur neeche rakho. Dumbbells ko upper chest ke dono sides mein pakdo.',
          'Dumbbells ko seedha upar push karo aur phir dheere-dheere upper chest ke sides tak neeche lao.',
          'Upar push karte waqt saans bahar chhodo aur neeche laate waqt saans andar lo.',
          'Elbows ko body se bahut zyada bahar mat failao, kalai seedhi rakho aur dumbbells ko upar aapas mein mat takrao. Hips ko bench se mat uthao.'
        ]
      },
      {
        tag: 'CHEST',
        name: 'Decline Barbell Press',
        image: 'Barbell-Decline-Bench-Press.gif',
        sets: '3 sets · 8–10 reps',
        points: [
          'Decline bench par leto, jismein sir neeche aur pair upar hote hain. Pairon ko bench ke support mein achhe se fix karo.',
          'Kandhon ko halka peeche rakho aur barbell ko kandhon se thodi chaudi grip mein pakdo.',
          'Barbell ko dheere-dheere chest ke neeche wale hisse tak lao. Elbows ko bahut zyada bahar mat failao.',
          'Barbell ko wapas upar push karo. Upar push karte waqt saans bahar chhodo aur neeche laate waqt saans andar lo.',
          'Kalai seedhi rakho aur barbell ko chest par bounce mat karo. Barbell nikalne aur wapas rack par rakhne ke liye spotter ki help lo.'
        ]
      },
      {
        tag: 'SHOULDERS',
        name: 'Barbell Front Raise',
        image: 'Barbell-Front-Raise-Shoulders.gif',
        sets: '3 sets · 10–12 reps',
        points: [
          'Seedhe khade ho jao aur barbell ko thighs ke saamne pakdo. Palms neeche ki taraf aur grip kandhon ki chaudai par rakho.',
          'Elbows ko halka bend rakho aur pet ke muscles tight rakho.',
          'Dono haathon ko saamne ki taraf uthao, jab tak barbell kandhon ki height tak na aa jaaye. Elbows ka bend same rakho.',
          'Barbell upar uthate waqt saans bahar chhodo aur dheere thighs ke paas wapas laate waqt saans andar lo.',
          'Barbell ko chest ke paas kheechne ki jagah saamne se uthao. Body ko peeche mat jhukao aur halka weight use karo.'
        ]
      },
      {
        tag: 'SHOULDERS',
        name: 'Single Arm Dumbbell Lateral Raise',
        image: 'Single-Arm-Dumbbell-Lateral-Raise.gif',
        sets: '3 sets · 12 reps each side',
        points: [
          'Seedhe khade ho jao aur ek haath mein dumbbell pakdo. Balance ke liye doosre haath se kisi stable cheez ka support le sakte ho.',
          'Elbow ko halka bend rakho aur dumbbell ko body ke side mein rakho.',
          'Haath ko side se thoda aage ki direction mein uthao, jab tak haath kandhe ki height tak na pahunch jaaye.',
          'Dumbbell upar uthate waqt saans bahar chhodo aur dheere neeche laate waqt saans andar lo.',
          'Kandhe ko kaan ki taraf mat uthao aur body ko hilakar weight mat uthao. Ek haath ke reps poore karne ke baad doosre haath se karo.'
        ]
      },
      {
        tag: 'TRICEPS',
        name: 'Barbell Skull Crushers',
        image: 'EZ-Bar-Skull-Crushers.gif',
        sets: '3 sets · 10–12 reps',
        points: [
          'Flat bench par leto aur EZ bar ya barbell ko dono haathon se achhe se pakdo. Pair zameen par rakho.',
          'Barbell ko chest ke upar uthao aur elbows ko kandhon ki chaudai ke aas-paas rakho.',
          'Upper arms ko stable rakhte hue sirf elbows bend karo aur barbell ko dheere forehead ke paas ya sir ke thoda peeche lao.',
          'Elbows ko seedha karke barbell wapas upar uthao. Upar uthate waqt saans bahar chhodo aur neeche laate waqt saans andar lo.',
          'Elbows ko zyada bahar mat failao aur barbell ko sir se touch mat karo. Halka weight use karo aur zarurat padne par spotter ki help lo.'
        ]
      },
      {
        tag: 'TRICEPS',
        name: 'Dumbbell Triceps Kickback',
        image: 'Dumbbell-Triceps-Kickback.gif',
        sets: '3 sets · 12 reps each arm',
        points: [
          'Ek haath aur usi side ka knee bench par rakho. Doosra pair zameen par rakho aur doosre haath mein dumbbell pakdo.',
          'Back seedhi rakho aur dumbbell wale haath ke elbow ko body ke paas peeche uthao. Upper arm back ke parallel ho aur elbow 90 degree bend ho.',
          'Upper arm ko wahi rakhkar sirf elbow seedha karo, jisse dumbbell peeche ki taraf jaaye.',
          'Haath seedha karte waqt saans bahar chhodo aur wapas elbow bend karte waqt saans andar lo.',
          'Elbow ko upar-neeche mat hilao aur dumbbell ko swing mat karo. Haath seedha hone par triceps ko squeeze karo, phir doosre haath se karo.'
        ]
      }
    ]
  },

  {
    day: 'SATURDAY',
    focus: 'PULL DAY',
    exercises: [
      {
        tag: 'BACK',
        name: 'Single Arm Dumbbell Row',
        image: 'Dumbbell-One-Arm-Row.gif',
        sets: '3 sets · 10 reps each side',
        points: [
          'Ek haath aur usi side ka knee bench par rakho. Doosra pair zameen par rakho aur back seedhi rakho.',
          'Doosre haath mein dumbbell pakdo aur haath ko naturally neeche latakne do.',
          'Elbow ko peeche le jaate hue dumbbell ko hip ki taraf kheecho aur back muscles ko squeeze karo.',
          'Dumbbell kheechte waqt saans bahar chhodo aur dheere neeche laate waqt saans andar lo.',
          'Body ko ghumakar ya jhatka dekar dumbbell mat uthao. Ek side ke reps poore hone ke baad doosri side se karo.'
        ]
      },
      {
        tag: 'BACK',
        name: 'Chest Supported Dumbbell Row',
        image: 'Chest-Supported-Dumbbell-Row.gif',
        sets: '3 sets · 10–12 reps',
        points: [
          'Bench ko 30–45 degree par set karo aur chest ko bench par tikakar leto. Dono pair zameen par rakho.',
          'Dono haathon mein dumbbells pakdo aur haathon ko naturally neeche latakne do. Palms ek doosre ki taraf rakho.',
          'Elbows ko peeche le jaate hue dumbbells ko ribs ki taraf kheecho aur back muscles ko squeeze karo.',
          'Dumbbells kheechte waqt saans bahar chhodo aur dheere neeche laate waqt saans andar lo.',
          'Chest ko bench se mat uthao aur kandhon ko kaanon ki taraf mat kheecho. Dumbbells ko jhatke se uthane ki jagah control se uthao.'
        ]
      },
      {
        tag: 'BICEPS',
        name: 'Dumbbell Preacher Curl',
        image: 'Dumbbell-Preacher-Curl.gif',
        sets: '3 sets · 10–12 reps',
        points: [
          'Preacher bench ki seat apni height ke hisaab se adjust karo aur upper arm ko pad par achhe se tikao.',
          'Ek haath mein dumbbell pakdo, palm upar ki taraf rakho aur kalai seedhi rakho.',
          'Sirf elbow ko bend karke dumbbell ko kandhe ki taraf uthao aur biceps ko squeeze karo.',
          'Dumbbell upar uthate waqt saans bahar chhodo aur dheere neeche laate waqt saans andar lo.',
          'Upper arm ko pad se mat uthao aur neeche jaate waqt elbow ko zabardasti lock mat karo. Halka weight use karo aur dono haathon se bari-bari karo.'
        ]
      },
      {
        tag: 'BICEPS',
        name: 'Barbell Biceps Curl',
        image: 'Barbell-Biceps-Curl.gif',
        sets: '3 sets · 10–12 reps',
        points: [
          'Seedhe khade ho jao aur barbell ko kandhon ki chaudai par pakdo. Dono palms upar ki taraf hon.',
          'Elbows ko body ke paas rakho, kalai seedhi rakho aur pet ke muscles tight rakho.',
          'Sirf elbows ko bend karke barbell ko chest ki taraf uthao aur biceps ko squeeze karo.',
          'Barbell upar uthate waqt saans bahar chhodo aur dheere neeche laate waqt saans andar lo.',
          'Elbows ko aage mat lao aur kamar ko peeche jhukakar weight mat uthao. Agar body hilani pad rahi hai toh weight kam karo.'
        ]
      },
      {
        tag: 'REAR DELTS',
        name: 'Dumbbell Rear Fly',
        image: 'Dumbbell Rear Fly.gif',
        sets: '3 sets · 12–15 reps',
        points: [
          'Dono haathon mein dumbbells pakdo, knees halka bend karo aur hips peeche le jaakar upper body ko aage jhukao.',
          'Back seedhi rakho aur dono haathon ko neeche latakne do. Palms ek doosre ki taraf aur elbows halka bend rakho.',
          'Dono haathon ko sides mein uthao, jaise koi bird apne pankh kholta hai. Haathon ko upper body ki line tak lao.',
          'Dumbbells upar uthate waqt saans bahar chhodo aur dheere neeche laate waqt saans andar lo.',
          'Body ko upar-neeche mat hilao aur kandhon ko kaanon ki taraf mat uthao. Halka weight lo aur kandhon ke peeche wale muscles ko feel karo.'
        ]
      },
      {
        tag: 'TRAPS',
        name: 'Dumbbell Shrugs',
        image: 'Barbell-Shrugs.gif',
        sets: '3 sets · 12–15 reps',
        points: [
          'Seedhe khade ho jao aur dono haathon mein dumbbells pakdo. Haath body ke sides mein seedhe rakho.',
          'Elbows ko bend kiye bina dono kandhon ko seedha kaanon ki taraf uthao.',
          'Upar 1–2 seconds rukkar gardan aur kandhon ke beech wale muscles ko squeeze karo.',
          'Kandhe upar uthate waqt saans bahar chhodo aur dheere neeche laate waqt saans andar lo.',
          'Kandhon ko gol-gol mat ghumao, gardan seedhi rakho aur body se jhatka mat lagao. Weight ko poore control ke saath uthao.'
        ]
      }
    ]
  }
];

  const selectedDay = days.find(({ day }) => day === activeDay)

  return (
    <section className="workout-screen">
      <header>
        <span className="workout-eyebrow">YOUR WEEKLY ROUTINE</span>
        <h1>Push Pull Legs</h1>
      </header>
      <div className="workout-day-tabs" role="tablist" aria-label="Choose workout day">
        {days.map(({ day, focus }) => <button key={day} type="button" role="tab" aria-selected={activeDay === day} className={activeDay === day ? 'is-active' : ''} onClick={() => setActiveDay(day)}><span>{day.slice(0, 3)}</span><small>{focus.split(' ')[0]}</small></button>)}
      </div>
      <div className="workout-days">
        {selectedDay.exercises.map((exercise, index) => {
          const imagePath = `./public/workout/${exercise.image}`
          const image = workoutImages[imagePath]
          const exerciseKey = `${selectedDay.day}-${exercise.name}`
          const savedProgress = maxWeights[exerciseKey]
          const savedWeight = typeof savedProgress === 'object' && savedProgress !== null ? savedProgress.weight : savedProgress
          const currentWeight = savedWeight !== undefined && savedWeight !== '' ? savedWeight : exercise.maxWeight ?? '15'
          const improvement = savedProgress !== undefined
            ? Number(savedProgress?.lastIncrease) > 0 ? Number(savedProgress.lastIncrease) : null
            : exercise.previousMaxWeight && Number(currentWeight) > Number(exercise.previousMaxWeight)
              ? Number((Number(currentWeight) - Number(exercise.previousMaxWeight)).toFixed(1))
              : null
          return <article className="exercise-card" key={exercise.name}>
            <div className={`exercise-image ${image ? '' : 'exercise-image--placeholder'}`}>
              {image ? <img src={image} alt={exercise.name} /> : <><span className="exercise-image-mark" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><span className="exercise-image-label">ADD EXERCISE IMAGE</span></>}
              <span className="exercise-day">{exercise.tag}</span>
            </div>
            <div className="exercise-details">
              <h3 className="exercise-title">{exercise.name}</h3>
              {editingWeight === exerciseKey ? (
                <form className="exercise-weight-tab exercise-weight-tab--editing" onSubmit={(event) => {
                  event.preventDefault()
                  const nextWeight = draftWeight.trim()
                  const previousWeight = Number(currentWeight)
                  const updatedWeight = Number(nextWeight)
                  setMaxWeights((current) => ({
                    ...current,
                    [exerciseKey]: {
                      weight: nextWeight,
                      lastIncrease: Number.isFinite(updatedWeight) && updatedWeight > previousWeight
                        ? Number((updatedWeight - previousWeight).toFixed(1))
                        : 0,
                    },
                  }))
                  setEditingWeight('')
                }}>
                  <span className="exercise-weight-tab-label">LAST MAX</span>
                  <input type="number" min="0" step="0.5" inputMode="decimal" autoFocus value={draftWeight} onChange={(event) => setDraftWeight(event.target.value)} aria-label={`Maximum weight for ${exercise.name}`} />
                  <b>kg</b>
                  <button type="submit" aria-label="Save maximum weight">SAVE</button>
                </form>
              ) : (
                <div className="exercise-max-row">
                  <button type="button" className="exercise-weight-tab" aria-label={`Edit last maximum weight, ${currentWeight || 'not set'} kilograms, for ${exercise.name}`} onClick={() => { setDraftWeight(currentWeight); setEditingWeight(exerciseKey) }}>
                    <span className="exercise-weight-tab-label">LAST MAX</span>
                    <strong>{currentWeight ? `${currentWeight} kg` : '— kg'}</strong>
                    <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m13.8 3.2 3 3L7 16l-3.8.8L4 13zM12.4 4.6l3 3" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </button>
                  {improvement !== null && <span className="exercise-increase-tab"><small>LAST INCREASED</small><strong>↑ {improvement} kg</strong></span>}
                </div>
              )}
              <h4>Tips to do</h4>
              <ul>{exercise.points.map((point) => <li key={point}>{point}</li>)}</ul>
            </div>
          </article>
        })}
      </div>
    </section>
  )
}

export default App
