import { expect, it } from 'vitest'
import { CHECKLIST_DATA, MATURA_DATE, MATURA_GODINA } from '@/app/checklist/data'
import kalendar from '@/content/termini/matura-2027.json'

const stavke = CHECKLIST_DATA.flatMap(k => k.stavke)
const rok = kalendar.sessions.prvi

it('svaki rok postoji u službenom kalendaru', () => {
  const sluzbeni = Object.values(rok).flat()
  const rokovi = stavke.map(s => s.deadline).filter(Boolean)
  expect(rokovi).toHaveLength(3)
  for (const datum of rokovi) expect(sluzbeni).toContain(datum)
  expect(stavke.find(s => s.id === 'c01').deadline).toBe(rok.registration[1])
  expect(stavke.find(s => s.id === 'c41').deadline).toBe(rok.objectionDeadline)
})

it('tekst nosi isti datum kao rok, bez prošle godine', () => {
  expect(stavke.find(s => s.id === 'c40').tekst).toContain('7. srpnja 2027.')
  expect(JSON.stringify(stavke)).not.toContain('2026')
})

it('odbrojavanje ide do prvog dana ljetnog roka', () => {
  const [godina, mjesec, dan] = rok.exams[0].split('-').map(Number)
  expect(MATURA_DATE).toEqual(new Date(godina, mjesec - 1, dan))
  expect(MATURA_GODINA).toBe(godina)
})
