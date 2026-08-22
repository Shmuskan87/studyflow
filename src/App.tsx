import { useEffect, useMemo, useState } from 'react'
import { exitFocusSession, finishFocusSession, hasSupabase, loadFocusState, startFocusSession, supabase, type FocusState } from './lib/supabase'
import { plan, subjects, tasks, type Subject } from './data'

type View = 'landing' | 'demo' | 'auth' | 'onboarding' | 'app' | 'subjects' | 'planner' | 'focus' | 'progress' | 'ai' | 'settings'

const Arrow = () => <span aria-hidden="true">↗</span>
const Logo = () => <div className="logo"><span className="logo-mark">✦</span> STUDYFLOW</div>

function Button({ children, onClick, variant = 'dark', className = '' }: { children: React.ReactNode; onClick?: () => void; variant?: 'dark' | 'light' | 'ghost'; className?: string }) {
  return <button className={`button button-${variant} ${className}`} onClick={onClick}>{children}</button>
}

function Navigation({ onNavigate, app = false, onSignOut }: { onNavigate: (view: View) => void; app?: boolean; onSignOut?: () => void }) {
  const [open, setOpen] = useState(false)
  const go = (view: View) => { setOpen(false); onNavigate(view) }
  return <header className={`nav ${app ? 'nav-app' : ''}`}>
    <button className="logo-button" onClick={() => onNavigate(app ? 'app' : 'landing')}><Logo /></button>
    {!app && <nav className="nav-links"><a href="#about">About</a><a href="#features">Features</a><a href="#ai">AI</a><a href="#pricing">Pricing</a></nav>}
    {app ? <div className="nav-user"><span className="status-dot" /> <span className="nav-name">Muskan</span><button className={`avatar ${open ? 'is-open' : ''}`} aria-label="Open profile menu" aria-expanded={open} onClick={() => setOpen(!open)}>M<span className="avatar-chevron">⌄</span></button>{open && <div className="profile-dropdown"><div className="profile-summary"><div className="profile-avatar">M</div><div><strong>Muskan</strong><span>muskan@example.com</span></div><span className="online-label">ONLINE</span></div><div className="profile-stats"><div><b>7</b><span>DAY STREAK</span></div><div><b>68%</b><span>PROGRESS</span></div><div><b>12.4h</b><span>THIS WEEK</span></div></div><div className="profile-menu-links"><button onClick={() => go('settings')}><span><b>Profile & preferences</b><small>Manage your workspace details</small></span><Arrow /></button><button onClick={() => go('settings')}><span><b>Settings</b><small>Theme and account controls</small></span><Arrow /></button></div><button className="dropdown-signout" onClick={() => { setOpen(false); onSignOut?.() }}>Sign out <Arrow /></button></div>}</div> : <Button variant="light" onClick={() => onNavigate('auth')}>Get started <Arrow /></Button>}
    <button className="menu-button" aria-label="Open navigation" onClick={() => setOpen(!open)}>{open ? '×' : '☰'}</button>
    {open && <div className="mobile-menu"><a href="#about" onClick={() => setOpen(false)}>About</a><a href="#features" onClick={() => setOpen(false)}>Features</a><a href="#ai" onClick={() => setOpen(false)}>AI</a><a href="#pricing" onClick={() => setOpen(false)}>Pricing</a><Button onClick={() => onNavigate('auth')}>Get started <Arrow /></Button></div>}
  </header>
}

function Hero({ onNavigate }: { onNavigate: (view: View) => void }) {
  return <section className="hero">
    <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
    <img className="hero-photo" src="/assets/studyflow-student.jpg" alt="Student carrying books and looking toward an idea" />
    <div className="hero-copy"><p className="eyebrow">AI-POWERED STUDY, MADE HUMAN</p><h1>TURN YOUR<br /><em>STUDY CHAOS</em><br />INTO FLOW</h1><p className="hero-description">A calmer way to plan, focus, and make progress — designed around the way you actually study.</p><div className="hero-actions"><Button onClick={() => onNavigate('auth')}>Start studying <Arrow /></Button><button className="text-button" onClick={() => onNavigate('demo')}>Explore StudyFlow <span>↓</span></button></div></div>
    <div className="next-card"><div className="card-kicker">YOUR NEXT SESSION <span>↗</span></div><strong>Machine Learning</strong><span>Logistic Regression</span><div className="session-meta"><span>45 MIN</span><button onClick={() => onNavigate('focus')}>Start session <Arrow /></button></div></div>
    <div className="hero-note">Know what to study<br />before you sit down.</div>
    <div className="hero-stats"><div><b>01</b><strong>PLAN</strong><span>AI-ready roadmaps built around your deadlines.</span></div><div><b>02</b><strong>FOCUS</strong><span>One clear next move, without the noise.</span></div><div><b>03</b><strong>TRACK</strong><span>Progress you can actually feel.</span></div></div>
  </section>
}

