// Učenikov izbor predmeta u checklist_config.subjects: šifre predmeta i, uz predmete
// s razinom, oznaka „mat:A“. Isti zapis pišu i čitaju plan učenja i /dashboard.
import { ALL_SUBJECTS } from './data'

const POZNATI = new Set(ALL_SUBJECTS.map(s => s.id))
const IZ_PLANA = { mat:['mat','A'], matb:['mat','B'], eng_a:['eng','A'], eng_b:['eng','B'] }

export const samoPredmeti = zapis => (zapis || []).filter(o => POZNATI.has(o))
export const razinaPredmeta = (zapis, id) => (zapis || []).find(o => String(o).startsWith(`${id}:`))?.slice(id.length + 1) ?? null

export function promijeniPredmet(zapis, id) {
  return zapis.includes(id) ? zapis.filter(o => o !== id && !String(o).startsWith(`${id}:`)) : [...zapis, id]
}

export function postaviRazinu(zapis, id, razina) {
  return [...zapis.filter(o => !String(o).startsWith(`${id}:`)), `${id}:${razina}`]
}

/** Predmeti spremljenog plana u isti zapis. Prazno kad plana nema. */
export function zapisIzPlana(predmeti) {
  const zapis = []
  for (const predmet of Array.isArray(predmeti) ? predmeti : []) {
    const [id, razina] = IZ_PLANA[predmet?.id] ?? [predmet?.id, predmet?.razina]
    if (!POZNATI.has(id) || zapis.includes(id)) continue
    zapis.push(id)
    if (razina) zapis.push(`${id}:${razina}`)
  }
  return zapis
}

export function nazivPredmeta(zapis, id) {
  const razina = razinaPredmeta(zapis, id)
  const naziv = ALL_SUBJECTS.find(s => s.id === id)?.label ?? id
  return razina ? `${naziv} ${razina}` : naziv
}
