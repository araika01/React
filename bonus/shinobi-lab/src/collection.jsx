import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Archive, ArrowRight, Copy, Pencil, Star, Trash2, Trophy } from 'lucide-react'
import { defaults, elements, fullName, uid, villages } from './data'
import { achievements, useLab } from './store'
import { Field } from './creator'
import { IdentityCard } from './cards'

function useActions() {
  const { store, change, setDraft, setConfirm } = useLab()
  const navigate = useNavigate()
  return {
    edit: character => { setDraft({ character, step: 0 }); navigate('/creator') },
    favorite: character => change({ roster: store.roster.map(item => item.id === character.id ? { ...item, favorite: !item.favorite } : item) }),
    duplicate: character => {
      const copy = { ...character, id: uid(), created: new Date().toISOString(), favorite: false }
      change({ roster: [copy, ...store.roster] }, 'Character duplicated.')
    },
    remove: (character, redirect = false) => setConfirm({
      title: `Delete ${fullName(character)}?`, description: 'This removes the character from your collection.',
      action: () => {
        change({ roster: store.roster.filter(item => item.id !== character.id) }, 'Character deleted.')
        setDraft(draft => draft.character.id === character.id ? { character: defaults, step: 0 } : draft)
        if (redirect) navigate('/collection')
      },
    }),
  }
}
function CardActions({ character, profile = false }) {
  const actions = useActions()
  return <div className="card-actions actions">
    {!profile && <Link className="primary" to={`/character/${character.id}`}>Profile <ArrowRight size={15}/></Link>}
    <button className="secondary icon-button" aria-label="Favorite" title="Favorite" aria-pressed={!!character.favorite} onClick={() => actions.favorite(character)}><Star size={17} fill={character.favorite ? 'currentColor' : 'none'}/></button>
    <button className="secondary icon-button" aria-label="Edit" title="Edit" onClick={() => actions.edit(character)}><Pencil size={16}/></button>
    <button className="secondary icon-button" aria-label="Duplicate" title="Duplicate" onClick={() => actions.duplicate(character)}><Copy size={16}/></button>
    <button className="quiet icon-button" aria-label="Delete" title="Delete" onClick={() => actions.remove(character, profile)}><Trash2 size={17}/></button>
  </div>
}
export function Collection() {
  const { store, setDraft } = useLab()
  const [search, setSearch] = useState('')
  const [village, setVillage] = useState('')
  const [clan, setClan] = useState('')
  const [chakra, setChakra] = useState('')
  const [sort, setSort] = useState('Newest first')
  const [favorites, setFavorites] = useState(false)
  const filtered = store.roster.filter(item =>
    fullName(item).toLowerCase().includes(search.trim().toLowerCase()) &&
    (village === '' || item.village === +village) && (clan === '' || item.clan === clan) &&
    (chakra === '' || item.primary === +chakra || item.secondary === +chakra) && (!favorites || item.favorite)
  ).sort((a, b) => sort === 'Newest first' ? b.created.localeCompare(a.created) : a.created.localeCompare(b.created))
  const metrics = [
    ['Characters', store.roster.length], ['Favorites', store.roster.filter(item => item.favorite).length],
    ['Villages', new Set(store.roster.map(item => item.village)).size],
    ['Chakra elements', new Set(store.roster.flatMap(item => [item.primary, item.secondary]).filter(index => index >= 0)).size],
    ['Custom clans', store.clans.length],
  ]
  return <section className="page">
    <div className="page-head"><div><div className="eyebrow">録 · ARCHIVE</div><h1>My shinobi</h1><p>Browse, revisit, and export your saved character dossiers.</p></div>
      <Link className="primary" to="/creator" onClick={() => setDraft({ character: defaults, step: 0 })}>Create a shinobi <ArrowRight size={16}/></Link>
    </div>
    <div className="metrics">{metrics.map(([label, value]) => <div className="panel" key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
    <div className="filters panel">
      <Field label="Search by name" type="search" value={search} onChange={setSearch} placeholder="Search the roster"/>
      <Field label="Village" value={village} onChange={setVillage} options={[[ '', 'All villages'], ...villages.map(([name], index) => [index, name])]}/>
      <Field label="Clan" value={clan} onChange={setClan} options={[[ '', 'All clans'], ...new Set(store.roster.map(item => item.clan))]}/>
      <Field label="Chakra" value={chakra} onChange={setChakra} options={[[ '', 'All affinities'], ...elements.map(([name], index) => [index, name])]}/>
      <Field label="Sort" value={sort} onChange={setSort} options={['Newest first', 'Oldest first']}/>
      <label className="check"><input type="checkbox" checked={favorites} onChange={e => setFavorites(e.target.checked)}/> Favorites only</label>
    </div>
    {filtered.length ? <div className="roster">{filtered.map(character => <article className="panel roster-card" key={character.id}><IdentityCard character={character} compact/><CardActions character={character}/></article>)}</div>
      : <div className="panel empty"><Archive size={40}/><h2>{store.roster.length ? 'No matching shinobi' : 'Your archive is empty'}</h2><p>{store.roster.length ? 'Try adjusting your filters.' : 'Save a character in the creator to start your collection.'}</p>{!store.roster.length && <Link className="secondary" to="/creator">Open creator</Link>}</div>}
    <section className="section-block"><div className="page-head"><h2>Achievements</h2><span>{store.badges.length} / {achievements.length} unlocked</span></div>
      <progress value={store.badges.length} max={achievements.length} aria-label="Achievement progress"/>
      <div className="achievement-grid">{achievements.map(([id, name, desc]) => <div className="panel achievement" data-earned={store.badges.includes(id)} key={id}><Trophy size={22}/><div><strong>{name}</strong><p>{desc}</p></div><small>{store.badges.includes(id) ? 'Unlocked' : 'Locked'}</small></div>)}</div>
    </section>
  </section>
}
export function Profile() {
  const { id } = useParams()
  const { store, notify } = useLab()
  const character = store.roster.find(item => item.id === id)
  if (!character) return <section className="page"><div className="panel empty"><h1>Character unavailable</h1><p>This character is missing from your local collection.</p><Link className="primary" to="/collection">Back to collection</Link></div></section>
  return <section className="page">
    <div className="page-head"><div><div className="eyebrow">忍 · CHARACTER DOSSIER</div><h1>{fullName(character)}</h1><p>{character.pronouns} · {character.personality}</p></div><Link className="secondary" to="/collection">Back to collection</Link></div>
    <div className="studio profile-grid"><IdentityCard character={character} notify={notify}/><article className="panel controls"><h2>Biography</h2><p className="biography">{character.biography || 'This shinobi’s biography is still unwritten.'}</p><CardActions character={character} profile/></article></div>
  </section>
}
