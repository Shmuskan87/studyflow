import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

export const supabase: SupabaseClient | null = url && key ? createClient(url, key) : null
export const hasSupabase = Boolean(supabase)

export type FocusState = {
  done: boolean
  durationSeconds: number
  completedAt: string | null
}

type StudySessionRow = {
  status: 'active' | 'paused' | 'completed' | 'exited'
  duration_seconds: number
  ended_at: string | null
}

const focusStorageKey = 'studyflow-focus-state'

function readLocalFocusState(): FocusState {
  try {
    const stored = window.localStorage.getItem(focusStorageKey)
    if (!stored) return { done: false, durationSeconds: 0, completedAt: null }
    const parsed = JSON.parse(stored) as Partial<FocusState>
    return {
      done: parsed.done === true,
      durationSeconds: typeof parsed.durationSeconds === 'number' ? parsed.durationSeconds : 0,
      completedAt: typeof parsed.completedAt === 'string' ? parsed.completedAt : null,
    }
  } catch {
    return { done: false, durationSeconds: 0, completedAt: null }
  }
}

function writeLocalFocusState(state: FocusState) {
  window.localStorage.setItem(focusStorageKey, JSON.stringify(state))
}

export async function loadFocusState(): Promise<FocusState> {
  const localState = readLocalFocusState()
  if (!supabase) return localState

  const { data: userData } = await supabase.auth.getUser()
  if (!userData.user) return localState

  const { data, error } = await supabase
    .from('study_sessions')
    .select('status, duration_seconds, ended_at')
    .eq('user_id', userData.user.id)
    .eq('status', 'completed')
    .order('ended_at', { ascending: false })
    .limit(1)
    .maybeSingle<StudySessionRow>()

  if (error || !data) return localState

  const state = {
    done: true,
    durationSeconds: data.duration_seconds,
    completedAt: data.ended_at,
  }
  writeLocalFocusState(state)
  return state
}

export async function startFocusSession(): Promise<string | null> {
  if (!supabase) return null
  const { data: userData } = await supabase.auth.getUser()
  if (!userData.user) return null

  const { data, error } = await supabase
    .from('study_sessions')
    .insert({ user_id: userData.user.id, duration_seconds: 0, status: 'active' })
    .select('id')
    .maybeSingle<{ id: string }>()

  if (error || !data) return null
  return data.id
}

export async function finishFocusSession(sessionId: string | null, durationSeconds: number): Promise<boolean> {
  const completedAt = new Date().toISOString()
  const state = { done: true, durationSeconds, completedAt }
  writeLocalFocusState(state)

  if (!supabase || !sessionId) return true
  const { error } = await supabase
    .from('study_sessions')
    .update({ ended_at: completedAt, duration_seconds: durationSeconds, status: 'completed' })
    .eq('id', sessionId)
  return !error
}

export async function exitFocusSession(sessionId: string | null, durationSeconds: number) {
  if (!supabase || !sessionId) return
  await supabase
    .from('study_sessions')
    .update({ ended_at: new Date().toISOString(), duration_seconds: durationSeconds, status: 'exited' })
    .eq('id', sessionId)
}

export function resetLocalFocusState() {
  window.localStorage.removeItem(focusStorageKey)
}
