import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowLeft, ArrowRight, Dices, RotateCcw, Save, Sparkles } from 'lucide-react'
import { allocate, appearance, archetype, clans, defaults, elements, fullName, motivations, personalities, quizOptions, quizPrompts, randomAppearance, randomName, randomPoints, recommend, stats, story, themes, total, uid, villages } from './data'
import { ElementIcon, Landscape, Portrait, Radar } from './portrait'
import { IdentityCard } from './cards'
import { Emblem } from './emblems'
import { useLab } from './store'

export const stages = ['Identity', 'Appearance', 'Village', 'Clan', 'Chakra', 'Attributes', 'Backstory', 'Reveal']
export function Field({ label, options, value, onChange, ...props }) {
  return <label className="field">{label}{options
    ? <select value={value} onChange={e => onChange(e.target.value)} {...props}>{options.map(option => {
      const [key, name] = Array.isArray(option) ? option : [option, option]
      return <option value={key} key={key}>{name}</option>
    })}</select>
    : <input value={value} onChange={e => onChange(e.target.value)} {...props}/>}</label>
}
const appearanceLabels = {
  hair: 'Hairstyle', hairColor: 'Hair color', face: 'Face shape', eyes: 'Eye shape', eyeColor: 'Eye color', brows: 'Eyebrows', mouth: 'Expression',
  skin: 'Skin tone', outfit: 'Outfit', headband: 'Headband', accessory: 'Accessory', backdrop: 'Background',
}
export function Creator() {
  const { draft, setDraft, store, change, notify, setConfirm, beep } = useLab()
  const { character, step } = draft
  const c = { ...defaults, ...character }
  const [tab, setTab] = useState('hair')
  const [quiz, setQuiz] = useState(null)
  const navigate = useNavigate()
  const reduced = useReducedMotion()
  const patch = (values, stage = step) => setDraft(previous => ({ step: stage, character: { ...previous.character, ...values } }))
  const valid = () => c.first.trim() && c.last.trim()
  function go(index) {
    if (index > 0 && !valid()) {
      patch({}, 0)
      notify('Enter a first and last name to continue.')
      requestAnimationFrame(() => document.querySelector('#first-name')?.focus())
      return
    }
    const metadata = index === 7 && !c.id ? { id: uid(), created: new Date().toISOString() } : {}
    patch(metadata, index)
    beep()
  }
  function save() {
    if (!valid()) return go(0)
    const record = { ...c, favorite: store.roster.find(item => item.id === c.id)?.favorite || false, first: c.first.trim(), last: c.last.trim() }
    const existing = store.roster.some(item => item.id === record.id)
    change({ roster: existing ? store.roster.map(item => item.id === record.id ? record : item) : [record, ...store.roster] }, `${fullName(record)} saved to your collection.`)
  }
  function reset() {
    setConfirm({ title: 'Reset the creator?', description: 'This clears the current draft. Saved characters stay in your collection.', action: () => {
      setDraft({ character: { ...defaults }, step: 0 })
      setQuiz(null)
    } })
  }
  function randomize() {
    const primary = Math.floor(Math.random() * 5)
    const next = { ...c, ...randomName(), ...randomAppearance(), village: Math.floor(Math.random() * 5),
      clan: clans[Math.floor(Math.random() * clans.length)][0], primary, secondary: -1, points: randomPoints(),
      personality: personalities[Math.floor(Math.random() * personalities.length)],
    }
    patch({ ...next, biography: story(next) })
    notify('Random character generated.')
  }
  const element = elements[c.primary]
  const phase = [
    'Give your shinobi a name and a voice.', 'Build a portrait with independently layered artwork.', 'Choose the place that shaped your character.',
    'Select a lineage or start a story of your own.', 'Discover the elements that resonate with your shinobi.', 'Distribute up to 30 points across six attributes.',
    'Generate or write an origin story for your shinobi.', 'Review your dossier and save a collectible ID.',
  ]
  return <section className="page creator-page">
    <div className="page-head"><div><div className="eyebrow">忍 · THE FORGE</div><h1>Character creator</h1><p>Every legend begins with a choice.</p></div><div className="actions">
      <button className="secondary" onClick={randomize}><Dices size={17}/> Randomize</button><button className="quiet" onClick={reset}><RotateCcw size={16}/> Reset</button>
    </div></div>
    <div className="steps" aria-label="Creation stages">{stages.map((name, index) => <button key={name} aria-current={step === index ? 'step' : undefined} onClick={() => go(index)}><span>{String(index + 1).padStart(2, '0')}</span>{name}</button>)}</div>
    <div className="studio">
      <aside className="preview panel" style={{ '--chakra': element[2] }}>
        <div className="panel-bar"><span><b className="live-dot"/> LIVE PORTRAIT</span><span>忍</span></div>
        <Portrait character={c} className="hero-portrait"/>
        <div className="caption"><div><strong>{fullName(c) || 'Unnamed Shinobi'}</strong><small>{villages[c.village][0]} · {c.clan}</small></div><span className="affinity"><ElementIcon index={c.primary} size={18}/>{element[0]}</span></div>
      </aside>
      <motion.section key={step} initial={reduced ? false : { opacity: 0, y: 9 }} animate={{ opacity: 1, y: 0 }} className="panel controls">
        <header className="stage-heading"><span className="eyebrow">STAGE {step + 1} / 8</span><h2>{stages[step]}</h2><p>{phase[step]}</p></header>
        {step === 0 && <>
          <div className="fields"><Field id="first-name" label="First name" required maxLength={24} value={c.first} onChange={first => patch({ first })}/><Field label="Last name" required maxLength={24} value={c.last} onChange={last => patch({ last })}/></div>
          <button className="quiet inline-action" onClick={() => patch(randomName())}><Dices size={16}/> Generate name</button>
          <Field label="Character title" maxLength={48} value={c.title} onChange={title => patch({ title })}/>
          <div className="fields"><Field label="Pronouns" options={['They/them', 'She/her', 'He/him', 'She/they', 'He/they', 'Any pronouns']} value={c.pronouns} onChange={pronouns => patch({ pronouns })}/><Field label="Personality" options={personalities} value={c.personality} onChange={personality => patch({ personality })}/></div>
          <Field label="Personal motto" maxLength={110} value={c.motto} onChange={motto => patch({ motto })}/>
        </>}
        {step === 1 && <>
          <div className="choice-tabs">{Object.entries(appearanceLabels).map(([id, label]) => <button key={id} className="quiet" aria-pressed={id === tab} onClick={() => setTab(id)}>{label}</button>)}</div>
          <div className="options" aria-label={appearanceLabels[tab]}>{appearance[tab].map((value, index) => {
            const color = value.startsWith('#')
            return <button className="option" key={value} aria-label={color ? `${appearanceLabels[tab]} ${index + 1}, ${value}` : value} aria-pressed={c[tab] === index} onClick={() => patch({ [tab]: index })}>
              {color ? <span className="color-chip" style={{ background: value }}/> : <><Portrait character={{ ...c, [tab]: index, aura: false }}/><span>{value}</span></>}
            </button>
          })}</div>
          <label className="check"><input type="checkbox" checked={c.aura} onChange={e => patch({ aura: e.target.checked })}/> Animated chakra aura</label>
          <div className="actions"><button className="secondary" onClick={() => patch(randomAppearance())}>Random appearance</button><button className="quiet" onClick={() => patch({ ...Object.fromEntries(Object.keys(appearance).map(key => [key, defaults[key]])), aura: defaults.aura })}>Reset appearance</button></div>
        </>}
        {step === 2 && <div className="choice-grid">{villages.map(([name, short, color, text], index) => <button className="choice village-choice" style={{ '--chakra': color }} key={name} aria-pressed={c.village === index} onClick={() => patch({ village: index })}>
          <svg viewBox="0 125 360 205" aria-hidden="true"><Landscape index={index} color={color}/></svg><Emblem config={{ shape: index + 4, color, background: '#101827' }}/><strong>{name}</strong><span>{short}</span><small>{text}</small>
        </button>)}</div>}
        {step === 3 && <><div className="choice-grid">{[...clans.map(([name, trait, description], index) => ({ name, trait, description, color: villages[index % 5][2], shape: index })), ...store.clans].map(clan =>
          <button key={clan.id || clan.name} className="choice" aria-pressed={c.clan === clan.name} onClick={() => patch({ clan: clan.name })}><Emblem config={clan}/><strong>{clan.name}</strong><span>{clan.trait || clan.motto}</span><small>{clan.description}</small></button>)}</div>
          <Link className="quiet inline-action" to="/clans">Build an original clan <ArrowRight size={15}/></Link></>}
        {step === 4 && <>
          <div className="choice-grid">{elements.map(([name, style, color, text], index) => <button key={name} className="choice" style={{ '--chakra': color }} aria-pressed={c.primary === index} onClick={() => patch({ primary: index, secondary: c.secondary === index ? -1 : c.secondary })}><ElementIcon index={index}/><strong>{name} · {style}</strong><small>{text}</small></button>)}</div>
          <Field label="Secondary affinity" value={c.secondary} options={[[ -1, 'None'], ...elements.flatMap(([name], index) => index === c.primary ? [] : [[index, name]])]} onChange={value => patch({ secondary: Number(value) })}/>
          <button className="secondary inline-action" onClick={() => setQuiz(quiz === null ? [] : null)}><Sparkles size={16}/> {quiz === null ? 'Discover My Chakra' : 'Close affinity quiz'}</button>
          {quiz !== null && <div className="quiz-box">
            {quiz.length < quizPrompts.length ? <><div className="eyebrow">QUESTION {quiz.length + 1} / {quizPrompts.length}</div><h3>{quizPrompts[quiz.length]}</h3><div className="actions">{quizOptions[quiz.length].map((answer, index) => <button className="secondary" key={answer} onClick={() => setQuiz([...quiz, index])}>{answer}</button>)}</div></> : <motion.div initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }}>
              <h3>Your affinity is {elements[recommend(quiz)][0]}</h3><button className="primary" onClick={() => { const value = recommend(quiz); patch({ primary: value, secondary: c.secondary === value ? -1 : c.secondary }); setQuiz(null) }}>Use this affinity</button>
            </motion.div>}
          </div>}
        </>}
        {step === 5 && <>
          <div className="stats-head"><div><strong>{archetype(c.points)}</strong><p>{30 - total(c.points)} points remaining</p></div><Radar points={c.points}/></div>
          {stats.map((stat, index) => {
            const value = c.points[index]
            const update = next => patch({ points: allocate(c.points, index, next) })
            return <div className="stat" key={stat}><label htmlFor={'stat-' + index}>{stat}</label>
              <button className="secondary" aria-label={`Decrease ${stat}`} disabled={!value} onClick={() => update(value - 1)}>−</button>
              <input type="range" id={'stat-' + index} min="0" max="10" value={value} onChange={e => update(e.target.value)}/>
              <button className="secondary" aria-label={`Increase ${stat}`} disabled={value >= 10 || total(c.points) >= 30} onClick={() => update(value + 1)}>+</button><output>{value}</output></div>
          })}
          <div className="actions">{Object.entries({ Balanced: defaults.points, Strategist: [4, 3, 5, 10, 4, 4], Illusionist: [5, 2, 10, 6, 4, 3], Reset: [0, 0, 0, 0, 0, 0] }).map(([name, points]) => <button className="secondary" key={name} onClick={() => patch({ points })}>{name}</button>)}<button className="secondary" onClick={() => patch({ points: randomPoints() })}>Random stats</button></div>
        </>}
        {step === 6 && <>
          <Field label="Personal motivation" options={motivations} value={c.motivation} onChange={motivation => patch({ motivation })}/>
          <button className="secondary inline-action" onClick={() => patch({ biography: story(c) })}><Sparkles size={16}/> {c.biography ? 'Regenerate biography' : 'Generate biography'}</button>
          <label className="field">Biography<textarea rows="9" maxLength={2400} value={c.biography} onChange={e => patch({ biography: e.target.value })}/></label>
        </>}
        {step === 7 && <>
          <Field label="Card theme" options={themes.map((name, index) => [index, name])} value={c.theme} onChange={value => patch({ theme: Number(value) })}/>
          <IdentityCard character={c} notify={notify}/>
          {c.biography && <p className="biography">{c.biography}</p>}
          <div className="actions"><button className="primary" onClick={save}><Save size={17}/> Save character</button><button className="secondary" onClick={() => go(0)}>Edit character</button><button className="quiet" onClick={reset}>Create another</button><Link className="quiet" to="/collection">View collection</Link></div>
        </>}
        <div className="stage-footer"><button className="secondary" disabled={!step} onClick={() => go(step - 1)}><ArrowLeft size={16}/> Previous</button><small>Draft autosaves</small>{step < 7 ? <button className="primary" onClick={() => go(step + 1)}>Next <ArrowRight size={16}/></button> : <button className="secondary" onClick={() => navigate('/collection')}>Collection <ArrowRight size={16}/></button>}</div>
      </motion.section>
    </div>
  </section>
}
