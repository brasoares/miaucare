// Funções utilitárias de datas.
// O parse manual (ano, mês, dia) cria a data no fuso local e evita o
// clássico erro de "um dia a menos" ao formatar datas ISO no Brasil.

export function parseDate(iso) {
  const [year, month, day] = iso.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function formatDate(iso) {
  if (!iso) return ''
  return parseDate(iso).toLocaleDateString('pt-BR')
}

// Data de hoje em formato ISO (AAAA-MM-DD), no fuso local
export function todayISO() {
  const now = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}

// Quantos dias faltam (negativo se a data já passou)
export function daysUntil(iso) {
  const today = parseDate(todayISO())
  return Math.round((parseDate(iso) - today) / 86400000)
}

// Idade aproximada a partir da data de nascimento
export function getAge(birthISO) {
  const birth = parseDate(birthISO)
  const now = new Date()
  let months =
    (now.getFullYear() - birth.getFullYear()) * 12 +
    (now.getMonth() - birth.getMonth())
  if (now.getDate() < birth.getDate()) months--
  if (months < 1) return 'recém-nascido'
  if (months < 12) return `${months} ${months === 1 ? 'mês' : 'meses'}`
  const years = Math.floor(months / 12)
  return `${years} ${years === 1 ? 'ano' : 'anos'}`
}
