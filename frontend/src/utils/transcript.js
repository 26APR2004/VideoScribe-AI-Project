export const SAMPLE_TRANSCRIPT = [
  {
    id: 's1',
    start: 0,
    end: 5,
    text: 'Welcome to VideoScribe AI. This sample transcript shows how playback syncing works.',
  },
  {
    id: 's2',
    start: 5,
    end: 12,
    text: 'Click any timestamp on the left to jump straight to that moment in the video.',
  },
  {
    id: 's3',
    start: 12,
    end: 20,
    text: 'Use the search bar above to find specific words or topics inside the transcript.',
  },
  {
    id: 's4',
    start: 20,
    end: 28,
    text: 'Once connected, Gemini AI will generate a summary, key points, and MCQ practice questions.',
  },
  {
    id: 's5',
    start: 28,
    end: 36,
    text: 'Real transcripts will replace this preview text automatically when the backend is ready.',
  },
]

export const SAMPLE_SUMMARY =
  'Sample preview: This video introduces the VideoScribe AI workflow, showing how timestamped lines sync with playback, how keyword search locates exact spoken moments, and how Gemini AI turns the transcript into study-ready notes including summaries, key points, and practice MCQs.'

export const SAMPLE_KEY_POINTS = [
  {
    id: 'kp1',
    time: 0,
    text: 'Sample playback syncing highlights each line automatically as the video plays.',
  },
  {
    id: 'kp2',
    time: 5,
    text: 'Clicking any timestamp jumps the video directly to that second.',
  },
  {
    id: 'kp3',
    time: 12,
    text: 'Built-in search filters lines instantly to find topics inside long videos.',
  },
  {
    id: 'kp4',
    time: 20,
    text: 'Gemini AI powers Summary, Key Points, and MCQ generation once the backend is connected.',
  },
]

export const SAMPLE_MCQS = [
  {
    id: 'q1',
    question: 'What happens when you click a timestamp in the Timestamps panel?',
    options: [
      'It deletes the video from Recents',
      'It jumps playback straight to that moment',
      'It logs the user out',
      'It translates the video automatically',
    ],
    answerIndex: 1,
  },
  {
    id: 'q2',
    question: 'Which backend component generates summaries, key points, and MCQs?',
    options: ['FFmpeg', 'MySQL', 'Gemini API', 'Vite'],
    answerIndex: 2,
  },
  {
    id: 'q3',
    question: 'Which tool is used in VideoScribe AI to create timestamped transcripts?',
    options: ['Faster-Whisper', 'React Router', 'Tailwind CSS', 'ESLint'],
    answerIndex: 0,
  },
]

export function formatTimestamp(seconds) {
  const total = Math.max(0, Math.floor(seconds || 0))
  const hrs = Math.floor(total / 3600)
  const mins = Math.floor((total % 3600) / 60)
  const secs = total % 60
  const pad = (n) => String(n).padStart(2, '0')
  return hrs > 0 ? `${hrs}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`
}
