'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, CircleHelp, Clock3, RotateCcw, Sparkles } from 'lucide-react';
import { AppLayout } from '@/components/app-layout';
import { useApp } from '@/components/app-provider';

const questions = [
  { id:'algebra-001', topic:'Mathematics · Algebra', q:'Solve for x: 3x + 7 = 22', options:['x = 3','x = 5','x = 7','x = 9'] },
  { id:'biology-001', topic:'Science · Biology', q:'Which organelle is primarily responsible for releasing energy during cellular respiration?', options:['Nucleus','Ribosome','Mitochondrion','Cell membrane'] },
  { id:'english-001', topic:'English · Language', q:'Which sentence uses a semicolon correctly?', options:['I studied hard; and I passed.','The test was difficult; I stayed calm.','Because it rained; we stayed inside.','She; finished the assignment.'] },
  { id:'geography-001', topic:'Geography · Environment', q:'What is the term for the long-term average pattern of weather in a place?', options:['Forecast','Climate','Season','Weather event'] }
];

export default function PracticePage() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const [correct, setCorrect] = useState(0);
  const [xpEarned, setXpEarned] = useState(0);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [explanation, setExplanation] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState('');
  const { completeQuestion } = useApp();
  const q = questions[index];

  const choose = async (i: number) => {
    if (selected !== null) return;
    setSubmissionError('');
    setSelected(i);
    setSubmitting(true);
    try {
      const result = await completeQuestion(q.id, i);
      setIsCorrect(result.correct);
      if (result.correct) setCorrect(c => c + 1);
      setXpEarned(x => x + result.xpAwarded);
      setExplanation(result.explanation);
    } catch {
      setSelected(null);
      setIsCorrect(null);
      setSubmissionError('We could not check that answer. Check your connection and select an answer to retry.');
    } finally { setSubmitting(false); }

  };
  const next = () => {
    if (index === questions.length - 1) setFinished(true);
    else { setIndex(i => i + 1); setSelected(null); setIsCorrect(null); setExplanation(''); setSubmissionError(''); }
  };
  const restart = () => { setIndex(0); setSelected(null); setFinished(false); setCorrect(0); setXpEarned(0); setIsCorrect(null); setExplanation(''); setSubmissionError(''); };

  return (
    <AppLayout title="Practice centre" subtitle="A quick session to sharpen your thinking. Progress in demo mode is saved on this device.">
      <div className="mx-auto max-w-3xl">
        {!finished ? (
          <>
            <div className="mb-5 flex items-center justify-between">
              <div><p className="text-xs font-bold tracking-widest text-violet-300">QUICK PRACTICE</p><p className="mt-1 text-xs text-white/40">Mixed knowledge · 4 questions</p></div>
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[.035] px-3 py-2 text-xs text-white/55"><Clock3 size={14}/> No timer</div>
            </div>
            <div className="mb-7 flex gap-1.5">{questions.map((_, i) => <div key={i} className={`h-1.5 flex-1 rounded-full ${i <= index ? 'bg-gradient-to-r from-violet-500 to-cyan-400' : 'bg-white/10'}`} />)}</div>
            <motion.div key={index} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} className="soft-card rounded-3xl p-6 md:p-9">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full border border-violet-300/20 bg-violet-300/10 px-3 py-1.5 text-[10px] font-bold text-violet-200">{q.topic}</span>
                <span className="text-[10px] font-semibold uppercase tracking-widest text-white/30">Question {index + 1} of {questions.length}</span>
              </div>
              <h2 className="font-display mt-8 text-2xl font-semibold leading-snug md:text-3xl">{q.q}</h2>
              {submissionError && <p role="alert" className="mt-6 rounded-xl border border-rose-300/20 bg-rose-300/[.06] p-3 text-xs leading-5 text-rose-100">{submissionError}</p>}
              <div className="mt-8 space-y-3">
                {q.options.map((option, i) => {
                  const stateClass = selected === null || submitting
                    ? 'border-white/[.09] bg-white/[.025] hover:border-violet-300/35 hover:bg-violet-300/[.06]'
                    : isCorrect && i === selected ? 'border-emerald-400/40 bg-emerald-400/[.08]'
                    : !isCorrect && i === selected ? 'border-rose-400/40 bg-rose-400/[.07]'
                    : 'border-white/[.06] bg-white/[.015] opacity-60';
                  return <button key={option} onClick={() => choose(i)} disabled={selected !== null} className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left text-sm transition ${stateClass}`}>
                    <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg text-xs font-bold ${selected !== null && i === selected && isCorrect ? 'bg-emerald-400/20 text-emerald-200' : 'bg-white/[.06] text-white/45'}`}>{String.fromCharCode(65 + i)}</span>
                    <span className="flex-1">{option}</span>
                    {selected !== null && i === selected && isCorrect && <CheckCircle2 size={18} className="text-emerald-300" />}
                  </button>;
                })}
              </div>
              <AnimatePresence>
                {selected !== null && !submitting && (
                  <motion.div initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}} className={`mt-5 rounded-2xl border p-4 ${isCorrect ? 'border-emerald-400/20 bg-emerald-400/[.06]' : 'border-amber-300/20 bg-amber-300/[.05]'}`}>
                    <div className="flex items-center gap-2 text-sm font-bold">
                      {isCorrect ? <CheckCircle2 size={16} className="text-emerald-300" /> : <CircleHelp size={16} className="text-amber-200" />}
                      {isCorrect ? 'That’s correct!' : 'Not quite. Keep learning.'}
                    </div>
                    <p className="mt-2 text-xs leading-6 text-white/55">{explanation}</p>
                  </motion.div>
                )}
              </AnimatePresence>
              <div className="mt-8 flex items-center justify-between border-t border-white/[.07] pt-5">
                <span className="text-xs text-white/35">{selected === null ? 'Choose an answer to continue' : submitting ? 'Checking your answer…' : 'Answer checked'}</span>
                <button onClick={next} disabled={selected === null || submitting} className="rounded-xl bg-white px-5 py-3 text-xs font-bold text-black disabled:cursor-not-allowed disabled:opacity-30">{index === questions.length - 1 ? 'Finish session' : 'Next question'} <ArrowRight className="ml-2 inline" size={14}/></button>
              </div>
            </motion.div>
          </>
        ) : (
          <motion.div initial={{opacity:0,scale:.96}} animate={{opacity:1,scale:1}} className="soft-card rounded-3xl p-8 text-center md:p-12">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-violet-400/15 text-violet-200"><Sparkles size={28}/></div>
            <p className="mt-6 text-xs font-bold tracking-[.2em] text-violet-300">SESSION COMPLETE</p>
            <h2 className="font-display mt-3 text-4xl font-semibold">Nice work.</h2>
            <p className="mt-3 text-sm text-white/45">Every question is another step forward.</p>
            <div className="mx-auto mt-8 grid max-w-md grid-cols-2 gap-3">
              <div className="rounded-2xl bg-white/[.04] p-5"><p className="font-display text-3xl font-semibold">{correct}/{questions.length}</p><p className="mt-1 text-[10px] text-white/40">Correct answers</p></div>
              <div className="rounded-2xl bg-white/[.04] p-5"><p className="font-display text-3xl font-semibold text-violet-200">+{xpEarned} XP</p><p className="mt-1 text-[10px] text-white/40">XP awarded this session</p></div>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button onClick={restart} className="rounded-xl border border-white/10 px-5 py-3 text-xs font-bold hover:bg-white/5"><RotateCcw className="mr-2 inline" size={14}/> Try again</button>
              <a href="/dashboard" className="rounded-xl bg-white px-5 py-3 text-xs font-bold text-black">Back to dashboard <ArrowRight className="ml-2 inline" size={14}/></a>
            </div>
          </motion.div>
        )}
      </div>
    </AppLayout>
  );
}
