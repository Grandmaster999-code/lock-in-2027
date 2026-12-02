import { BookOpen, Atom, Calculator, Languages, Globe, Landmark, Briefcase, Code2, Palette, Music2, Dumbbell } from 'lucide-react';
export const subjects = [
  {id:'mathematics',name:'Mathematics',category:'STEM',description:'Build confidence with numbers, algebra, geometry and problem solving.',icon:Calculator,color:'#9B87FF',topics:18,lessons:42,level:'All levels'},
  {id:'science',name:'Science',category:'STEM',description:'Explore biology, chemistry, physics and the world around you.',icon:Atom,color:'#51D9D0',topics:22,lessons:56,level:'All levels'},
  {id:'english',name:'English',category:'Humanities',description:'Strengthen reading, writing, comprehension and communication.',icon:BookOpen,color:'#F4B56C',topics:16,lessons:38,level:'All levels'},
  {id:'languages',name:'Languages',category:'Languages',description:'Learn vocabulary, grammar, reading, listening and speaking.',icon:Languages,color:'#FF8EB3',topics:20,lessons:48,level:'Beginner–Advanced'},
  {id:'history',name:'History',category:'Humanities',description:'Understand people, events, societies and how the past shapes today.',icon:Landmark,color:'#E6C36F',topics:14,lessons:32,level:'All levels'},
  {id:'geography',name:'Geography',category:'Humanities',description:'Investigate environments, places, populations and global connections.',icon:Globe,color:'#6AB7FF',topics:13,lessons:30,level:'All levels'},
  {id:'business',name:'Business & Commerce',category:'Business',description:'Explore business, economics, money and financial decision-making.',icon:Briefcase,color:'#73D5A1',topics:12,lessons:28,level:'All levels'},
  {id:'technology',name:'Technology & Computing',category:'Technology',description:'Develop digital skills, computational thinking and coding knowledge.',icon:Code2,color:'#A5A2FF',topics:16,lessons:36,level:'Beginner–Advanced'},
  {id:'arts',name:'Arts & Design',category:'Creative',description:'Build visual creativity, design thinking and artistic technique.',icon:Palette,color:'#F38F75',topics:10,lessons:24,level:'All levels'},
  {id:'music',name:'Music',category:'Creative',description:'Explore theory, listening, composition and performance skills.',icon:Music2,color:'#D49CFF',topics:9,lessons:21,level:'All levels'},
  {id:'health',name:'Health & PE',category:'Wellbeing',description:'Learn about movement, health, sport and lifelong wellbeing.',icon:Dumbbell,color:'#7ED3E8',topics:11,lessons:25,level:'All levels'},
  {id:'study-skills',name:'Study Skills',category:'Skills',description:'Master revision, time management, memory and exam technique.',icon:BookOpen,color:'#F1C86A',topics:8,lessons:19,level:'All levels'}
];
export const weeklyActivity = [
  {day:'Mon',minutes:32,xp:80},{day:'Tue',minutes:48,xp:120},{day:'Wed',minutes:25,xp:65},{day:'Thu',minutes:62,xp:155},{day:'Fri',minutes:40,xp:100},{day:'Sat',minutes:75,xp:190},{day:'Sun',minutes:54,xp:135}
];
export const leaderboard = [
  {name:'NovaLearns',xp:4280,level:18,change:'+3',initials:'NL',color:'#8B5CF6'},
  {name:'mathswithmia',xp:3975,level:17,change:'+1',initials:'MM',color:'#EC8CB9'},
  {name:'AriStudy',xp:3650,level:16,change:'+5',initials:'AS',color:'#52C8C0'},
  {name:'pixelstudent',xp:3420,level:15,change:'−1',initials:'PS',color:'#E6B56D'},
  {name:'You',xp:2840,level:13,change:'+2',initials:'YO',color:'#7AA7FF'}
];
