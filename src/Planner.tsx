import { useState, useEffect, useCallback } from 'react'
import { studyPlan, blockMinutes, type StudyPlanItem, type Difficulty, type PriorityLabel } from './studyPlan'
import type { View } from './App'
import './planner.css'

const Arrow = () => <span aria-hidden="true">↗</span>

function Button({ children, onClick, variant = 'dark', className = '' }: { children: React.ReactNode; onClick?: () => void; variant?: 'dark' | 'light' | 'ghost'; className?: string }) {
  return <button className={`button button-${variant} ${className}`} onClick={onClick}>{children}</button>
}

/* ---------- helpers ---------- */

function getChecklistItems(item: StudyPlanItem): string[] {
  return item.sessionBreakdown.map((b) => b.label)
}

function isDayCompleted(progress: Record<string, boolean>, checklistItems: string[]): boolean {
  return checklistItems.length > 0 && checklistItems.every((item) => progress[item])
}

const PROGRESS_KEY = 'studyflow-planner-progress'
const REFLECTION_KEY = 'studyflow-planner-reflections'

function loadProgress(): Record<number, Record<string, boolean>> {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

function loadReflections(): Record<number, string[]> {
  try {
    const raw = localStorage.getItem(REFLECTION_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

/* ---------- small visual components ---------- */

function PriorityChip({ label }: { label: PriorityLabel }) {
  const accent = label === 'HIGH PRIORITY' || label === 'EXAM SOON'
  return (
    <span className={`planner-chip ${accent ? 'planner-chip-accent' : ''}`}>
      <span className="planner-chip-dot" />
      {label}
    </span>
  )
}

function DifficultyIndicator({ level }: { level: Difficulty }) {
  const bars = level === 'EASY' ? 1 : level === 'MEDIUM' ? 2 : 3
  return (
    <span className="planner-difficulty">
      <span className="planner-difficulty-bars">
        {[1, 2, 3].map((n) => (
          <span key={n} className={n <= bars ? 'filled' : ''} />
        ))}
      </span>
      {level}
    </span>
  )
}

/* ---------- Today's Mission card ---------- */

function TodaysMission({ item, completed, onNavigate }: { item: StudyPlanItem; completed: boolean; onNavigate: (view: View) => void }) {
  return (
    <section className="planner-mission">
      <div className="planner-mission-top">
        <p className="eyebrow">TODAY'S MISSION</p>
        <div className="planner-mission-chips">
          <PriorityChip label={item.priority} />
          <DifficultyIndicator level={item.difficulty} />
        </div>
      </div>
      <h2 className="planner-mission-title">
        {item.subject} <span className="planner-mission-sep">·</span> <i>{item.topic}</i>
      </h2>
      <div className="planner-mission-meta">
        <span>{item.duration} MIN</span>
        <span className="planner-mission-dot">·</span>
        <span>{item.difficulty}</span>
        <span className="planner-mission-dot">·</span>
        <span>{item.priority}</span>
      </div>
      <div className="planner-mission-goal">
        <p className="eyebrow">GOAL</p>
        <p>{item.learningGoal}</p>
      </div>
      <div className="planner-mission-why">
        <p className="eyebrow">WHY THIS TODAY?</p>
        <p>{item.whyToday}</p>
      </div>
      <div className="planner-mission-exam">
        <span className="planner-mission-exam-label">EXAM RELEVANCE</span>
        <span>{item.examRelevance}</span>
      </div>
      <Button className="planner-mission-cta" onClick={() => onNavigate('focus')}>
        {completed ? 'Review Session' : 'Start Focus Session'} <Arrow />
      </Button>
    </section>
  )
}

/* ---------- expanded study mission content ---------- */

function StudyMissionContent({
  item,
  progress,
  onToggleTask,
  revealedAnswers,
  onRevealAnswer,
  reflections,
  onReflectionChange,
  completed,
}: {
  item: StudyPlanItem
  progress: Record<string, boolean>
  onToggleTask: (task: string) => void
  revealedAnswers: Set<string>
  onRevealAnswer: (id: string) => void
  reflections: string[]
  onReflectionChange: (index: number, text: string) => void
  completed: boolean
}) {
  const checklistItems = getChecklistItems(item)
  const completedCount = checklistItems.filter((c) => progress[c]).length
  const progressPercent = Math.round((completedCount / checklistItems.length) * 100)

  return (
    <div className="planner-mission-content">
      {/* A. Learning Objective */}
      <div className="planner-section">
        <p className="eyebrow planner-section-label">LEARNING OBJECTIVE</p>
        <p className="planner-section-text">{item.learningObjective}</p>
      </div>

      {/* B. Topics to Cover */}
      <div className="planner-section">
        <p className="eyebrow planner-section-label">TOPICS TO COVER</p>
        <ul className="planner-subtopics">
          {item.subtopics.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
      </div>

      {/* C. Session Breakdown */}
      <div className="planner-section">
        <p className="eyebrow planner-section-label">SESSION BREAKDOWN · {item.duration} MIN</p>
        <div className="planner-breakdown">
          {item.sessionBreakdown.map((block, i) => (
            <div className="planner-breakdown-item" key={i}>
              <span className="planner-breakdown-time">{blockMinutes(block, item.duration)} min</span>
              <span className="planner-breakdown-sep">—</span>
              <span className="planner-breakdown-label">{block.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* D. Active Learning Tasks */}
      <div className="planner-section">
        <p className="eyebrow planner-section-label">ACTIVE LEARNING TASKS</p>
        <ul className="planner-tasks">
          {item.activeLearningTasks.map((task, i) => (
            <li key={i}>{task}</li>
          ))}
        </ul>
      </div>

      {/* E. Finish Line */}
      <div className="planner-section">
        <p className="eyebrow planner-section-label">FINISH LINE</p>
        <p className="planner-finish-intro">By the end of this session you should be able to:</p>
        <ul className="planner-finish-line">
          {item.finishLine.map((f, i) => (
            <li key={i}>
              <span className="planner-finish-check">✓</span>
              {f}
            </li>
          ))}
        </ul>
      </div>

      {/* F. Quick Quiz */}
      <div className="planner-section">
        <p className="eyebrow planner-section-label">QUICK QUIZ</p>
        <div className="planner-quiz">
          {item.quiz.map((q, i) => {
            const id = `${item.day}-${i}`
            const revealed = revealedAnswers.has(id)
            return (
              <div className="planner-quiz-item" key={i}>
                <p className="planner-quiz-question">{q.question}</p>
                <button
                  className={`planner-quiz-reveal ${revealed ? 'revealed' : ''}`}
                  onClick={() => onRevealAnswer(id)}
                >
                  {revealed ? (
                    <span>{q.answer}</span>
                  ) : (
                    <span className="planner-quiz-hint">Reveal answer ↓</span>
                  )}
                </button>
              </div>
            )
          })}
        </div>
      </div>

      {/* G. Reflection */}
      <div className="planner-section">
        <p className="eyebrow planner-section-label">REFLECTION</p>
        <div className="planner-reflection">
          {item.reflection.map((prompt, i) => (
            <div className="planner-reflection-item" key={i}>
              <label>{prompt}</label>
              <textarea
                value={reflections[i] || ''}
                onChange={(e) => onReflectionChange(i, e.target.value)}
                placeholder="Write your thoughts…"
                rows={2}
              />
            </div>
          ))}
        </div>
      </div>

      {/* H. Progress Checklist */}
      <div className="planner-section planner-checklist-section">
        <div className="planner-checklist-header">
          <p className="eyebrow planner-section-label">PROGRESS CHECKLIST</p>
          <span className="planner-progress-text">
            {completedCount} / {checklistItems.length} completed · {progressPercent}%
          </span>
        </div>
        <div className="planner-progress-bar">
          <span style={{ width: `${progressPercent}%` }} />
        </div>
        <div className="planner-checklist">
          {checklistItems.map((checkItem, i) => (
            <button
              key={i}
              className={`planner-check-item ${progress[checkItem] ? 'checked' : ''}`}
              onClick={() => onToggleTask(checkItem)}
            >
              <span className="planner-check-box">{progress[checkItem] ? '✓' : ''}</span>
              <span>{checkItem}</span>
            </button>
          ))}
        </div>
        {completed && <div className="planner-completed-badge">✓ Session completed</div>}
      </div>
    </div>
  )
}

/* ---------- Why This Plan section ---------- */

function WhyThisPlan() {
  return (
    <section className="planner-why">
      <p className="eyebrow">WHY THIS PLAN?</p>
      <p className="planner-why-text">Your study plan prioritizes:</p>
      <ul className="planner-why-list">
        <li>Upcoming exams and deadlines</li>
        <li>Topics that require more practice</li>
        <li>Your current progress</li>
        <li>Review sessions for previously studied material</li>
        <li>Realistic daily study time</li>
      </ul>
      <p className="planner-why-flow">
        Each day follows a deliberate flow: <strong>Learn → Practice → Review → Apply → Test</strong>.
        You build a concept, practice it, revisit it, apply it, and finally test yourself before the exam.
      </p>
    </section>
  )
}

/* ---------- main Planner component ---------- */

export function Planner({ onNavigate }: { onNavigate: (view: View) => void }) {
  const [expandedDays, setExpandedDays] = useState<Set<number>>(() => new Set([0]))
  const [progress, setProgress] = useState<Record<number, Record<string, boolean>>>(loadProgress)
  const [revealedAnswers, setRevealedAnswers] = useState<Set<string>>(new Set())
  const [reflections, setReflections] = useState<Record<number, string[]>>(loadReflections)

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress))
    } catch {
      /* ignore */
    }
  }, [progress])

  useEffect(() => {
    try {
      localStorage.setItem(REFLECTION_KEY, JSON.stringify(reflections))
    } catch {
      /* ignore */
    }
  }, [reflections])

  const toggleExpand = useCallback((index: number) => {
    setExpandedDays((prev) => {
      const next = new Set(prev)
      if (next.has(index)) {
        next.delete(index)
      } else {
        if (next.size >= 2) {
          const first = next.values().next().value
          if (first !== undefined) next.delete(first)
        }
        next.add(index)
      }
      return next
    })
  }, [])

  const toggleTask = useCallback((dayIndex: number, task: string) => {
    setProgress((prev) => {
      const dayProgress = { ...(prev[dayIndex] || {}) }
      dayProgress[task] = !dayProgress[task]
      return { ...prev, [dayIndex]: dayProgress }
    })
  }, [])

  const toggleRevealAnswer = useCallback((id: string) => {
    setRevealedAnswers((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  const updateReflection = useCallback((dayIndex: number, promptIndex: number, text: string) => {
    setReflections((prev) => {
      const dayReflections = [...(prev[dayIndex] || [])]
      dayReflections[promptIndex] = text
      return { ...prev, [dayIndex]: dayReflections }
    })
  }, [])

  // Find the next uncompleted day (for "next up" indicator)
  const nextUpIndex = studyPlan.findIndex((item, i) => {
    const checklist = getChecklistItems(item)
    const dayProgress = progress[i] || {}
    return !isDayCompleted(dayProgress, checklist)
  })

  const todayCompleted = isDayCompleted(progress[0] || {}, getChecklistItems(studyPlan[0]))

  return (
    <div className="page-content">
      <div className="page-heading">
        <div>
          <p className="eyebrow">A LITTLE STRUCTURE</p>
          <h1>
            Your next<br /><i>8 days.</i>
          </h1>
        </div>
        <Button onClick={() => onNavigate('focus')}>
          Start next session <Arrow />
        </Button>
      </div>

      <TodaysMission item={studyPlan[0]} completed={todayCompleted} onNavigate={onNavigate} />

      <div className="timeline planner-timeline">
        {studyPlan.map((item, i) => {
          const expanded = expandedDays.has(i)
          const isToday = i === 0
          const isNextUp = i === nextUpIndex && !isToday
          const checklist = getChecklistItems(item)
          const dayCompleted = isDayCompleted(progress[i] || {}, checklist)

          return (
            <div
              className={`timeline-item planner-timeline-item ${isToday ? 'current' : ''} ${dayCompleted ? 'planner-day-completed' : ''} ${isNextUp ? 'planner-day-next' : ''}`}
              key={i}
            >
              <div className="planner-timeline-row" onClick={() => toggleExpand(i)} role="button" tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleExpand(i) } }}
              >
                <div className="timeline-marker">{i + 1}</div>
                <div className="timeline-date">
                  <span>{item.dayLabel}</span>
                  <small>{isToday ? 'TODAY' : isNextUp ? 'NEXT UP' : `${item.dateLabel} · ${item.date}`}</small>
                </div>
                <div className="timeline-detail planner-timeline-detail">
                  <p>{item.subject}</p>
                  <h3>{item.topic}</h3>
                  <div className="planner-timeline-chips">
                    <span className="planner-flow-badge">{item.flowStage}</span>
                    <PriorityChip label={item.priority} />
                    <DifficultyIndicator level={item.difficulty} />
                    {dayCompleted && <span className="planner-done-mark">✓ DONE</span>}
                  </div>
                </div>
                <span className="timeline-duration">{item.duration} min</span>
                <button
                  className={`planner-expand-btn ${expanded ? 'expanded' : ''}`}
                  aria-label={expanded ? 'Collapse session' : 'Expand session'}
                  tabIndex={-1}
                >
                  {expanded ? '−' : '+'}
                </button>
              </div>

              <div className={`planner-expand ${expanded ? 'expanded' : ''}`}>
                <div className="planner-expand-inner">
                  <div className="planner-mission-flow">
                    <span className="planner-flow-stage">{item.flowStage}</span>
                    <span className="planner-flow-desc">{item.flowStageDescription}</span>
                  </div>
                  <StudyMissionContent
                    item={item}
                    progress={progress[i] || {}}
                    onToggleTask={(task) => toggleTask(i, task)}
                    revealedAnswers={revealedAnswers}
                    onRevealAnswer={toggleRevealAnswer}
                    reflections={reflections[i] || []}
                    onReflectionChange={(promptIndex, text) => updateReflection(i, promptIndex, text)}
                    completed={dayCompleted}
                  />
                  <div className="planner-session-cta">
                    <Button variant={dayCompleted ? 'ghost' : 'dark'} onClick={() => onNavigate('focus')}>
                      {dayCompleted ? 'Review Session' : 'Start Focus Session'} <Arrow />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <WhyThisPlan />
    </div>
  )
}
