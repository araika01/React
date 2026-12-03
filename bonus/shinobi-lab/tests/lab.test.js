import { describe, expect, it } from 'vitest'
import { allocate, appearance, archetype, defaults, randomAppearance, randomPoints, recommend, story, total } from '../src/data'
import { quizScore } from '../src/academy'
import { unlocked } from '../src/store'

describe('attribute allocation', () => {
  it('caps the total and each attribute', () => {
    expect(allocate(defaults.points, 0, 10)).toEqual(defaults.points)
    expect(allocate([0, 0, 0, 0, 0, 0], 0, 14)[0]).toBe(10)
    expect(allocate(defaults.points, 1, -7)[1]).toBe(0)
  })
  it('generates valid 30-point builds', () => {
    for (let i = 0; i < 100; i++) {
      const points = randomPoints()
      expect(total(points)).toBe(30)
      expect(points.every(point => Number.isInteger(point) && point >= 0 && point <= 10)).toBe(true)
    }
  })
  it('assigns balanced and specialist archetypes', () => {
    expect(archetype(defaults.points)).toBe('The Balanced Shinobi')
    expect(archetype([2, 5, 9, 4, 5, 5])).toBe('The Illusionist')
  })
})

describe('creator and Academy rules', () => {
  it('generates appearance indices inside each option list', () => {
    for (const [key, index] of Object.entries(randomAppearance())) {
      expect(index).toBeGreaterThanOrEqual(0)
      expect(index).toBeLessThan(appearance[key].length)
    }
  })
  it('uses character choices in procedural biographies', () => {
    const result = story({ ...defaults, first: 'Mio', last: 'Hoshino', village: 2, clan: 'Moonrise', motto: 'Follow the tide.' })
    for (const text of ['Mio Hoshino', 'Kirigakure', 'Moonrise', 'fire', 'protecting friends', 'Follow the tide.']) {
      expect(result).toContain(text)
    }
  })
  it('counts affinity votes and Academy answers', () => {
    expect(recommend([4, 1, 4, 1, 4])).toBe(4)
    expect(quizScore(3, 'Leaf', 'Leaf')).toBe(4)
    expect(quizScore(3, 'Cloud', 'Leaf')).toBe(3)
  })
})

describe('achievements', () => {
  it('persists earned badges after a record is removed', () => {
    expect(unlocked({ roster: [], clans: [], academy: { completed: false }, badges: ['first'] })).toEqual(['first'])
  })
  it('unlocks Legendary Creator after the seven core achievements', () => {
    const roster = Array.from({ length: 5 }, (_, index) => ({ ...defaults, primary: index, village: index }))
    expect(unlocked({ roster, clans: [{}], academy: { completed: true }, badges: [] })).toHaveLength(8)
  })
})
