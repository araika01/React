import { useId } from 'react'
import { appearance, elements, villages, stats } from './data'

const fronts = [
  'M84 158Q70 73 147 58L142 38 171 57 208 30 201 65 242 50 235 78 269 74Q305 112 273 169L259 223 247 135 222 150 229 105 184 149 192 109 146 151 150 116 109 147 104 216Z',
  'M82 160Q72 87 131 64L115 44 154 58 180 26 194 54 229 31 227 66 270 58 255 85 282 107 263 213 250 129 213 140 233 92 177 126 185 88 127 130 104 208Z',
  'M81 151Q74 91 131 68Q190 35 251 72Q292 102 273 177L254 218 246 114Q208 168 124 184L142 159 96 205Z',
  'M85 160Q81 69 178 54Q269 59 277 140L270 233 251 236 249 126 231 152 218 126 198 150 187 126 171 151 151 128 133 149 123 130 108 240 89 236Z',
  'M83 159Q76 109 118 76L96 50 137 62 139 29 165 57 192 22 199 52 251 40 230 65 278 81 262 89 284 124 260 205 250 125 210 133 218 94 167 134 179 100 119 149 108 207Z',
  'M83 156Q75 94 128 69Q201 20 263 83Q298 123 271 191L262 247 241 220 249 118Q216 140 184 98Q157 151 111 157L101 246 80 222Z',
  'M82 152Q62 100 112 80Q125 36 178 54Q227 34 255 74Q299 91 280 150L264 209 250 130Q219 158 195 117Q169 158 138 122Q131 156 107 149L96 203Z',
  'M78 147Q77 89 130 64L163 32 175 63 207 45 202 67 270 69 243 88 283 109 263 205 247 132 220 171 211 114 175 159 168 110 121 145 99 206Z',
  'M79 165Q68 119 106 82L140 59 158 42 176 59 212 48 227 65 264 70 279 104 275 162 254 237 244 144 220 165 219 103 181 158 180 112 147 167 143 125 109 152 98 234Z',
  'M81 157Q71 101 126 76Q133 31 181 48Q236 30 264 75Q300 117 277 165L261 212 247 139Q223 148 208 115Q189 163 150 153Q145 178 104 190L100 218Z',
]
const outfitColors = ['#26354d', '#805541', '#32656e', '#53678a', '#574b49', '#405847', '#873d48', '#3d3555']
const backdrops = ['#e99c69', '#ffc479', '#a8a5ef', '#8cc6a7', '#d695bf']
const line = '#151522'
const faceShapes = [
  'M111 121Q126 87 183 88Q231 88 250 123L250 191Q240 232 182 256Q126 233 112 192Z',
  'M110 121Q126 87 183 88Q231 88 251 123L251 193Q248 219 222 237Q183 271 142 237Q113 218 110 193Z',
  'M111 121Q126 87 183 88Q231 88 250 123L250 202 219 237 183 253 144 238 111 202Z',
]
const mouthPaths = ['M175 221Q184 225 193 219', 'M174 222H191', 'M175 224Q182 218 192 222', 'M175 222Q185 226 194 216']
const browPaths = ['M121 164Q140 153 162 163', 'M121 166Q136 149 162 162', 'M121 162L162 160', 'M121 157Q137 159 162 167']
export function ElementIcon({ index, size = 24 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={elements[index][4]} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
}
export function Landscape({ index, color }) {
  const ridges = [
    'M0 246 47 215 74 233 108 182 149 211 206 167 244 225 281 183 320 219 360 188V360H0Z',
    'M0 230Q60 172 133 232Q213 149 360 208V360H0Z',
    'M0 258 43 177 58 243 119 225 190 247 228 194 252 245 300 219 360 248V360H0Z',
    'M0 239 55 198 83 227 138 147 173 209 216 169 275 226 319 177 360 205V360H0Z',
    'M0 241 29 153 84 161 98 221 145 221 160 185 231 181 238 212 318 208 337 170 360 169V360H0Z',
  ]
  return <g><path d={ridges[index]} fill={color} opacity=".26"/><path d="M0 302 35 274 76 297 142 253 188 298 248 258 297 282 360 238V400H0Z" fill="#151a2a" opacity=".84"/><path d="M0 319Q88 295 173 319T360 313M0 326Q102 303 164 326T360 322" fill="none" stroke={color} opacity=".3"/></g>
}
export function Portrait({ character: c, className }) {
  const id = useId().replace(/[^a-z0-9]/gi, '')
  const hair = appearance.hairColor[c.hairColor]
  const skin = appearance.skin[c.skin]
  const face = faceShapes[c.face ?? 0]
  const eye = appearance.eyeColor[c.eyeColor]
  const outfit = outfitColors[c.outfit]
  const village = villages[c.village][2]
  const aura = elements[c.primary][2]
  const moon = backdrops[c.backdrop]
  const eyeHeight = [12, 17, 11, 9, 7, 19][c.eyes]
  return <svg className={className} viewBox="0 0 360 390" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Original layered anime character portrait">
    <defs>
      <linearGradient id={id+'bg'} x2="0.8" y2="1"><stop stopColor="#101626"/><stop offset="1" stopColor={village} stopOpacity=".38"/></linearGradient>
      <linearGradient id={id+'hair'} x2=".6" y2="1"><stop stopColor={hair}/><stop offset="1" stopColor="#151522"/></linearGradient>
      <clipPath id={id+'face'}><path d={face}/></clipPath>
      <linearGradient id={id+'cloth'} x2=".8" y2="1"><stop stopColor={outfit}/><stop offset="1" stopColor="#111626"/></linearGradient>
      <pattern id={id+'grain'} width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 6 6 0" stroke="#fff" opacity=".075"/></pattern>
    </defs>
    <rect width="360" height="390" fill="#111726"/>
    <rect width="360" height="390" fill={`url(#${id}bg)`}/>
    <circle cx="176" cy="148" r="105" fill={moon} opacity=".79"/>
    <circle cx="176" cy="148" r="113" fill="none" stroke={moon} strokeWidth=".8" opacity=".55"/>
    <path d="M0 112H96M215 64H325M263 169H360M18 186H79M5 128H62" stroke={moon} opacity=".42" strokeWidth="2"/>
    <Landscape index={c.village} color={village}/>
    <rect width="360" height="390" fill={`url(#${id}grain)`}/>
    {c.aura && <g className="aura" style={{ '--chakra': aura }} fill="none" stroke={aura}><ellipse cx="180" cy="212" rx="155" ry="134" strokeDasharray={[ '12 8 2 16', '4 10', '28 11', '2 8', '16 16'][c.primary]} opacity=".56"/><ellipse cx="180" cy="212" rx="148" ry="126" opacity=".34"/>{Array.from({ length: 13 }, (_, i) => <circle key={i} cx={(i * 83 + 26) % 344} cy={(i * 59 + 45) % 360} r={i % 4 ? 1.6 : 3} fill={aura} className="mote" style={{ animationDelay: i * -.36 + 's' }}/>)}</g>}
    <g stroke={line} strokeWidth="2.5" strokeLinejoin="round">
      <path d={`M88 119Q86 54 180 56Q276 54 276 131L${c.hair % 3 === 0 ? '288 295 217 276 179 286 119 275 71 296' : c.hair % 3 === 1 ? '274 243 235 231 181 267 120 242 85 260' : '288 319 254 298 217 318 180 266 140 319 79 298'}Z`} fill={`url(#${id}hair)`}/>
      <path d="M155 239H204L215 272 280 292 328 390H31L80 291 145 270Z" fill={`url(#${id}cloth)`}/>
      <path d="M153 232H207L209 269 181 292 147 268Z" fill={skin}/>
      <path d="M152 247 205 242 208 262 165 281 148 267Z" fill="#5c3650" opacity=".36" stroke="none"/>
      <path d={c.outfit % 2 ? 'M146 267 179 292 210 265 239 279 188 385 146 357 113 285Z' : 'M146 267 180 293 211 267 239 279 202 339 183 326 158 346 116 279Z'} fill={outfit}/>
      <path d="M116 281 158 346 183 326 203 339 240 281M81 295 69 361 48 386M278 295 296 364 317 388M180 328V390" fill="none" stroke={village} strokeWidth="2" opacity=".7"/>
      {c.outfit > 3 && <path d="M76 312 118 300 134 327 90 345ZM285 312 243 300 229 327 273 345Z" fill={village} opacity=".55"/>}
      <path d="M109 175Q92 169 98 195Q100 213 120 209M249 175Q267 169 262 195Q259 213 240 209" fill={skin}/>
      <path d={face} fill={skin}/>
      <path d="M230 118 249 135 249 189Q240 229 182 254L167 245Q209 232 223 206Z" fill="#8c4558" opacity=".21" stroke="none" clipPath={`url(#${id}face)`}/>
      <path d={"M175 186 169 206 181 208" + mouthPaths[c.mouth ?? 0]} fill="none" stroke="#794d55" strokeWidth="1.6" strokeLinecap="round"/>
      {[0, 1].map(i => <g key={i} transform={i ? 'translate(360 0) scale(-1 1)' : undefined}>
        <path d={`M122 179Q142 ${179 - eyeHeight * 1.55} 164 180Q143 ${182 + eyeHeight / 2} 122 179Z`} fill="#f9e9e7"/>
        <ellipse cx="143" cy={178 - eyeHeight / 5} rx="6.4" ry={Math.min(7, eyeHeight / 2)} fill={eye} strokeWidth="1"/>
        <ellipse cx="143" cy={178 - eyeHeight / 5} rx="2.4" ry="3.5" fill={line} stroke="none"/><circle cx="145" cy={175 - eyeHeight / 5} r="1.5" fill="white" stroke="none"/>
        <path d={browPaths[c.brows ?? 0]} fill="none" stroke={hair} strokeWidth="3"/>
      </g>)}
      {c.headband !== 5 && <g transform={c.headband === 1 ? 'translate(0 10)' : c.headband === 2 ? 'rotate(-8 180 136)' : undefined}>
        <path d="M103 128Q180 109 258 130L254 149Q183 133 107 152Z" fill={c.headband === 4 ? village : '#303a53'}/>
        {c.headband !== 4 && <><path d="M151 125Q182 120 214 126L211 145Q183 141 153 147Z" fill={c.headband === 3 ? '#d6ae63' : '#a7aaba'}/>
        <path d="M177 137Q170 130 182 129Q193 130 184 136L178 140" fill="none" strokeWidth="1.5"/></>}
      </g>}
      <path d={fronts[c.hair]} fill={`url(#${id}hair)`}/>
      <path d="M103 119Q127 83 165 77M132 113Q151 92 178 83M192 71Q222 70 240 92" fill="none" stroke="#f2dbf8" opacity=".24" strokeWidth="1.5" strokeLinecap="round"/>
      {c.accessory === 1 && <path d="M108 198 101 214 108 222 115 214Z" fill="#eeca83"/>}
      {c.accessory === 2 && <path d="M133 250Q184 271 224 248L232 268 198 290 113 266 25 301 83 263Z" fill={village}/>}
      {c.accessory === 3 && <path d="M123 190 145 195 125 199M237 190 215 195 235 199" fill={aura} stroke="none"/>}
      {c.accessory === 4 && <path d="M118 169H163V187H121ZM197 169H243L239 187H197ZM163 176H197" fill="#c1c8eb40"/>}
      {c.accessory === 5 && <path d="M174 276 185 277 189 292 179 302 170 291Z" fill="#ead0a0"/>}
      {c.accessory === 6 && <path d="M115 199 177 181 247 197Q232 236 181 254Q135 234 115 199Z" fill={outfit}/>}
      {c.accessory === 7 && <path d="M214 87 247 101M211 94 244 108" stroke="#ffd58e" strokeWidth="4"/>}
    </g>
  </svg>
}

export function Radar({ points }) {
  const point = (i, value) => {
    const angle = i * Math.PI / 3 - Math.PI / 2
    return [120 + Math.cos(angle) * value * 6.4, 99 + Math.sin(angle) * value * 6.4]
  }
  const polygon = values => values.map((value, i) => point(i, value).join(',')).join(' ')
  return <svg viewBox="0 0 240 195" className="radar" role="img" aria-label={stats.map((stat, i) => `${stat} ${points[i]} of 10`).join(', ')}>
    {[2,4,6,8,10].map(value => <polygon key={value} points={polygon(stats.map(() => value))} fill="none" stroke="#909eb1" opacity=".3"/>)}
    {stats.map((stat, i) => {
      const [x, y] = point(i, 10)
      const [tx, ty] = point(i, 12.7)
      return <g key={stat}><path d={`M120 99L${x} ${y}`} stroke="#909eb1" opacity=".32"/><text x={tx} y={ty} fill="currentColor" fontSize="9" textAnchor="middle" dominantBaseline="central">{stat}</text></g>
    })}
    <polygon points={polygon(points)} fill="#ff8738" fillOpacity=".35" stroke="#ff9a58" strokeWidth="2"/>
  </svg>
}
