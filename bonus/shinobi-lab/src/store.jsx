import { createContext, useContext, useEffect, useState } from 'react'
import { defaults, read, write } from './data'

const Context = createContext(null)
export const useLab = () => useContext(Context)

export const achievements = [
  ['first', 'First Shinobi', 'Save a character'],
  ['clan', 'Clan Founder', 'Save an original clan'],
  ['chakra', 'Chakra Explorer', 'Save characters with all five affinities'],
  ['collector', 'Collector', 'Save five characters'],
  ['village', 'Village Traveler', 'Represent all five villages'],
  ['academy', 'Academy Graduate', 'Complete an Academy quiz'],
  ['balance', 'Perfect Balance', 'Save a character with five points in each attribute'],
  ['legend', 'Legendary Creator', 'Unlock all seven other achievements'],
]
export function unlocked({ roster, clans, academy, badges }) {
  const conditions = [
    roster.length > 0, clans.length > 0, new Set(roster.flatMap(c => [c.primary, c.secondary]).filter(i => i >= 0)).size === 5,
    roster.length >= 5, new Set(roster.map(c => c.village)).size === 5, academy.completed,
    roster.some(c => c.points.every(point => point === 5)),
  ]
  const earned = achievements.slice(0, 7).filter(([id], i) => conditions[i] || badges.includes(id)).map(([id]) => id)
  return earned.length === 7 ? [...earned, 'legend'] : earned
}

export function LabProvider({ children }) {
  const [store, setStore] = useState(() => ({
    roster: [], clans: [], academy: { completed: false, scores: {} }, badges: [], theme: 'midnight', sound: false,
    ...read('store', {}),
  }))
  const [draft, setDraft] = useState(() => ({ character: defaults, step: 0, ...read('draft', {}) }))
  const [notice, setNotice] = useState('')
  const [confirm, setConfirm] = useState(null)
  const notify = message => setNotice(message)
  useEffect(() => {
    try { write('store', store); write('draft', draft) }
    catch { setNotice('Browser storage is unavailable. Changes only last for this session.') }
  }, [store, draft])
  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(''), 4500)
    return () => clearTimeout(timer)
  }, [notice])
  useEffect(() => { document.documentElement.dataset.theme = store.theme }, [store.theme])

  function change(patch, message) {
    const next = { ...store, ...patch }
    next.badges = unlocked(next)
    const earned = achievements.filter(([id]) => next.badges.includes(id) && !store.badges.includes(id))
    setStore(next)
    if (earned.length) notify(`Achievement unlocked · ${earned.map(([, name]) => name).join(', ')}`)
    else if (message) notify(message)
  }
  function beep() {
    if (!store.sound || !window.AudioContext) return
    const audio = new AudioContext()
    const oscillator = audio.createOscillator()
    const volume = audio.createGain()
    oscillator.frequency.setValueAtTime(390, audio.currentTime)
    oscillator.frequency.exponentialRampToValueAtTime(650, audio.currentTime + .11)
    volume.gain.setValueAtTime(.055, audio.currentTime)
    volume.gain.exponentialRampToValueAtTime(.001, audio.currentTime + .18)
    oscillator.connect(volume).connect(audio.destination)
    oscillator.start()
    oscillator.stop(audio.currentTime + .19)
    oscillator.onended = () => audio.close()
  }
  return <Context.Provider value={{ store, change, draft, setDraft, notify, setConfirm, beep }}>
    {children}
    {notice && <div className="toast" role="status">{notice}</div>}
    {confirm && <Confirmation request={confirm} close={() => setConfirm(null)} />}
  </Context.Provider>
}
function Confirmation({ request, close }) {
  useEffect(() => {
    const dialog = document.querySelector('#confirmation')
    dialog.showModal()
  }, [])
  return <dialog id="confirmation" onCancel={close}>
    <h2>{request.title}</h2><p>{request.description}</p>
    <div className="actions">
      <button className="secondary" autoFocus onClick={close}>Cancel</button>
      <button className="primary" onClick={() => { request.action(); close() }}>Confirm</button>
    </div>
  </dialog>
}
