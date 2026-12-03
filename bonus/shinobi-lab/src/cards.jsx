import { useRef, useState } from 'react'
import { toPng } from 'html-to-image'
import { Download, Fingerprint } from 'lucide-react'
import { archetype, elements, fullName, themes, villages } from './data'
import { ElementIcon, Portrait, Radar } from './portrait'

export function IdentityCard({ character, compact = false, notify }) {
  const ref = useRef(null)
  const [exporting, setExporting] = useState(false)
  const [exportedImage, setExportedImage] = useState(null)
  const village = villages[character.village]
  const element = elements[character.primary]
  const exportKey = JSON.stringify(character)
  const filename = (fullName(character) || 'shinobi').replace(/[^\p{L}\p{N}]+/gu, '-').toLowerCase() + '-id.png'
  async function download() {
    setExporting(true)
    try {
      const target = ref.current
      const png = await toPng(target, { pixelRatio: 3, skipFonts: true })
      const link = document.createElement('a')
      link.download = filename
      link.href = png
      setExportedImage({ key: exportKey, png })
      document.body.appendChild(link)
      link.click()
      link.remove()
      notify?.('PNG ready. Use the direct link if your browser blocks the download.')
    } catch {
      notify?.('The character card could not be exported. Try again in Chrome or Firefox.')
    } finally { setExporting(false) }
  }
  return <div className="card-wrapper">
    <div ref={ref} className={`identity-card theme-${character.theme} ${compact ? 'compact' : ''}`} style={{ '--chakra': element[2], '--village': village[2] }}>
      <div className="id-top"><span><Fingerprint size={15}/> SHINOBI ID</span><span>{themes[character.theme]}</span></div>
      <Portrait character={character} className="id-portrait"/>
      <div className="id-copy">
        <div className="eyebrow">{village[1]} · {character.clan}</div>
        <h2>{fullName(character) || 'Unnamed Shinobi'}</h2>
        {character.title && <p className="character-title">{character.title}</p>}
        <p>{archetype(character.points)}</p>
        <div className="affinity"><ElementIcon index={character.primary} size={18}/> {element[0]}{character.secondary >= 0 && <> · {elements[character.secondary][0]}</>}</div>
        {!compact && <Radar points={character.points}/>}
        <blockquote>{character.motto || 'Every legend begins with a choice.'}</blockquote>
        <div className="id-bottom"><span>{character.id?.slice(0, 12).toUpperCase() || 'UNREGISTERED'}</span><span>{character.created ? new Date(character.created).toISOString().slice(0, 10) : ''}</span></div>
      </div>
    </div>
    {!compact && <div className="actions export">
      <button className="secondary" disabled={exporting} onClick={download}><Download size={17}/> {exporting ? 'Rendering card…' : 'Download PNG'}</button>
      {exportedImage?.key === exportKey && <a className="quiet" download={filename} href={exportedImage.png}>Save generated PNG</a>}
    </div>}
  </div>
}
