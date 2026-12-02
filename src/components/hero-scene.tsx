export default function HeroScene() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute left-1/2 top-1/2 h-[82%] w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/15 blur-[85px]" />
      <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 [perspective:900px] sm:h-[370px] sm:w-[370px]">
        <div className="absolute inset-0 rounded-full border border-cyan-200/35 shadow-[0_0_35px_rgba(98,220,255,.12)] [transform:rotateX(70deg)_rotateY(12deg)] animate-[spin_26s_linear_infinite]" />
        <div className="absolute inset-[7%] rounded-full border border-violet-200/35 [transform:rotateX(18deg)_rotateY(68deg)] animate-[spin_34s_linear_infinite_reverse]" />
        <div className="absolute inset-[15%] rounded-full border border-cyan-200/20 [transform:rotateX(64deg)_rotateZ(48deg)] animate-[spin_42s_linear_infinite]" />
        <div className="absolute inset-[25%] rounded-[38%] bg-gradient-to-br from-violet-300 via-violet-600 to-indigo-950 opacity-90 shadow-[0_0_70px_rgba(139,92,246,.42)] [transform:rotate3d(1,1,0,45deg)] animate-[spin_24s_linear_infinite]" />
        <div className="absolute inset-[34%] rounded-full bg-cyan-300/50 blur-2xl" />
        <div className="absolute left-[18%] top-[22%] h-3 w-3 rounded-full bg-cyan-200 shadow-[0_0_25px_8px_rgba(85,214,255,.35)]" />
        <div className="absolute bottom-[18%] right-[17%] h-2.5 w-2.5 rounded-full bg-violet-200 shadow-[0_0_22px_7px_rgba(167,139,250,.45)]" />
      </div>
      <div className="absolute left-[16%] top-[23%] h-2 w-2 rounded-full bg-violet-200/80 shadow-[0_0_20px_5px_rgba(167,139,250,.4)]" />
      <div className="absolute bottom-[22%] left-[22%] h-1.5 w-1.5 rounded-full bg-cyan-200/80 shadow-[0_0_18px_5px_rgba(85,214,255,.35)]" />
      <div className="absolute right-[15%] top-[30%] h-2 w-2 rounded-full bg-cyan-100/80 shadow-[0_0_18px_5px_rgba(85,214,255,.35)]" />
    </div>
  );
}
