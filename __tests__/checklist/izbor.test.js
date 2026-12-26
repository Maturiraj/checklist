import { expect, it } from 'vitest'
import { ALL_SUBJECTS, CHECKLIST_DATA, SUBJECT_GROUPS } from '@/app/checklist/data'
import { nazivPredmeta, postaviRazinu, promijeniPredmet, razinaPredmeta, samoPredmeti, zapisIzPlana } from '@/app/checklist/izbor'
import { DISCERE_SUBJECTS } from '@/lib/discere/subject-registry'

it('popis predmeta dolazi iz zajedničkog registra', () => {
  expect(ALL_SUBJECTS.map(s => s.id)).toEqual(DISCERE_SUBJECTS.map(s => s.id))
  expect(ALL_SUBJECTS.every(s => SUBJECT_GROUPS.includes(s.group))).toBe(true)
  const poznati = new Set(ALL_SUBJECTS.map(s => s.id))
  for (const stavka of CHECKLIST_DATA.flatMap(k => k.stavke)) for (const id of stavka.subjects ?? []) expect(poznati.has(id)).toBe(true)
})

it('razina se mijenja bez gubitka drugih predmeta i nestaje s predmetom', () => {
  let zapis = promijeniPredmet(['hrv', 'kem'], 'mat')
  zapis = postaviRazinu(postaviRazinu(zapis, 'mat', 'A'), 'mat', 'B')
  expect(zapis).toEqual(['hrv', 'kem', 'mat', 'mat:B'])
  expect(samoPredmeti(zapis)).toEqual(['hrv', 'kem', 'mat'])
  expect(nazivPredmeta(zapis, 'mat')).toBe('Matematika B')
  expect(promijeniPredmet(zapis, 'mat')).toEqual(['hrv', 'kem'])
})

it('zapis bez razina ostaje valjan', () => {
  expect(samoPredmeti(['hrv', 'mat'])).toEqual(['hrv', 'mat'])
  expect(razinaPredmeta(['hrv', 'mat'], 'mat')).toBeNull()
})

it('čita predmete iz plana, i starijeg i novog', () => {
  expect(zapisIzPlana([{ id: 'matb' }, { id: 'eng_a' }, { id: 'nje', razina: 'A' }, { id: 'kem' }]))
    .toEqual(['mat', 'mat:B', 'eng', 'eng:A', 'nje', 'nje:A', 'kem'])
  expect(zapisIzPlana(null)).toEqual([])
})
