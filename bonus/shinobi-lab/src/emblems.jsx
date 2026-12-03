import { useState } from 'react'
import { Link } from 'react-router-dom'
import { defaults, clans, uid, villages } from './data'
import { useLab } from './store'

const symbols = ['Circle', 'Diamond', 'Moon', 'Sun', 'Wave', 'Mountain', 'Leaf', 'Star', 'Spiral', 'Abstract']
const paths = [
  'M32 13A19 19 0 1 1 31.9 13Z', 'M32 8 56 32 32 56 8 32Z', 'M45 12A23 23 0 1 0 51 47Q17 49 45 12Z',
  'M32 19A13 13 0 1 1 31.9 19ZM32 5V14M32 50V59M5 32H14M50 32H59M13 13 19 19M45 45 51 51M13 51 19 45M45 19 51 13',
  'M7 41Q18 22 29 33Q41 46 57 22M9 49Q20 34 29 42Q44 53 54 37', 'M7 49 22 23 31 36 42 14 57 49ZM17 33 22 28 27 33',
  'M11 48Q11 14 53 12Q53 48 19 50ZM13 51 45 22', 'M32 7 39 24 57 25 43 37 48 56 32 45 16 56 21 37 7 25 25 24Z',
  'M32 32Q24 29 28 23Q35 16 42 24Q49 33 40 43Q30 52 18 43Q7 30 18 17Q31 5 49 13', 'M12 17H39V44H12ZM25 20 54 32 41 56 16 43Z',
]
export function Emblem({ config }) {
  const { color = '#f0a36a', background = '#172238', rotation = 0, scale = 1, shape = 0, overlay = -1, accent = '#ffc889' } = config
  return <svg viewBox="0 0 64 64" className="emblem" aria-label="Clan emblem" role="img">
    <rect x="2" y="2" width="60" height="60" rx="9" fill={background} stroke={color} strokeOpacity=".45"/>
    <g transform={`translate(32 32) rotate(${rotation}) scale(${scale}) translate(-32 -32)`} fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[shape]} stroke={color}/>
      {overlay >= 0 && <path d={paths[overlay]} stroke={accent} transform="translate(14 14) scale(.56)"/>}
    </g>
  </svg>
}
const initial = { name: '', motto: '', description: '', village: 0, shape: 1, overlay: 7, color: '#ff8738', accent: '#ffc889', background: '#172238', rotation: 0, scale: .85 }
export function ClanCreator() {
  const { store, change, notify } = useLab()
  const [clan, setClan] = useState(initial)
  const update = (key, value) => setClan(current => ({ ...current, [key]: value }))
  function submit(event) {
    event.preventDefault()
    const name = clan.name.trim()
    if (!name) return notify('Enter a clan name.')
    if ([...clans.map(([builtIn]) => builtIn), ...store.clans.map(item => item.name)].some(item => item.toLowerCase() === name.toLowerCase())) {
      return notify('Choose a unique clan name.')
    }
    change({ clans: [...store.clans, { ...clan, name, id: uid() }] }, `${name} added to the creator.`)
    setClan(initial)
  }
  return <section className="page">
    <div className="page-head"><div><div className="eyebrow">紋 · LINEAGE WORKSHOP</div><h1>Clan creator</h1><p>Give your shinobi a lineage with a crest of its own.</p></div><Link className="secondary" to="/creator">Back to creator</Link></div>
    <div className="studio">
      <div className="panel emblem-stage"><Emblem config={clan}/><h2>{clan.name || 'Unnamed clan'}</h2><p>{clan.motto || villages[clan.village][0]}</p></div>
      <form className="panel controls" onSubmit={submit}>
        <label className="field">Clan name<input value={clan.name} onChange={e => update('name', e.target.value)} maxLength="40" required/></label>
        <label className="field">Clan motto<input value={clan.motto} onChange={e => update('motto', e.target.value)} maxLength="110"/></label>
        <label className="field">Clan description<textarea value={clan.description} onChange={e => update('description', e.target.value)} maxLength="320" rows="3" required/></label>
        <label className="field">Associated village<select value={clan.village} onChange={e => update('village', +e.target.value)}>{villages.map(([name], index) => <option key={name} value={index}>{name}</option>)}</select></label>
        <div className="fields">{[['shape', 'Main symbol'], ['overlay', 'Overlay']].map(([key, label]) => <label key={key} className="field">{label}<select value={clan[key]} onChange={e => update(key, +e.target.value)}>{key === 'overlay' && <option value="-1">None</option>}{symbols.map((symbol, index) => <option key={symbol} value={index}>{symbol}</option>)}</select></label>)}</div>
        <div className="fields triple">{[['color', 'Main color'], ['accent', 'Overlay color'], ['background', 'Background']].map(([key, label]) => <label key={key} className="field">{label}<input type="color" value={clan[key]} onChange={e => update(key, e.target.value)}/></label>)}</div>
        <div className="fields"><label className="field">Rotation · {clan.rotation}°<input type="range" min="-180" max="180" value={clan.rotation} onChange={e => update('rotation', +e.target.value)}/></label><label className="field">Scale · {clan.scale}<input type="range" min=".4" max="1" step=".05" value={clan.scale} onChange={e => update('scale', +e.target.value)}/></label></div>
        <button className="primary" type="submit">Save clan</button>
      </form>
    </div>
    {store.clans.length > 0 && <section className="section-block"><h2>Your clans</h2><div className="roster">{store.clans.map(item => <article className="panel clan-card" key={item.id}><Emblem config={item}/><h3>{item.name}</h3><p>{item.description}</p></article>)}</div></section>}
  </section>
}
