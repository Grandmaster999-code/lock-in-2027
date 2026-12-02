import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Clock3, Play, Sparkles, Target } from 'lucide-react';
import { AppLayout } from '@/components/app-layout';
import { subjects } from '@/lib/data';

const topicMap:Record<string,string[]>={
  mathematics:['Number, algebra & equations','Functions and graphs','Geometry and measurement','Statistics and probability'],
  science:['Biology and living systems','Chemical sciences','Physics and energy','Scientific investigation'],
  english:['Reading and comprehension','Creative and persuasive writing','Language and grammar','Literature and analysis'],
  languages:['Vocabulary and expressions','Grammar foundations','Reading and listening','Writing and speaking'],
  history:['Historical evidence and sources','People, events and turning points','Historical perspectives','Research and source analysis'],
  geography:['Places and environments','People and populations','Sustainability and resources','Geographical skills'],
  business:['Money and financial literacy','Business foundations','Economics and markets','Entrepreneurship and innovation'],
  technology:['Computational thinking','Programming fundamentals','Digital systems','Data and cyber safety'],
  arts:['Visual communication','Creative techniques','Design process','Art appreciation'],
  music:['Music theory','Rhythm and notation','Listening and analysis','Composition and performance'],
  health:['Health and wellbeing','Movement and fitness','Sport and teamwork','Training principles'],
  'study-skills':['Planning and routines','Active recall and spaced practice','Memory and focus','Exam strategies']
};
export default async function SubjectDetailPage({params}:{params:Promise<{subjectId:string}>}){
  const {subjectId}=await params;const subject=subjects.find(s=>s.id===subjectId);if(!subject)notFound();
  const Icon=subject.icon;const topics=topicMap[subject.id]||[];
  return <AppLayout title={subject.name} subtitle="A structured path to build your knowledge, one topic at a time.">
    <Link href="/subjects" className="mb-6 inline-flex items-center gap-2 text-xs font-semibold text-white/45 hover:text-white"><ArrowLeft size={14}/> All subjects</Link>
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#211b42] via-[#151a30] to-[#101927] p-7 md:p-10">
      <div className="absolute -right-10 -top-20 h-72 w-72 rounded-full blur-[85px]" style={{background:`${subject.color}24`}}/>
      <div className="relative max-w-3xl">
        <div className="flex items-center gap-3"><span className="grid h-12 w-12 place-items-center rounded-2xl" style={{background:`${subject.color}20`,color:subject.color}}><Icon size={24}/></span><span className="rounded-full border border-white/10 bg-white/[.04] px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white/45">{subject.category}</span></div>
        <h2 className="font-display mt-6 text-3xl font-semibold tracking-tight md:text-5xl">{subject.name}</h2>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-white/55">{subject.description}</p>
        <div className="mt-6 flex flex-wrap gap-4 text-xs text-white/45"><span><BookOpen className="mr-1.5 inline" size={14}/>{topics.length} starter topic groups</span><span><Target className="mr-1.5 inline" size={14}/>Learning outline</span><span><Clock3 className="mr-1.5 inline" size={14}/>{subject.level}</span></div>
        <Link href="/practice" className="mt-8 inline-flex items-center rounded-xl bg-white px-5 py-3 text-xs font-bold text-black transition hover:-translate-y-0.5">Try a practice session <ArrowRight className="ml-2" size={15}/></Link>
      </div>
    </section>
    <div className="mt-9 flex items-end justify-between"><div><p className="text-xs font-bold tracking-[.18em] text-violet-300">YOUR LEARNING PATH</p><h3 className="font-display mt-2 text-xl font-semibold">Explore the topics</h3></div><span className="text-[10px] text-white/30">Starter outline preview</span></div>
    <div className="mt-5 grid gap-3 md:grid-cols-2">
      {topics.map((topic,i)=><div key={topic} className="soft-card flex items-center gap-4 rounded-2xl p-5"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/[.05] font-display text-sm font-semibold text-white/55">{String(i+1).padStart(2,'0')}</span><div className="min-w-0 flex-1"><h4 className="text-sm font-semibold">{topic}</h4><p className="mt-1 text-[10px] text-white/35">Topic guide · examples · practice</p></div><Link href="/practice" aria-label={`Practice ${topic}`} className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 text-white/65 hover:bg-white/5"><Play size={14}/></Link></div>)}
    </div>
    <div className="mt-6 flex items-start gap-3 rounded-2xl border border-violet-300/15 bg-violet-300/[.05] p-4"><Sparkles size={16} className="mt-0.5 shrink-0 text-violet-200"/><p className="text-xs leading-6 text-white/50">This subject page is a starter curriculum map. Add reviewed lesson content, worked examples and subject-specific question banks before using it as a complete course.</p></div>
  </AppLayout>
}
