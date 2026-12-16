const About = () => (
  <section id="about" className="section-padding bg-white dark:bg-dark-900" aria-labelledby="about-heading">
    <div className="container-custom max-w-6xl">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="section-heading mb-0">
          <p className="section-kicker">A little about me</p>
          <h2 id="about-heading">Thoughtful solutions, built to scale.</h2>
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-secondary-700 dark:text-secondary-300">
          <p>I'm Kelvin Adjei, a software engineer based in Charlotte, North Carolina. I build full-stack applications and work across cloud deployment, data integration, and AI-assisted product ideas.</p>
          <p>I've contributed to agent performance, healthcare, billing, and customer service solutions. I enjoy taking a complicated workflow, understanding what people need, and shaping it into software that is practical to use and maintain.</p>
          <p>Outside of software development, I enjoy soccer, running, movies, and hiking.</p>
        </div>
      </div>
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {[
          { number: '01', title: 'Start with the problem', detail: 'Understand the people, workflows, and constraints before reaching for a tool.' },
          { number: '02', title: 'Build a solid foundation', detail: 'Treat application structure, data quality, and maintainability as product features.' },
          { number: '03', title: 'Deliver with intention', detail: 'Connect the interface, backend, and delivery pipeline into a useful whole.' },
        ].map((principle) => (
          <article key={principle.number} className="rounded-2xl border border-primary-100 bg-primary-50/60 p-6 dark:border-primary-400/20 dark:bg-dark-800/70">
            <p className="font-mono text-xs font-bold tracking-[0.18em] text-primary-700 dark:text-primary-300">{principle.number}</p>
            <h3 className="mt-4 text-lg font-bold text-secondary-950 dark:text-white">{principle.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-secondary-600 dark:text-secondary-400">{principle.detail}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default About;