function Landing({ onNavigate }: { onNavigate: (view: View) => void }) {
  return <main className="landing"><Navigation onNavigate={onNavigate} /><Hero onNavigate={onNavigate} />
    <section className="editorial problem" id="about"><p className="eyebrow">THE PROBLEM</p><h2>YOUR NOTES ARE<br /><span>EVERYWHERE.</span></h2><h2 className="right-heading">YOUR PLAN<br /><span>SHOULD NOT BE.</span></h2><p className="section-note">StudyFlow brings the loose pieces together so your attention can stay where it belongs.</p></section>
    <section className="how" id="features"><div className="section-intro"><p className="eyebrow">HOW IT WORKS</p><h2>FROM SCATTERED<br /><i>TO STEADY.</i></h2><img className="section-image books-image" src="/assets/studyflow-books.jpg" alt="Books, pencils, and a graduation cap on a study desk" /></div><div className="steps"><article><b>01</b><h3>CAPTURE</h3><p>Bring your notes, PDFs, assignments and study materials into one calm place.</p></article><article><b>02</b><h3>ORGANIZE</h3><p>See your subjects, deadlines and priorities without building another spreadsheet.</p></article><article><b>03</b><h3>FLOW</h3><p>Get one personalized next step, then let the momentum do its work.</p></article></div></section>
    <section className="ai-section" id="ai"><div><p className="eyebrow">MEET YOUR STUDY PARTNER</p><h2>YOUR AI<br /><span>STUDY</span><br />PARTNER.</h2><p className="ai-copy">Ask better questions. Turn confusion into a place to start.</p><img className="section-image notes-image" src="/assets/studyflow-notes.jpeg" alt="Hands writing notes on a tablet during a study session" /></div><div className="chat-preview"><div className="chat-top"><span>STUDYFLOW AI</span><span className="live-dot">● ONLINE</span></div><div className="chat-message student-message">Explain logistic regression like I'm learning it for the first time.</div><div className="chat-message ai-message"><span className="spark">✦</span><div>Think of logistic regression as a way of answering a yes/no question using data. It finds the line that best separates two outcomes.</div></div><div className="quick-actions"><button>Explain</button><button>Summarize</button><button>Quiz me</button><button>Make flashcards</button></div></div></section>
    <section className="showcase"><div className="showcase-heading"><p className="eyebrow">A CLEARER VIEW</p><h2>YOUR WHOLE<br /><i>STUDY WORLD.</i></h2><Button onClick={() => onNavigate('demo')}>Open demo <Arrow /></Button></div><DashboardPreview onNavigate={onNavigate} /></section>
    <section className="final-cta"><p className="eyebrow">MAKE ROOM FOR MOMENTUM</p><h2>THE NEXT MOVE<br /><i>IS YOURS.</i></h2><Button onClick={() => onNavigate('auth')}>Start studying <Arrow /></Button></section>
     <footer><div className="footer-brand"><Logo /><p>A quieter way to get things done.</p></div><div className="footer-links"><div><b>EXPLORE</b><a href="#about">About</a><a href="#features">How it works</a><a href="#ai">Study AI</a></div><div><b>PRODUCT</b><a href="#features">Plan</a><a href="#ai">Focus</a><a href="#ai">Track</a></div><div><b>CONNECT</b><a href="mailto:hello@studyflow.app">Contact</a><a href="#about">Privacy</a><a href="#features">Demo</a></div></div><div className="footer-meta"><span>PLAN / FOCUS / TRACK</span><small>© 2026 StudyFlow. Built for the in-between moments.</small></div></footer>
  </main>
}

