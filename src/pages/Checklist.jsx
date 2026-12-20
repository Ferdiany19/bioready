import { useEffect, useRef, useState } from 'react'
import AnswerGroup from '../components/AnswerGroup.jsx'
import ArticlePage from '../components/ArticlePage.jsx'
import AssessmentStepActions from '../components/AssessmentStepActions.jsx'
import AssessmentStepper from '../components/AssessmentStepper.jsx'
import LearningLinks from '../components/LearningLinks.jsx'
import { checklist } from '../data/checklist.js'
import { checklistChoices, scoreChecklist } from '../lib/scoring.js'

const options = checklistChoices.map((choice) => [choice, choice])
const groups = Array.from(new Set(checklist.map(({ domain }) => domain)), (domain) => ({
  domain,
  items: checklist.filter((item) => item.domain === domain),
}))

export default function Checklist({ title }) {
  const [answers, setAnswers] = useState({})
  const [step, setStep] = useState(0)
  const [result, setResult] = useState(null)
  const form = useRef(null)
  const stepHeading = useRef(null)
  const previousStep = useRef(step)
  const resultHeading = useRef(null)
  const { domain, items } = groups[step]
  const isLastStep = step === groups.length - 1
  const answered = Object.keys(answers).length
  const completed = groups.map(({ items }) => items.every(({ id }) => checklistChoices.includes(answers[id])))
  const canContinue = isLastStep
    ? answered === checklist.length
    : completed[step]

  useEffect(() => {
    if (previousStep.current !== step) {
      previousStep.current = step
      stepHeading.current.focus({ preventScroll: true })
      form.current.scrollIntoView({ block: 'start' })
    }
  }, [step])

  useEffect(() => {
    if (result) {
      resultHeading.current.focus({ preventScroll: true })
      resultHeading.current.scrollIntoView({ block: 'start' })
    }
  }, [result])

  function recordAnswer(id, value) {
    setAnswers((previous) => ({ ...previous, [id]: value }))
    setResult(null)
  }

  function continueChecklist(event) {
    event.preventDefault()
    if (!canContinue) return

    if (isLastStep) {
      setResult(scoreChecklist(checklist, answers))
    } else {
      setStep(step + 1)
    }
  }

  function goBack() {
    setResult(null)
    setStep(step - 1)
  }

  return (
    <ArticlePage title={title}>
      {step === 0 && (
        <div className="space-y-4">
          <p>Seberapa siap Anda menghadapi bahaya biologis di tempat kerja? Gunakan checklist berikut untuk mengevaluasi pemahaman dan kesiapan Anda dalam menghadapi potensi pajanan bahaya biologis.</p>
          <p>Jawablah berdasarkan kondisi dan pengalaman Anda selama bekerja di fasilitas pelayanan kesehatan.</p>
          <aside aria-labelledby="checklist-instructions" className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
            <h2 id="checklist-instructions" className="text-sm font-semibold text-brand-navy">
              Pilih satu jawaban untuk setiap pernyataan
            </h2>
            <ul className="flex flex-wrap items-center gap-2 text-sm font-medium">
              <li className="inline-flex items-center gap-1.5 rounded-lg bg-teal-50 px-2.5 py-1.5 text-teal-800">
                <span aria-hidden="true" className="font-bold">✓</span>
                Ya
              </li>
              <li className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1.5 text-slate-700">
                <span aria-hidden="true" className="font-bold">−</span>
                Tidak
              </li>
              <li className="inline-flex items-center gap-1.5 rounded-lg bg-amber-50 px-2.5 py-1.5 text-amber-900">
                <span aria-hidden="true" className="font-bold">?</span>
                Belum yakin
              </li>
            </ul>
            <p className="border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
              Checklist ini untuk refleksi edukatif. Hasil tidak digunakan untuk menilai kompetensi klinis atau kelayakan bekerja. Instrumen ini tidak otomatis tervalidasi untuk penelitian.
            </p>
          </aside>
        </div>
      )}

      <form
        ref={form}
        onSubmit={continueChecklist}
        aria-labelledby="checklist-domain"
        className="scroll-mt-20 space-y-4 xl:scroll-mt-24"
      >
        <AssessmentStepper id="checklist-step" step={step} completed={completed} answered={answered} total={checklist.length} />
        <div key={domain} className="space-y-4 motion-safe:animate-assessment-enter">
          <h2
            id="checklist-domain"
            ref={stepHeading}
            tabIndex={-1}
            aria-describedby="checklist-step"
            className="rounded-sm text-xl font-semibold text-brand-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy"
          >
            {domain}
          </h2>
          {items.map(({ id, statement }) => (
            <AnswerGroup
              key={id}
              name={`checklist-${id}`}
              prompt={`${id}. ${statement}`}
              options={options}
              value={answers[id]}
              onAnswer={(value) => recordAnswer(id, value)}
              compact
            />
          ))}
        </div>
        <AssessmentStepActions onBack={step > 0 ? goBack : undefined} canContinue={canContinue}>
          {isLastStep ? 'Lihat hasil checklist' : 'Lanjut'}
        </AssessmentStepActions>
      </form>

      {result && (
        <section aria-labelledby="hasil-checklist" className="space-y-5 rounded-xl border border-teal-200 bg-teal-50/60 p-4 motion-safe:animate-assessment-enter sm:p-6">
          <h2
            id="hasil-checklist"
            ref={resultHeading}
            tabIndex={-1}
            className="scroll-mt-20 rounded-sm text-2xl font-semibold text-brand-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy xl:scroll-mt-24"
          >
            Ringkasan jawaban
          </h2>
          <dl className="grid gap-2 min-[380px]:grid-cols-3">
            {checklistChoices.map((choice) => (
              <div key={choice} className="rounded-lg border border-teal-100 bg-white p-3">
                <dt className="text-sm font-medium text-slate-700">{choice}</dt>
                <dd className="text-2xl font-semibold text-brand-navy">{result.counts[choice]}</dd>
              </div>
            ))}
          </dl>
          {result.recommendations.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-brand-navy">Rekomendasi edukasi berdasarkan jawaban</h3>
              {result.recommendations.map(({ domain, modules }) => (
                <div key={domain}>
                  <h4 className="font-semibold text-brand-navy">{domain}</h4>
                  <LearningLinks modules={modules} checklist />
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </ArticlePage>
  )
}
