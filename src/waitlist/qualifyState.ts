import { useSyncExternalStore } from 'react'

const KEY = 'throuly.qualify.state'
const EVENT = 'throuly-qualify-state'

const LABELS = new Set([
  'Alabama',
  'Alaska',
  'Arizona',
  'Arkansas',
  'California',
  'Colorado',
  'Connecticut',
  'Delaware',
  'Florida',
  'Georgia',
  'Hawaii',
  'Idaho',
  'Illinois',
  'Indiana',
  'Iowa',
  'Kansas',
  'Kentucky',
  'Louisiana',
  'Maine',
  'Maryland',
  'Massachusetts',
  'Michigan',
  'Minnesota',
  'Mississippi',
  'Missouri',
  'Montana',
  'Nebraska',
  'Nevada',
  'New Hampshire',
  'New Jersey',
  'New Mexico',
  'New York',
  'North Carolina',
  'North Dakota',
  'Ohio',
  'Oklahoma',
  'Oregon',
  'Pennsylvania',
  'Rhode Island',
  'South Carolina',
  'South Dakota',
  'Tennessee',
  'Texas',
  'Utah',
  'Vermont',
  'Virginia',
  'Washington',
  'Washington, D.C.',
  'West Virginia',
  'Wisconsin',
  'Wyoming',
])

export function qualifyStateLabel(value: string | null | undefined): string | null {
  const name = value?.trim() ?? ''
  return LABELS.has(name) ? name : null
}

export function readQualifyState(): string | null {
  try {
    return qualifyStateLabel(sessionStorage.getItem(KEY))
  } catch {
    return null
  }
}

export function rememberQualifyState(name: string) {
  if (!qualifyStateLabel(name)) return
  try {
    if (sessionStorage.getItem(KEY) === name) return
    sessionStorage.setItem(KEY, name)
  } catch {
    return
  }
  window.dispatchEvent(new Event(EVENT))
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener(EVENT, onStoreChange)
  return () => window.removeEventListener(EVENT, onStoreChange)
}

export function useQualifyState(): string | null {
  return useSyncExternalStore(subscribe, readQualifyState, () => null)
}

export function signupPath(state: string | null, search?: string): string {
  const params = new URLSearchParams(search)
  if (state) params.set('state', state)
  const query = params.toString()
  return query ? `/signup?${query}` : '/signup'
}