function DashboardPreview({ onNavigate }: { onNavigate: (view: View) => void }) { return <div className="browser-frame"><div className="browser-bar"><span /><span /><span /><small>app.studyflow</small></div><div className="preview-body"><div className="preview-sidebar"><Logo /><span className="active">⌂ Home</span><span>◫ Subjects</span><span>◷ Planner</span><span>◉ Focus</span></div><div className="preview-main"><p className="eyebrow">THURSDAY, AUGUST 22</p><h3>What’s your<br /><i>next move?</i></h3><div className="preview-focus"><div><span>YOUR NEXT SESSION</span><strong>Machine Learning</strong><small>Logistic Regression · 45 min</small></div><button onClick={() => onNavigate('focus')}>Start ↗</button></div><div className="preview-grid"><div><span>PROGRESS</span><b>68%</b></div><div><span>STREAK</span><b>7 <small>DAYS</small></b></div><div><span>TASKS</span><b>3 <small>LEFT</small></b></div></div></div></div></div> }

function Auth({ onNavigate, onAuth }: { onNavigate: (view: View) => void; onAuth: (email: string, password: string) => void }) { const [mode, setMode] = useState<'signin'|'signup'>('signup'); const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [oauthLoading, setOauthLoading] = useState<'google'|'apple'|null>(null); const [authError, setAuthError] = useState(''); const submit = () => { const cleanEmail = email.trim(); if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) { setAuthError('Enter a valid email address to continue.'); return } if (password.length < 8) { setAuthError('Use a password with at least 8 characters to continue.'); return } setAuthError(''); onAuth(cleanEmail, password) }; const oauth = async (provider: 'google'|'apple') => { setAuthError(''); if (!supabase) { setAuthError('Connect Supabase to enable social sign-in.'); return } setOauthLoading(provider); const { error } = await supabase.auth.signInWithOAuth({ provider, options: { redirectTo: window.location.origin } }); if (error) { setOauthLoading(null); setAuthError(error.message) } }; return <div className="auth-page auth-page-redesign"><div className="auth-panel auth-form-panel"><div className="auth-brand-row"><button className="logo-button" onClick={() => onNavigate('landing')}><Logo /></button><span className="auth-kicker">PLAN · FOCUS · TRACK</span></div><button className="back-link" onClick={() => onNavigate('landing')}>← Back to home</button><div className="auth-content"><p className="eyebrow">{mode === 'signup' ? 'WELCOME TO STUDYFLOW' : 'WELCOME BACK'}</p><h2>{mode === 'signup' ? 'Start with one clear next step.' : 'Pick up where you left off.'}</h2><p className="muted">{hasSupabase ? 'Your workspace is ready when you are.' : 'A calmer study space, ready when you are.'}</p><div className="auth-socials"><button disabled={oauthLoading !== null} aria-busy={oauthLoading === 'google'} onClick={() => void oauth('google')}><span className="google-mark" aria-hidden="true">G</span><span>{oauthLoading === 'google' ? 'Opening Google…' : 'Continue with Google'}</span></button><button disabled={oauthLoading !== null} aria-busy={oauthLoading === 'apple'} onClick={() => void oauth('apple')}><span className="apple-mark" aria-hidden="true"></span><span>{oauthLoading === 'apple' ? 'Opening Apple…' : 'Continue with Apple'}</span></button></div>{authError && <p className="auth-error" role="alert">{authError}</p>}<div className="auth-divider"><span>OR</span></div><label>Email<input type="email" value={email} onChange={event => { setEmail(event.target.value); setAuthError('') }} placeholder="you@example.com" autoComplete="email" aria-invalid={Boolean(authError && (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())))} /></label><label>Password<input type="password" value={password} onChange={event => { setPassword(event.target.value); setAuthError('') }} placeholder="At least 8 characters" autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} aria-invalid={Boolean(authError && password.length < 8)} /></label><Button onClick={submit}>{mode === 'signup' ? 'Create my workspace' : 'Sign in'} <Arrow /></Button><button className="switch-auth" onClick={() => { setMode(mode === 'signup' ? 'signin' : 'signup'); setAuthError('') }}>{mode === 'signup' ? 'Already have an account? Sign in' : 'New to StudyFlow? Create an account'}</button></div><div className="auth-footer"><span>Built for the in-between moments.</span><span>© 2026 StudyFlow</span></div></div><div className="auth-art auth-image-panel"><button className="auth-close" aria-label="Back to home" onClick={() => onNavigate('landing')}>×</button><img src="/assets/studyflow-login.jpg" alt="Student studying late at a desk" /><div className="auth-image-shade" /><div className="auth-image-copy"><p className="eyebrow">PROTECT YOUR ATTENTION</p><h1>MAKE YOUR<br /><i>NEXT MOVE</i><br />COUNT.</h1></div><div className="auth-float auth-float-top"><span>FOCUS SESSION</span><b>25:00</b><small>One quiet block at a time</small></div></div></div> }

