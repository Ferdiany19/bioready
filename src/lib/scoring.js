export const checklistChoices = ['Ya', 'Tidak', 'Belum yakin']

export function scoreChecklist(items, answers) {
  const counts = { Ya: 0, Tidak: 0, 'Belum yakin': 0 }
  const modulesByDomain = new Map()

  for (const { id, domain, module } of items) {
    const answer = answers[id]
    if (!checklistChoices.includes(answer)) return null

    counts[answer]++
    if (answer !== 'Ya') {
      if (!modulesByDomain.has(domain)) modulesByDomain.set(domain, new Set())
      modulesByDomain.get(domain).add(module)
    }
  }

  return {
    counts,
    recommendations: Array.from(modulesByDomain, ([domain, modules]) => ({
      domain,
      modules: [...modules],
    })),
  }
}

export function scoreQuiz(items, answers) {
  if (!items.length || items.some(({ id, options }) => !Object.keys(options).includes(answers[id]))) {
    return null
  }

  const results = items.map((item) => ({
    ...item,
    selected: answers[item.id],
    correct: answers[item.id] === item.answer,
  }))
  const wrong = results.filter(({ correct }) => !correct)
  const total = items.length
  const correct = total - wrong.length
  const feedback = correct >= 7
    ? 'Pemahaman materi sangat baik.'
    : correct >= 5
      ? 'Pemahaman materi cukup baik.'
      : 'Disarankan mengulang materi.'

  return {
    correct,
    total,
    percentage: (correct / total) * 100,
    feedback,
    results,
    recommendations: [...new Set(wrong.map(({ module }) => module))],
  }
}
