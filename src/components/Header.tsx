export function Header() {
  return (
    <header className="w-full pt-12 pb-8 flex flex-col items-start border-b border-white/10 mb-12">
      <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none">
        Liquid_
        <br />
        <span className="text-neon-green">Tasks</span>
      </h1>
      <p className="mt-4 text-white/50 text-sm md:text-base font-medium tracking-widest uppercase">
        [ LOCAL PERSISTENCE ENABLED ]
      </p>
    </header>
  );
}