function Onboarding({ onNavigate, onComplete }: { onNavigate: (view: View) => void; onComplete: () => void }) { const [step, setStep] = useState(0); const [name, setName] = useState('Muskan'); const [selectedSubjects, setSelectedSubjects] = useState(subjects.map(s=>s.name)); const [selectedTime, setSelectedTime] = useState('45 min'); const toggleSubject = (name: string) => setSelectedSubjects(current => current.includes(name) ? current.filter(item=>item!==name) : [...current,name]); const steps = [{ eyebrow:'FIRST, A LITTLE ABOUT YOU', title:'What should we call you?', content:<input autoFocus value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" /> },{ eyebrow:'MAKE IT YOURS', title:'What are you learning?', content:<div className="choice-grid">{subjects.map(s=><button type="button" key={s.name} onClick={() => toggleSubject(s.name)} className={`choice ${selectedSubjects.includes(s.name) ? 'selected' : ''}`} aria-pressed={selectedSubjects.includes(s.name)}>{s.name}<span>{selectedSubjects.includes(s.name) ? '✓' : '+'}</span></button>)}</div>},{ eyebrow:'SET THE RHYTHM', title:'How much time feels realistic?', content:<div className="choice-grid time-grid">{['25 min','45 min','60 min','90 min'].map(x=><button type="button" key={x} onClick={() => setSelectedTime(x)} className={`choice ${selectedTime === x ? 'selected' : ''}`} aria-pressed={selectedTime === x}>{x}<span>{selectedTime === x ? '✓' : '+'}</span></button>)}</div>}]; return <div className="onboarding"><div className="onboard-top"><button className="logo-button" onClick={() => onNavigate('landing')}><Logo /></button><span>STEP {step+1} OF 3</span></div><div className="onboard-content"><p className="eyebrow">{steps[step].eyebrow}</p><h1>{steps[step].title}</h1><div className="onboard-form">{steps[step].content}</div><div className="onboard-actions">{step > 0 && <button className="text-button" onClick={() => setStep(step-1)}>← Back</button>}<Button onClick={() => step === 2 ? onComplete() : setStep(step+1)}>{step === 2 ? 'Build my plan' : 'Continue'} <Arrow /></Button></div></div><div className="onboard-footer"><span>✦</span> Your plan will adapt as you do.</div></div> }

function AppShell({ view, onNavigate, onSignOut }: { view: View; onNavigate: (view: View) => void; onSignOut: () => void }) {
  const [focusStarted, setFocusStarted] = useState(false)
  const [done, setDone] = useState(false)
  const [focusState, setFocusState] = useState<FocusState>({ done: false, durationSeconds: 0, completedAt: null })
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [aiPrompt, setAiPrompt] = useState('')
  const [aiMessages, setAiMessages] = useState<AIMessage[]>([])
  const [dark, setDark] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark])

  useEffect(() => {
    let active = true
    void loadFocusState().then((state) => {
      if (!active) return
      setFocusState(state)
      setDone(state.done)
    })
    return () => { active = false }
  }, [])

  const handleStart = async () => {
    setDone(false)
    setFocusState({ done: false, durationSeconds: 0, completedAt: null })
    setSessionId(await startFocusSession())
    setFocusStarted(true)
  }

  const handleFinish = async (durationSeconds: number) => {
    const completedAt = new Date().toISOString()
    const state = { done: true, durationSeconds, completedAt }
    setFocusState(state)
    setDone(true)
    setFocusStarted(false)
    await finishFocusSession(sessionId, durationSeconds)
  }

  const handleExit = async (durationSeconds: number) => {
    setFocusStarted(false)
    await exitFocusSession(sessionId, durationSeconds)
    setSessionId(null)
  }

  const current = view === 'app' ? 'home' : view
  if (view === 'focus') return <Focus onNavigate={onNavigate} started={focusStarted} setStarted={setFocusStarted} done={done} durationSeconds={focusState.durationSeconds} onStart={handleStart} onFinish={handleFinish} onExit={handleExit} />

  return <div className="app-layout"><Navigation app onNavigate={onNavigate} onSignOut={onSignOut} /><aside className="app-sidebar"><button aria-label="Open Home dashboard" className={current==='home'?'active':''} onClick={()=>onNavigate('app')}>⌂ <span>Home</span></button><button aria-label="Open Subjects" className={current==='subjects'?'active':''} onClick={()=>onNavigate('subjects')}>◫ <span>Subjects</span></button><button aria-label="Open Planner" className={current==='planner'?'active':''} onClick={()=>onNavigate('planner')}>◷ <span>Planner</span></button><button aria-label="Open Progress journal" className={current==='progress'?'active':''} onClick={()=>onNavigate('progress')}>◒ <span>Progress</span></button><button aria-label="Open Study AI" className={current==='ai'?'active':''} onClick={()=>onNavigate('ai')}>✦ <span>Study AI</span></button><button aria-label="Open Settings" className={current==='settings'?'active':''} onClick={()=>onNavigate('settings')}>◌ <span>Settings</span></button><button aria-label="Sign out" className="signout" onClick={onSignOut}>↪ <span>Sign out</span></button></aside><main className="app-main">{view === 'app' && <Dashboard onNavigate={onNavigate} done={done} />}{view === 'subjects' && <Subjects />}{view === 'planner' && <Planner onNavigate={onNavigate} />}{view === 'progress' && <Progress done={done} />}{view === 'ai' && <AI prompt={aiPrompt} setPrompt={setAiPrompt} messages={aiMessages} setMessages={setAiMessages} />}{view === 'settings' && <Settings dark={dark} setDark={setDark} onSignOut={onSignOut} onNavigate={onNavigate} />}</main><div className="mobile-bottom"><button onClick={()=>onNavigate('app')}>⌂<span>Home</span></button><button onClick={()=>onNavigate('subjects')}>◫<span>Subjects</span></button><button onClick={()=>onNavigate('planner')}>◷<span>Planner</span></button><button onClick={()=>onNavigate('focus')}>◉<span>Focus</span></button><button onClick={()=>onNavigate('settings')}>M<span>Profile</span></button></div></div>
}

function Dashboard({ onNavigate, done }: { onNavigate: (view: View) => void; done: boolean }) { return <div className="page-content"><div className="page-heading"><div><p className="eyebrow">THURSDAY, AUGUST 22 · 09:42</p><h1>What’s your<br /><i>next move?</i></h1></div><div className="mini-streak">✦ <strong>7</strong><span>day streak</span></div></div><div className="dashboard-grid"><section className="focus-card"><div><p className="eyebrow">YOUR NEXT SESSION</p><h2>Machine<br /><i>Learning</i></h2><p>Logistic Regression</p><span className="duration">45 MIN · RECOMMENDED</span><small className="focus-context">Build intuition with one focused example, then test yourself.</small></div><button onClick={()=>onNavigate('focus')}>{done?'Review session':'Start session'} <Arrow /></button></section><section className="progress-card"><p className="eyebrow">TODAY’S PROGRESS</p><b>68<span>%</span></b><div className="progress-line"><span style={{width:'68%'}} /></div><p>4 of 6 topics in motion</p><button className="inline-link" onClick={()=>onNavigate('progress')}>Open progress journal <Arrow /></button></section><section className="task-card"><div className="card-head"><p className="eyebrow">UP NEXT</p><button onClick={()=>onNavigate('planner')}>See plan ↗</button></div>{tasks.map((t,i)=><button className="task-row" key={t.title} onClick={()=>onNavigate(i===0?'focus':'planner')}><span className={`task-check ${i===0&&done?'checked':''}`}>{i===0&&done?'✓':''}</span><div><strong>{t.title}</strong><small>{t.subject}</small></div><span>{t.duration}m</span><Arrow /></button>)}</section><button className="exam-card" onClick={()=>onNavigate('planner')}><p className="eyebrow">UPCOMING EXAM · AUG 30</p><h3>Advanced Java</h3><div className="exam-meta"><b>8</b><span>DAYS TO GO<br /><small>Keep a steady review rhythm</small></span></div><span className="exam-arrow">↗</span></button></div></div> }

function Subjects() { return <div className="page-content"><div className="page-heading"><div><p className="eyebrow">YOUR CURRICULUM</p><h1>Make progress<br /><i>visible.</i></h1></div><Button variant="light">+ Add subject</Button></div><div className="subject-list">{subjects.map((s,i)=><article className={`subject-card ${s.accent}`} key={s.name}><div className="subject-number">0{i+1}</div><div className="subject-info"><p className="eyebrow">{s.subtitle}</p><h2>{s.name}</h2><span>{s.topics} topics remaining</span></div><div className="subject-progress"><b>{s.progress}<span>%</span></b><div className="progress-line"><span style={{width:`${s.progress}%`}} /></div><small>OVERALL</small></div><span className="subject-arrow">↗</span></article>)}</div></div> }

function Planner({ onNavigate }: { onNavigate: (view: View) => void }) { return <div className="page-content"><div className="page-heading"><div><p className="eyebrow">A LITTLE STRUCTURE</p><h1>Your next<br /><i>8 days.</i></h1></div><Button onClick={()=>onNavigate('focus')}>Start next session <Arrow /></Button></div><div className="timeline">{plan.map((item,i)=><div className={`timeline-item ${i===0?'current':''}`} key={item.day}><div className="timeline-marker">{i+1}</div><div className="timeline-date"><span>{item.day}</span><small>{i===0?'TODAY':i===1?'FRI 23':'NEXT UP'}</small></div><div className="timeline-detail"><p>{item.subject}</p><h3>{item.title}</h3></div><span className="timeline-duration">{item.duration} min</span><button className="circle-arrow">↗</button></div>)}</div></div> }

function Focus({ onNavigate, started, setStarted, done, durationSeconds, onStart, onFinish, onExit }: { onNavigate: (view: View) => void; started: boolean; setStarted: (x:boolean)=>void; done: boolean; durationSeconds: number; onStart: () => void; onFinish: (durationSeconds: number) => void; onExit: (durationSeconds: number) => void }) {
  const sessionLength = 45 * 60
  const [seconds, setSeconds] = useState(sessionLength)

  useEffect(() => {
    if (!started || done) return
    const id = window.setInterval(() => setSeconds((value) => Math.max(0, value - 1)), 1000)
    return () => window.clearInterval(id)
  }, [started, done])

  const elapsedSeconds = Math.max(durationSeconds, sessionLength - seconds)
  const time = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`
  const completionPercent = Math.min(100, Math.round((elapsedSeconds / sessionLength) * 100))
  const minutes = Math.max(1, Math.round(elapsedSeconds / 60))

  return <div className="focus-page"><button className="logo-button" onClick={() => { onExit(elapsedSeconds); onNavigate('app') }}><Logo /></button><div className="focus-center"><p className="eyebrow">{done ? 'SESSION COMPLETE · SAVED' : 'FOCUS MODE · 01'}</p><h1>{done ? 'That’s a good' : 'Machine Learning'}</h1><h2>{done ? 'place to stop.' : 'Logistic Regression'}</h2>{done ? <div className="focus-result"><div className="result-ring" style={{ '--progress': `${Math.max(15, completionPercent)}%` } as React.CSSProperties}><strong>{minutes}</strong><span>MIN</span></div><div className="result-copy"><strong>Progress logged</strong><span>Your completed session is saved to your StudyFlow journal.</span><small>{completionPercent}% of your planned focus block</small></div></div> : <div className="focus-timer">{time}</div>}{done ? <div className="focus-controls"><Button onClick={() => onNavigate('app')}>Back to dashboard <Arrow /></Button><button onClick={onStart}>Start another</button></div> : <div className="focus-controls">{!started ? <Button onClick={onStart}>Begin session <Arrow /></Button> : <button onClick={() => setStarted(false)}>{'Ⅱ'} Pause</button>}<button onClick={() => onFinish(elapsedSeconds)}>Finish <Arrow /></button><button onClick={() => { onExit(elapsedSeconds); onNavigate('app') }}>Exit</button></div>}</div><div className="focus-footer"><span>✦ Focus on one thing.</span><span>{started ? 'SESSION IN PROGRESS' : done ? 'SAVED TO YOUR JOURNAL' : 'READY WHEN YOU ARE'}</span></div></div>
}

function Progress({ done }: { done: boolean }) { const [clock, setClock] = useState(new Date()); useEffect(() => { const id = window.setInterval(() => setClock(new Date()), 1000); return () => window.clearInterval(id) }, []); const rhythm = [{ day:'M', hours:2.1, note:'Getting started' }, { day:'T', hours:3.2, note:'Deep work' }, { day:'W', hours:2.7, note:'Steady pace' }, { day:'T', hours:4.4, note:'Best day' }, { day:'F', hours:1.6, note:'Light review' }, { day:'S', hours:1.1, note:'Quick recap' }, { day:'S', hours:.7, note:'Rest day' }]; const maxHours = 5; return <div className="page-content"><div className="page-heading progress-heading"><div><p className="eyebrow">YOUR PROGRESS JOURNAL</p><h1>Small steps,<br /><i>adding up.</i></h1></div><div className="progress-hero-photo"><img src="/assets/studyflow-study.jpg" alt="Student studying at a desk" /><span>KEEP SHOWING UP</span></div><div className="date-pill"><span className="clock-icon" aria-hidden="true">◷</span><span>THIS WEEK · 22 AUG</span><b>{clock.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</b></div></div><div className="stats-row"><div><b>{done?'13.1':'12.4'}</b><span>HOURS THIS WEEK</span></div><div><b><span className="fire-icon" aria-hidden="true">🔥</span>7</b><span>DAY STREAK</span></div><div><b className="overall-stat">68<span>%</span></b><span>OVERALL PROGRESS</span></div></div><div className="progress-journal"><section className="chart-card"><div className="card-head"><div><p className="eyebrow">STUDY RHYTHM</p><small className="chart-subtitle">A little time, every day</small></div><span>HOURS / DAY</span></div><div className="chart-scale" aria-hidden="true"><span>5h</span><span>4h</span><span>3h</span><span>2h</span><span>1h</span><span>0h</span></div><div className="bars" role="img" aria-label="Study hours for each day this week">{rhythm.map((item, i)=><div className={`bar-column ${i === 3 ? 'best-day' : ''}`} key={`${item.day}${i}`} tabIndex={0} aria-label={`${item.day}: ${item.hours} hours, ${item.note}`}><span className="bar-value" style={{bottom:`calc(${(item.hours / maxHours) * 100}% + 28px)`}}>{item.hours}h</span><span className="bar-fill" style={{height:`${(item.hours / maxHours) * 100}%`}} /><span className="bar-tooltip"><strong>{item.hours}h</strong><small>{item.hours >= 3 ? 'Above daily goal' : 'Room for a little more'}</small></span><small>{item.day}</small><em>{item.note}</em></div>)}</div><div className="chart-foot"><span><i className="legend-dot" /> Daily study time</span><span>GOAL · 3H / DAY</span></div></section><section className="journal-card"><p className="eyebrow">SUBJECT MOMENTUM</p><small className="chart-subtitle">Where your focus is landing</small>{subjects.map(s=><div className="momentum" key={s.name}><div className="momentum-label"><span>{s.name}</span><b>{s.progress}%</b></div><div className="progress-line"><span style={{width:`${s.progress}%`}} /></div><small>{s.progress >= 70 ? 'On a strong track' : 'Keep the next session small'}</small></div>)}</section></div></div> }

type AIMessage = { role: 'user' | 'model'; content: string }

function renderMarkdown(text: string) {
  return text.split(/(```[\s\S]*?```)/g).map((part, index) => {
    if (part.startsWith('```')) {
      const lines = part.replace(/^```[a-zA-Z0-9_-]*\n?/, '').replace(/```$/, '')
      return <pre className="ai-code" key={index}><code>{lines.trim()}</code></pre>
    }
    return <span key={index}>{part.split('\n').map((line, lineIndex) => <span className="ai-line" key={lineIndex}>{line}{lineIndex < part.split('\n').length - 1 && <br />}</span>)}</span>
  })
}

