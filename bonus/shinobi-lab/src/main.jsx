import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { ArrowDown, ArrowRight, AudioLines, BookOpen, Menu, Moon, Orbit, Sparkles, Sun, VolumeX, X } from 'lucide-react'
import { MotionConfig } from 'motion/react'
import { Academy } from './academy'
import { Collection, Profile } from './collection'
import { Creator } from './creator'
import { ClanCreator, Emblem } from './emblems'
import { defaults, elements, villages } from './data'
import { ElementIcon, Landscape, Portrait } from './portrait'
import { LabProvider, useLab } from './store'
import './styles.css'

const links = [['/', 'Home'], ['/creator', 'Creator'], ['/collection', 'My Shinobi'], ['/academy', 'Academy'], ['/clans', 'Clans'], ['/about', 'About']]
const heroCharacter = { ...defaults, village: 0, hair: 7, outfit: 6, hairColor: 0, eyeColor: 0, accessory: 2 }
const featureLinks = [
  ['/creator', 'Character forge', 'Design a face, find an affinity, and write an origin story.', Sparkles],
  ['/clans', 'Clan workshop', 'Combine symbols to craft a crest for an original lineage.', Orbit],
  ['/academy', 'Shinobi Academy', 'Take a trivia quiz and earn a badge for your archive.', BookOpen],
]

