import { useState, useEffect } from 'react'

/* ───────── Data (array for .map()) ───────── */
interface TopicCard {
  id: number
  title: string
  body: string
  image: string
  status: 'Active' | 'Pending' | 'Complete'
}

const topicsData: TopicCard[] = [
  {
    id: 1,
    title: 'LARP',
    body: '',
    image: 'https://upload.wikimedia.org/wikipedia/en/a/a6/Pok%C3%A9mon_Pikachu_art.png',
    status: 'Active',
  },
  {
    id: 2,
    title: '',
    body: '>',
    image: 'https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?w=400&h=300&fit=crop',
    status: 'Pending',
  },
  {
    id: 3,
    title: 'mogger',
    body: 'just perfect',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&auto=format',
    status: 'Complete',
  },
]

/* ───────── Status badge colour map ───────── */
const statusColor: Record<string, string> = {
  Active: 'bg-primary-container/10 text-primary-container',
  Pending: 'bg-secondary-container/10 text-secondary-container',
  Complete: 'bg-primary/10 text-primary',
}

/* ═══════════════════════════════════════════ */
/*  Navbar Component                          */
/* ═══════════════════════════════════════════ */
function Navbar() {
  return (
    <nav className="w-full bg-white border-b border-outline-variant/40">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        {/* Tailwind Flexbox for navigation layout */}
        <div className="flex items-center justify-between h-14">
          {/* Name / Brand */}
          <span className="text-sm font-semibold tracking-wide text-on-surface">
            arfa
          </span>

          {/* 3 Menu Items (centered area) */}
          <div className="flex items-center gap-8">
            <a
              href="#"
              className="text-sm font-medium text-on-surface-variant hover:text-primary transition-colors"
            >
              home
            </a>
            <a
              href="#topics"
              className="text-sm font-medium text-on-surface-variant hover:text-primary transition-colors"
            >
              topics
            </a>
            <a
              href="#counter"
              className="text-sm font-medium text-on-surface-variant hover:text-primary transition-colors"
            >
              counter
            </a>
          </div>

          {/* CTA button */}
          <button className="px-4 py-1.5 bg-primary-container text-white text-xs font-semibold rounded tracking-wide hover:bg-primary transition-colors">
            RZZ
          </button>
        </div>
      </div>
    </nav>
  )
}

/* ═══════════════════════════════════════════ */
/*  Hero Section                              */
/* ═══════════════════════════════════════════ */
function HeroSection() {
  return (
    <section className="bg-white rounded-card border border-outline-variant/30 shadow-card p-10 text-center">
      <h1 className="text-2xl font-bold text-on-surface tracking-tight">
        modul 10
      </h1>
      <div className="flex items-center justify-center gap-3 mt-6">
        <button className="px-5 py-2 bg-primary-container text-white text-sm font-semibold rounded hover:bg-primary transition-colors">
          start
        </button>
        <button className="px-5 py-2 bg-white text-on-surface text-sm font-medium rounded border border-outline-variant hover:border-primary hover:text-primary transition-colors">
          click aja
        </button>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════ */
/*  Single Card Component                     */
/* ═══════════════════════════════════════════ */
function Card({ item }: { item: TopicCard }) {
  return (
    <div className="bg-white rounded-card border border-outline-variant/30 shadow-card overflow-hidden hover:shadow-card-hover transition-shadow duration-300 flex flex-col">
      {/* Image */}
      <div className="h-44 overflow-hidden">
        <img
          src={item.image}
          alt={item.title || 'topic'}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Content */}
      <div className="p-5 flex-grow flex flex-col">
        <div className="flex items-start justify-between gap-2">
          <div>
            {item.title && (
              <h3 className="text-base font-semibold text-on-surface">
                {item.title}
              </h3>
            )}
            {item.body && (
              <p className="text-sm text-on-surface-variant mt-1">
                {item.body}
              </p>
            )}
          </div>
          <span
            className={`text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap ${statusColor[item.status]}`}
          >
            {item.status}
          </span>
        </div>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════ */
/*  Topics Section (Grid + map)               */
/* ═══════════════════════════════════════════ */
function TopicsSection() {
  return (
    <section id="topics">
      <h2 className="flex items-center gap-2 text-lg font-semibold text-primary mb-5">
        <span>📚</span> Topics
      </h2>

      {/* Responsive Grid using Tailwind */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* JavaScript .map() to render data array */}
        {topicsData.map((item) => (
          <Card key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════ */
/*  Counter Demo (useState + useEffect)       */
/* ═══════════════════════════════════════════ */
function CounterDemo() {
  // useState to manage the counter value
  const [count, setCount] = useState<number>(0)

  // useEffect to show alert when divisible by 10
  useEffect(() => {
    if (count !== 0 && count % 10 === 0) {
      alert(`🎉 The counter reached ${count}! (divisible by 10)`)
    }
  }, [count])

  return (
    <section
      id="counter"
      className="bg-white rounded-card border border-outline-variant/30 shadow-card p-10 text-center"
    >
      <h2 className="text-xl font-bold text-on-surface mb-8">Counter demo</h2>

      {/* Counter display */}
      <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary-container text-white text-3xl font-bold">
        {count}
      </div>

      {/* Buttons: -, Reset, + */}
      <div className="flex items-center justify-center gap-3 mt-8">
        <button
          onClick={() => setCount((prev) => prev - 1)}
          className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary-container text-white text-xl font-bold hover:bg-primary transition-colors"
        >
          −
        </button>
        <button
          onClick={() => setCount(0)}
          className="px-5 py-2 bg-white text-on-surface text-sm font-medium rounded-lg border border-outline-variant hover:border-primary hover:text-primary transition-colors"
        >
          Reset
        </button>
        <button
          onClick={() => setCount((prev) => prev + 1)}
          className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary-container text-white text-xl font-bold hover:bg-primary transition-colors"
        >
          +
        </button>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════ */
/*  Footer                                    */
/* ═══════════════════════════════════════════ */
function Footer() {
  return (
    <footer className="border-t border-outline-variant/30 mt-4">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-on-surface-variant">
          <span className="font-semibold text-on-surface">arfaa</span>
          <span>arfa</span>
          <div className="flex items-center gap-4">
            <a href="#" className="text-primary hover:underline">
              Privacy Policy
            </a>
            <a href="#" className="text-primary hover:underline">
              Technical Documentation
            </a>
            <a href="#" className="text-primary hover:underline">
              Modul Compliance
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ═══════════════════════════════════════════ */
/*  App (root)                                */
/* ═══════════════════════════════════════════ */
function App() {
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      {/* Navbar */}
      <Navbar />

      {/* Main content */}
      <main className="flex-grow w-full max-w-[1280px] mx-auto px-6 lg:px-10 py-8 flex flex-col gap-10">
        <HeroSection />
        <TopicsSection />
        <CounterDemo />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}

export default App