function AI({ prompt, setPrompt, messages, setMessages }: { prompt:string; setPrompt:(x:string)=>void; messages:AIMessage[]; setMessages:(x:AIMessage[])=>void }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const send = async () => {
    const question = prompt.trim()
    if (!question || loading) return
    if (!supabase) { setError('Connect Supabase to use the secure Gemini assistant.'); return }
    setError('')
    setPrompt('')
    setLoading(true)
    const nextMessages = [...messages, { role: 'user' as const, content: question }]
    setMessages(nextMessages)
    const { data, error: invokeError } = await supabase.functions.invoke('ai-assistant', {
      body: { question, history: messages },
    })
    if (invokeError || !data?.answer) {
      setMessages(messages)
      setError(invokeError?.message || data?.error || 'Gemini could not answer right now. Please try again.')
    } else {
      setMessages([...nextMessages, { role: 'model', content: data.answer }])
    }
    setLoading(false)
  }

  return <div className="page-content ai-page"><div className="page-heading"><div><p className="eyebrow">STUDYFLOW AI</p><h1>Ask better<br /><i>questions.</i></h1></div><span className="config-chip">{hasSupabase?'● GEMINI EDGE FUNCTION':'● SUPABASE REQUIRED'}</span></div><div className="ai-workspace"><div className="ai-empty"><span className="big-spark">✦</span><h2>{messages.length?'Keep going.':'Where should we begin?'}</h2><p>Ask Gemini to explain a concept, quiz you, summarize notes, or build a plan.</p><div className="ai-suggestions"><button onClick={()=>setPrompt('Explain logistic regression')}>Explain a concept</button><button onClick={()=>setPrompt('Quiz me on machine learning')}>Quiz me</button><button onClick={()=>setPrompt('Build my next study plan')}>Build my plan</button></div></div>{messages.map((message,i)=><div className={message.role==='model'?'ai-response':'user-query'} key={`${message.role}-${i}`}><span>{message.role==='model'?'✦':'YOU'}</span>{renderMarkdown(message.content)}</div>)}{loading && <div className="ai-response ai-loading" role="status"><span>✦</span><span className="typing-dots">Gemini is thinking…</span></div>}{error && <div className="ai-error" role="alert"><span>{error}</span><button onClick={() => setError('')}>Dismiss</button></div>}<div className="ai-input"><input aria-label="Ask StudyFlow AI" value={prompt} onChange={e=>setPrompt(e.target.value)} onKeyDown={e=>e.key==='Enter'&&void send()} placeholder="Ask StudyFlow anything..." disabled={loading} /><button aria-label="Send question" onClick={()=>void send()} disabled={loading || !prompt.trim()}><Arrow /></button></div></div></div>
}

