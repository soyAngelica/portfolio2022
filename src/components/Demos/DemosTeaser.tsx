const DemosTeaser = () => {
  return (
    <div className="pt-16">
      <a
        href="/demos"
        className="group block rounded-2xl border border-zinc-200 px-6 py-8 md:px-10 md:flex md:items-center md:justify-between gap-6 text-left transition-colors hover:border-teal"
      >
        <div>
          <h2 className="text-2xl font-bold md:font-normal md:text-3xl text-teal">
            Website Templates
          </h2>
          <p className="text-lg mt-2">
            Live gym website demos with dark/light mode and a color customizer.
          </p>
        </div>
        <span className="inline-block mt-4 md:mt-0 shrink-0 rounded-full border-2 border-teal px-5 py-1.5 text-teal font-semibold transition-colors group-hover:bg-teal group-hover:text-white">
          See demos →
        </span>
      </a>
    </div>
  );
};

export default DemosTeaser;
