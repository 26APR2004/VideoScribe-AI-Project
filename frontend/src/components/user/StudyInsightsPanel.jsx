import { useState } from 'react'
import { CheckIcon, SparklesIcon } from '../Icons.jsx'
import {
  formatTimestamp,
  SAMPLE_KEY_POINTS,
  SAMPLE_MCQS,
  SAMPLE_SUMMARY,
} from '../../utils/transcript.js'

const TABS = [
  { id: 'summary', label: 'Summary' },
  { id: 'keypoints', label: 'Key Points' },
  { id: 'mcq', label: 'MCQ' },
]

export default function StudyInsightsPanel({ hasVideo, onSeek }) {
  const [activeTab, setActiveTab] = useState('summary')
  const [showSample, setShowSample] = useState(false)
  const [selectedAnswers, setSelectedAnswers] = useState({})

  const handleSelectOption = (questionId, optionIndex) => {
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIndex }))
  }

  const answeredCount = Object.keys(selectedAnswers).length
  const correctCount = SAMPLE_MCQS.filter(
    (q) => selectedAnswers[q.id] === q.answerIndex,
  ).length

  return (
    <section className="overflow-hidden rounded-3xl border border-white/80 bg-white/80 shadow-lg shadow-purple-200/35 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/75 dark:shadow-black/35">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#3d2142]/10 px-5 py-3.5 dark:border-slate-800">
        <div
          role="tablist"
          aria-label="Video insights"
          className="inline-flex flex-wrap gap-1 rounded-full border border-[#3d2142]/15 bg-[#f5f0f8] p-1 dark:border-slate-700 dark:bg-slate-800"
        >
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                activeTab === tab.id
                  ? 'bg-[#3d2142] text-white shadow-sm dark:bg-violet-600'
                  : 'text-[#3d2142]/75 hover:text-[#3d2142] dark:text-neutral-300 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            setShowSample((prev) => !prev)
            if (showSample) setSelectedAnswers({})
          }}
          className="cursor-pointer rounded-full border border-[#3d2142]/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#3d2142] transition hover:border-violet-400 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:border-violet-400"
        >
          {showSample ? 'Hide sample preview' : 'Load sample preview'}
        </button>
      </div>

      <div className="p-5 sm:p-6">
        {!showSample ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-violet-300/70 bg-violet-50/40 px-5 py-8 text-center dark:border-violet-500/25 dark:bg-violet-500/5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300">
              <SparklesIcon className="h-5 w-5" />
            </span>
            <p className="mt-3 text-sm font-semibold">
              {activeTab === 'summary' && 'Summary not generated yet'}
              {activeTab === 'keypoints' && 'Key points not generated yet'}
              {activeTab === 'mcq' && 'MCQs not generated yet'}
            </p>
            <p className="mt-1 max-w-md text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
              {hasVideo
                ? 'Connect the FastAPI + Gemini backend to auto-generate this from your video, or preview with sample data.'
                : 'Load a video above (and connect Gemini AI backend) to generate real results, or click "Load sample preview".'}
            </p>
          </div>
        ) : (
          <>
            {activeTab === 'summary' && (
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-violet-600 dark:text-violet-300">
                  Summary (Sample Preview)
                </p>
                <p className="text-sm leading-relaxed text-[#3d2142] dark:text-neutral-200">
                  {SAMPLE_SUMMARY}
                </p>
              </div>
            )}

            {activeTab === 'keypoints' && (
              <div className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-violet-600 dark:text-violet-300">
                  Key Points (Sample Preview)
                </p>
                <ul className="space-y-2">
                  {SAMPLE_KEY_POINTS.map((point) => (
                    <li
                      key={point.id}
                      className="flex items-start gap-2.5 rounded-xl border border-[#3d2142]/10 bg-[#faf7fc] px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950/60"
                    >
                      <button
                        type="button"
                        onClick={() => onSeek(point.time)}
                        className="mt-0.5 shrink-0 cursor-pointer rounded-md bg-violet-100 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-violet-700 transition hover:bg-violet-600 hover:text-white dark:bg-violet-500/20 dark:text-violet-300"
                      >
                        {formatTimestamp(point.time)}
                      </button>
                      <span className="text-sm leading-relaxed">{point.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'mcq' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-violet-600 dark:text-violet-300">
                    Practice MCQs (Sample Preview)
                  </p>
                  <div className="flex items-center gap-3 text-xs font-semibold">
                    <span className="text-neutral-600 dark:text-neutral-300">
                      Score: {correctCount}/{SAMPLE_MCQS.length}
                      {answeredCount > 0 ? ` (${answeredCount} answered)` : ''}
                    </span>
                    {answeredCount > 0 && (
                      <button
                        type="button"
                        onClick={() => setSelectedAnswers({})}
                        className="cursor-pointer text-violet-600 hover:underline dark:text-violet-300"
                      >
                        Reset
                      </button>
                    )}
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  {SAMPLE_MCQS.map((item, qIndex) => {
                    const chosen = selectedAnswers[item.id]
                    const isAnswered = chosen !== undefined

                    return (
                      <article
                        key={item.id}
                        className="flex flex-col justify-between rounded-2xl border border-[#3d2142]/10 bg-[#faf7fc] p-4 dark:border-slate-800 dark:bg-slate-950/60"
                      >
                        <p className="text-sm font-bold leading-snug">
                          {qIndex + 1}. {item.question}
                        </p>

                        <div className="mt-3 space-y-2">
                          {item.options.map((option, optIndex) => {
                            const isCorrect = optIndex === item.answerIndex
                            const isPicked = optIndex === chosen

                            let style =
                              'border-[#3d2142]/15 bg-white text-[#3d2142] hover:border-violet-400 dark:border-slate-700 dark:bg-slate-900 dark:text-neutral-200 dark:hover:border-violet-400'
                            if (isAnswered && isCorrect) {
                              style =
                                'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-200'
                            } else if (isPicked && !isCorrect) {
                              style =
                                'border-rose-500 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-200'
                            }

                            return (
                              <button
                                key={option}
                                type="button"
                                onClick={() => handleSelectOption(item.id, optIndex)}
                                className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-xs font-medium transition ${style}`}
                              >
                                <span>{option}</span>
                                {isAnswered && isCorrect && (
                                  <CheckIcon className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-300" />
                                )}
                              </button>
                            )
                          })}
                        </div>
                      </article>
                    )
                  })}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  )
}