function Settings({ dark, setDark, onSignOut, onNavigate }: { dark:boolean; setDark:(x:boolean)=>void; onSignOut:()=>void; onNavigate:(view: View)=>void }) { return <div className="page-content"><div className="page-heading"><div><p className="eyebrow">YOUR WORKSPACE</p><h1>Make it<br /><i>yours.</i></h1></div></div><div className="settings-list"><div><div><p className="eyebrow">APPEARANCE</p><h3>Theme</h3><span>Choose the atmosphere that helps you focus.</span></div><button className="toggle" aria-label="Toggle dark theme" onClick={()=>setDark(!dark)}><span className={dark?'on':''} /></button></div><div className="settings-detail"><div><p className="eyebrow">PROFILE</p><h3>Muskan</h3><span>muskan@example.com · Student workspace</span><small>Machine Learning, Advanced Java, Cloud Computing</small></div><button className="text-button">Edit profile ↗</button></div><div className="settings-detail"><div><p className="eyebrow">STUDY AI</p><h3>Study coach</h3><span>{hasSupabase?'Edge Function connection available':'Local coach active · no private key in the browser'}</span><small>Explain concepts, quiz yourself, summarize notes, or build a plan.</small></div><button className="text-button" onClick={()=>onNavigate('ai')}>Open Study AI ↗</button></div><div><div><p className="eyebrow">ACCOUNT</p><h3>Sign out</h3><span>End this StudyFlow session.</span></div><button className="text-button danger" onClick={onSignOut}>Sign out ↗</button></div></div></div> }

