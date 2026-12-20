import { useEffect, useRef, useState } from 'react'
import AnswerGroup from '../components/AnswerGroup.jsx'
import ArticlePage from '../components/ArticlePage.jsx'
import AssessmentStepActions from '../components/AssessmentStepActions.jsx'
import AssessmentStepper from '../components/AssessmentStepper.jsx'
import Callout from '../components/Callout.jsx'
import QuizLearningRecommendations from '../components/QuizLearningRecommendations.jsx'
import { quiz } from '../data/quiz.js'
import { scoreQuiz } from '../lib/scoring.js'

const percentageFormat = new Intl.NumberFormat('id-ID', { style: 'percent', maximumFractionDigits: 1 })
const resetClass = 'min-h-11 rounded-lg bg-brand-navy px-4 py-2 font-semibold text-white hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy'

export default function Quiz({ title }) {
  const [answers, setAnswers] = useState({})
  const [step, setStep] = useState(0)
  const [result, setResult] = useState(null)
  const resultHeading = useRef(null)
  const form = useRef(null)
  const stepHeading = useRef(null)
  const previousStep = useRef(step)
  const { id, question, options } = quiz[step]
  const completed = quiz.map((item) => Object.hasOwn(item.options, answers[item.id]))
  const answered = completed.filter(Boolean).length
  const isLastStep = step === quiz.length - 1
  const canContinue = isLastStep ? answered === quiz.length : completed[step]

  useEffect(() => {
    if (result) {
      resultHeading.current.focus({ preventScroll: true })
      resultHeading.current.scrollIntoView({ block: 'start' })
    } else if (previousStep.current !== step) {
      stepHeading.current.focus({ preventScroll: true })
      form.current.scrollIntoView({ block: 'start' })
    }
    previousStep.current = step
  }, [result, step])

  function continueQuiz(event) {
    event.preventDefault()
    if (!canContinue) return

    if (isLastStep) {
      setResult(scoreQuiz(quiz, answers))
    } else {
      setStep(step + 1)
    }
  }

  function resetQuiz() {
    setStep(0)
    setAnswers({})
    setResult(null)
  }

  return (
    <ArticlePage title={title}>
      <div className="space-y-4">
        <p>Uji pemahaman Anda tentang bahaya biologis! Jawablah pertanyaan berikut untuk mengulang materi yang telah dipelajari. Setelah menyelesaikan kuis, pengguna akan memperoleh skor dan pembahasan jawaban.</p>
        <Callout>
          <p>Interpretasi skor hanya untuk pembelajaran, bukan penilaian kompetensi klinis atau penentuan kelayakan bekerja.</p>
        </Callout>
      </div>

      {result ? (
        <section aria-labelledby="hasil-kuis" className="space-y-6 motion-safe:animate-assessment-enter">
          <div className="space-y-2 rounded-xl border border-teal-200 bg-teal-50 p-4 sm:p-6">
            <h2
              id="hasil-kuis"
              ref={resultHeading}
              tabIndex={-1}
              className="scroll-mt-20 rounded-sm text-2xl font-semibold text-brand-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy xl:scroll-mt-24"
            >
              Hasil kuis
            </h2>
            <p className="text-xl font-semibold text-brand-navy">
              {result.correct}/{result.total} benar ({percentageFormat.format(result.percentage / 100)})
            </p>
            <p>{result.feedback}</p>
          </div>
          <QuizLearningRecommendations result={result} />
          <details className="group rounded-xl border border-slate-200 bg-white">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-3 text-lg font-semibold text-brand-navy hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy sm:px-5 [&::-webkit-details-marker]:hidden">
              <span>Kunci jawaban dan pembahasan</span>
              <svg
                aria-hidden="true"
                className="size-6 shrink-0 text-teal-700 group-open:rotate-180 motion-safe:transition-transform"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>
            <ol className="list-none! space-y-3 border-t border-slate-200 p-4 sm:p-5">
              {result.results.map(({ id, question, options, answer, explanation, selected, correct }) => (
                <li key={id} className={`space-y-2 rounded-xl border p-4 sm:p-5 ${correct ? 'border-emerald-200 bg-emerald-50' : 'border-red-200 bg-red-50'}`}>
                  <h4 className="font-semibold text-brand-navy">{id}. {question}</h4>
                  <p className={correct ? 'text-emerald-800' : 'text-red-800'}>
                    Jawaban Anda: {selected}. {options[selected]} <strong>({correct ? 'Benar' : 'Salah'})</strong>
                  </p>
                  {!correct && <p className="font-medium text-emerald-800">Jawaban benar: {answer}. {options[answer]}</p>}
                  <p>Pembahasan: {explanation}</p>
                </li>
              ))}
            </ol>
          </details>
          <button type="button" className={resetClass} onClick={resetQuiz}>Ulangi Kuis</button>
        </section>
      ) : (
        <form ref={form} onSubmit={continueQuiz} aria-labelledby="quiz-question" className="scroll-mt-20 space-y-4 xl:scroll-mt-24">
          <AssessmentStepper id="quiz-step" step={step} completed={completed} answered={answered} total={quiz.length} />
          <div key={id} className="space-y-3 motion-safe:animate-assessment-enter">
            <h2
              id="quiz-question"
              ref={stepHeading}
              tabIndex={-1}
              aria-describedby="quiz-step"
              className="rounded-sm text-xl font-semibold text-brand-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy"
            >
              {question}
            </h2>
            <AnswerGroup
              name={`quiz-${id}`}
              labelledBy="quiz-question"
              options={Object.entries(options).map(([key, label]) => [key, `${key}. ${label}`])}
              value={answers[id]}
              onAnswer={(value) => setAnswers((previous) => ({ ...previous, [id]: value }))}
            />
          </div>
          <AssessmentStepActions onBack={step > 0 ? () => setStep(step - 1) : undefined} canContinue={canContinue}>
            {isLastStep ? 'Lihat hasil kuis' : 'Lanjut'}
          </AssessmentStepActions>
        </form>
      )}
    </ArticlePage>
  )
}