function Home() {
  const [village, setVillage] = useState(0)
  const [chakra, setChakra] = useState(0)
  const [name, short, color, description] = villages[village]
  const [affinity, translation, energy, flavor] = elements[chakra]
  const [parallax, setParallax] = useState(0)
  return <>
    <section className="hero" onPointerMove={e => { if (e.pointerType === 'mouse') setParallax((e.clientX / window.innerWidth - .5) * 16) }} onPointerLeave={() => setParallax(0)}>
      <div className="hero-inner">
        <div className="hero-copy">
          <div className="eyebrow"><i/> ORIGINAL CHARACTER STUDIO</div>
          <span className="hero-kanji" aria-hidden="true">忍</span>
          <h1>SHINOBI <span>LAB</span></h1>
          <h2>Forge your ninja destiny.</h2>
          <p>Every legend begins with a choice. Design your shinobi, discover their chakra, and collect the stories you make.</p>
          <div className="actions"><Link className="primary" to="/creator">Create Your Shinobi <ArrowRight size={19}/></Link><Link className="secondary" to="/collection">Explore Collection</Link></div>
        </div>
        <div className="hero-art" style={{ '--parallax': parallax + 'px' }}>
          <Portrait character={heroCharacter}/><span className="art-stamp">忍<br/>者</span><span className="art-label">FIRE AFFINITY · KATON</span>
        </div>
      </div>
      <a href="#discover" className="explore-link">Explore the lab <ArrowDown size={15}/></a>
    </section>
    <section id="discover" className="page home-content">
      <div className="section-block"><div className="eyebrow">THE STUDIO</div><h2>Choose where to begin</h2><div className="feature-grid">{featureLinks.map(([to, title, text, Icon]) => <Link key={to} to={to} className="panel feature"><Icon size={25}/><h3>{title}</h3><p>{text}</p><ArrowRight size={18}/></Link>)}</div></div>
      <div className="section-block"><div className="eyebrow">五大隠れ里 · THE FIVE VILLAGES</div><h2>Find a place to call home</h2>
        <div className="choice-tabs">{villages.map((item, index) => <button className="secondary" key={item[0]} aria-pressed={village === index} onClick={() => setVillage(index)}>{item[1]}</button>)}</div>
        <div className="panel feature-banner" style={{ '--chakra': color }}><svg viewBox="0 130 360 185" aria-hidden="true"><Landscape color={color} index={village}/></svg><div><Emblem config={{ shape: village + 4, color }}/><h3>{name}</h3><p>{short} · {description}</p></div></div>
      </div>
      <div className="section-block"><div className="eyebrow">CHAKRA AFFINITIES</div><h2>Find your element</h2><div className="choice-tabs">{elements.map(([item], index) => <button key={item} className="secondary" aria-pressed={chakra === index} onClick={() => setChakra(index)}><ElementIcon index={index} size={18}/>{item}</button>)}</div>
        <article className="panel affinity-banner" style={{ '--chakra': energy }}><ElementIcon index={chakra} size={52}/><div><h3>{affinity} · {translation}</h3><p>{flavor}</p></div></article>
      </div>
      <div className="section-block"><div className="eyebrow">FROM CONCEPT TO COLLECTION</div><h2>How the forge works</h2><ol className="process"><li><strong>Design an identity</strong><span>Name your shinobi and build their portrait.</span></li><li><strong>Discover a lineage</strong><span>Choose a village, clan, and chakra affinity.</span></li><li><strong>Make the story yours</strong><span>Set attributes, write a biography, and save your ID.</span></li></ol><Link className="primary" to="/creator">Start creating <ArrowRight size={17}/></Link></div>
    </section>
  </>
}
function About() {
  return <section className="page about-page"><div className="eyebrow">PROJECT NOTES</div><h1>About Shinobi Lab</h1>
    <div className="panel controls"><h2>Make your own character</h2><p>Shinobi Lab is an unofficial, non-commercial fan project inspired by the fictional Naruto world. The portraits, crests, interface artwork, and biography templates were created for this project.</p>
    <h2>University AI-only assignment</h2><p>The application, documentation, illustrations, and tests were generated using AI for a university AI-only bonus assignment. The studio runs in your browser and stores drafts, characters, clans, and achievements on this device.</p><Link className="primary inline-action" to="/creator">Open the creator <ArrowRight size={17}/></Link></div>
  </section>
}
function Shell() {
  const [menu, setMenu] = useState(false)
  const { pathname } = useLocation()
  const { store, change, beep } = useLab()
  useEffect(() => {
    window.scrollTo(0, 0)
    setMenu(false)
  }, [pathname])
  return <>
    <a className="skip-link" href="#main">Skip to main content</a>
    <header className="site-header"><div className="header-inner">
      <Link to="/" className="brand" aria-label="Shinobi Lab home"><img src={import.meta.env.BASE_URL + 'favicon.svg'} alt=""/> SHINOBI<span>LAB</span></Link>
      <nav id="main-navigation" data-open={menu} aria-label="Main navigation">{links.map(([path, label]) => <NavLink key={path} to={path} end={path === '/'} onClick={() => setMenu(false)}>{label}</NavLink>)}</nav>
      <div className="header-actions">
        <button className="quiet icon-button" aria-label="Switch theme" title="Switch theme" onClick={() => change({ theme: store.theme === 'midnight' ? 'ember' : 'midnight' })}>{store.theme === 'midnight' ? <Sun size={17}/> : <Moon size={17}/>}</button>
        <button className="quiet icon-button" aria-label="Sound" title="Sound" aria-pressed={store.sound} onClick={() => { if (store.sound) beep(); change({ sound: !store.sound }) }}>{store.sound ? <AudioLines size={17}/> : <VolumeX size={17}/>}</button>
        <button className="quiet icon-button mobile-nav" aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-expanded={menu} aria-controls="main-navigation" onClick={() => setMenu(!menu)}>{menu ? <X size={21}/> : <Menu size={21}/>}</button>
      </div>
    </div></header>
    <main id="main"><Routes>
      <Route path="/" element={<Home/>}/><Route path="/creator" element={<Creator/>}/><Route path="/collection" element={<Collection/>}/>
      <Route path="/character/:id" element={<Profile/>}/><Route path="/academy" element={<Academy/>}/><Route path="/clans" element={<ClanCreator/>}/>
      <Route path="/about" element={<About/>}/><Route path="*" element={<section className="page"><h1>Page unavailable</h1><Link className="primary" to="/">Return home</Link></section>}/>
    </Routes></main>
    <footer><Link to="/" className="brand">SHINOBI<span>LAB</span></Link><span>Unofficial fan project · University AI-only assignment</span><Link to="/about">About</Link></footer>
  </>
}

createRoot(document.getElementById('root')).render(<MotionConfig reducedMotion="user"><LabProvider><BrowserRouter basename={import.meta.env.BASE_URL}><Shell/></BrowserRouter></LabProvider></MotionConfig>)