export function App() { const [view,setView]=useState<View>('landing'); const [authed,setAuthed]=useState(false); const navigate=(next:View)=>setView(next); useEffect(()=>{ if(supabase){supabase.auth.getSession().then(({data})=>{if(data.session)setAuthed(true)}); const {data:{subscription}}=supabase.auth.onAuthStateChange((_e,session)=>setAuthed(Boolean(session))); return()=>subscription.unsubscribe()}},[]); const handleAuth=async(email:string,password:string)=>{if(supabase){const {data,error}=await supabase.auth.signUp({email,password}); if(error){console.warn(error.message);return} if(data.user) setAuthed(true)} else setAuthed(true); setView('onboarding')}; const handleSignOut=async()=>{if(supabase) await supabase.auth.signOut();setAuthed(false);setView('landing')}; if(view==='landing') return <Landing onNavigate={navigate}/>; if(view==='demo') return <><Navigation onNavigate={navigate}/><div className="demo-banner"><span>DEMO MODE</span><p>Explore a sample StudyFlow workspace. Your real data stays private and separate.</p><Button onClick={()=>navigate('auth')}>Create my workspace <Arrow /></Button></div><AppShell view="app" onNavigate={navigate} onSignOut={()=>navigate('landing')} /></>; if(view==='auth') return <Auth onNavigate={navigate} onAuth={handleAuth}/>; if(view==='onboarding') return <Onboarding onNavigate={navigate} onComplete={()=>{setAuthed(true);setView('app')}} />; if(['app','subjects','planner','focus','progress','ai','settings'].includes(view)) return <AppShell view={authed||view==='focus'?view:'auth'} onNavigate={navigate} onSignOut={handleSignOut}/>; return null }
