import { useState } from 'react'
import { Trophy } from 'lucide-react'
import { useLab } from './store'

const levels = ['Academy Student', 'Genin', 'Chunin', 'Jonin']
const questions = [
  ['What is Naruto’s family name?', 'Uzumaki', 'Nara', 'Inuzuka', 'Senju'],
  ['Which village is Naruto’s home?', 'Hidden Leaf', 'Hidden Mist', 'Hidden Sand', 'Hidden Stone'],
  ['Who initially leads Team 7?', 'Kakashi', 'Iruka', 'Asuma', 'Guy'],
  ['What is Naruto’s favorite meal?', 'Ramen', 'Dumplings', 'Curry', 'Soba'],
  ['Which animal is Kurama associated with?', 'Fox', 'Hawk', 'Wolf', 'Badger'],
  ['What is Sakura’s family name?', 'Haruno', 'Hyuga', 'Yamanaka', 'Sarutobi'],
  ['Which character travels with Akamaru?', 'Kiba', 'Shino', 'Neji', 'Lee'],
  ['Which village does Gaara represent?', 'Hidden Sand', 'Hidden Cloud', 'Hidden Stone', 'Hidden Mist'],
  ['Which clan is known for the Byakugan?', 'Hyuga', 'Uchiha', 'Aburame', 'Akimichi'],
  ['What is the title of the Hidden Leaf leader?', 'Hokage', 'Kazekage', 'Mizukage', 'Raikage'],
  ['Which character is Shikamaru’s mentor?', 'Asuma', 'Kakashi', 'Yamato', 'Jiraiya'],
  ['Which character belongs to the Aburame clan?', 'Shino', 'Choji', 'Sai', 'Kankuro'],
  ['Who serves as the Fifth Hokage?', 'Tsunade', 'Kurenai', 'Shizune', 'Temari'],
  ['Which creature is Gamabunta?', 'Toad', 'Snake', 'Slug', 'Turtle'],
  ['Which art form is used by the character Sai?', 'Ink painting', 'Wood carving', 'Origami', 'Pottery'],
  ['Which village is led by a Tsuchikage?', 'Hidden Stone', 'Hidden Cloud', 'Hidden Leaf', 'Hidden Mist'],
  ['Who is the first Hokage?', 'Hashirama Senju', 'Tobirama Senju', 'Hiruzen Sarutobi', 'Minato Namikaze'],
  ['Which character is Gaara’s sister?', 'Temari', 'Tenten', 'Ino', 'Anko'],
  ['What is the name of the eight-tailed beast?', 'Gyuki', 'Kurama', 'Shukaku', 'Matatabi'],
  ['Which elder toad helps Naruto learn Sage Mode?', 'Fukasaku', 'Katsuyu', 'Pakkun', 'Manda'],
  ['What is the name of Naruto’s mother?', 'Kushina', 'Mikoto', 'Kurenai', 'Shizune'],
  ['Which character is associated with a paper flower?', 'Konan', 'Mei', 'Karin', 'Anko'],
  ['Who is the Second Hokage?', 'Tobirama Senju', 'Minato Namikaze', 'Hashirama Senju', 'Hiruzen Sarutobi'],
  ['Which character is known as the Copy Ninja?', 'Kakashi', 'Yamato', 'Obito', 'Iruka'],
]
function shuffled(items) {
  const result = [...items]
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1))
    ;[result[index], result[other]] = [result[other], result[index]]
  }
  return result
}
export const quizScore = (score, answer, correct) => score + Number(answer === correct)
export function Academy() {
  const [level, setLevel] = useState(0)
  const [round, setRound] = useState(null)
  const { store, change } = useLab()
  function start() {
    const items = shuffled(questions.slice(level * 6, level * 6 + 6)).slice(0, 5).map(([prompt, correct, ...wrong]) => ({ prompt, correct, options: shuffled([correct, ...wrong]) }))
    setRound({ items, index: 0, score: 0, selected: null })
  }
  function advance() {
    if (round.index === round.items.length - 1) {
      const previous = store.academy.scores[level] || 0
      change({ academy: { completed: true, scores: { ...store.academy.scores, [level]: Math.max(previous, round.score) } } }, 'Academy quiz completed.')
    }
    setRound({ ...round, index: round.index + 1, selected: null })
  }
  const question = round?.items[round.index]
  return <section className="page academy-page">
    <div className="page-head"><div><div className="eyebrow">学 · ACADEMY</div><h1>Shinobi Academy</h1><p>Test your knowledge of the fictional Naruto world.</p></div></div>
    <div className="panel controls">
      {!round && <><h2>Choose your rank</h2><div className="choice-grid">{levels.map((rank, index) => <button className="choice" key={rank} aria-pressed={level === index} onClick={() => setLevel(index)}><strong>{rank}</strong><span>Best score · {store.academy.scores[index] || 0} / 5</span></button>)}</div><button className="primary inline-action" onClick={start}>Start quiz</button></>}
      {question && <><div className="page-head"><span className="eyebrow">{levels[level]} · QUESTION {round.index + 1} / {round.items.length}</span><span>Score {round.score}</span></div><progress value={round.index + Number(round.selected !== null)} max={round.items.length} aria-label="Quiz progress"/><h2>{question.prompt}</h2><div className="choice-grid">{question.options.map(answer => <button key={answer} className="choice" disabled={round.selected !== null} aria-pressed={round.selected === answer} data-correct={round.selected !== null && answer === question.correct} onClick={() => setRound({ ...round, selected: answer, score: quizScore(round.score, answer, question.correct) })}>{answer}</button>)}</div>{round.selected !== null && <><p role="status">{round.selected === question.correct ? 'Correct.' : `Correct answer · ${question.correct}`}</p><button className="primary inline-action" onClick={advance}>{round.index === round.items.length - 1 ? 'View results' : 'Next question'}</button></>}</>}
      {round && !question && <div className="empty"><Trophy size={44}/><h2>{round.score === 5 ? 'Gold Scholar' : round.score >= 3 ? 'Silver Scholar' : 'Academy Graduate'}</h2><p>You scored {round.score} / {round.items.length}.</p><div className="actions"><button className="primary" onClick={start}>Restart quiz</button><button className="secondary" onClick={() => setRound(null)}>Choose difficulty</button></div></div>}
    </div>
  </section>
}
