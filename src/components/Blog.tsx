const articlePath = '#/blog/from-enterprise-software-to-football-intelligence';
const article = {
  title: 'From Enterprise Software to Football Intelligence',
  author: 'Kelvin P Adjei',
  date: '2026-12-14',
  dateLabel: 'December 14, 2026',
};

const ArticleByline = () => (
  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-secondary-600 dark:text-secondary-300">
    <span>By <span className="font-semibold text-secondary-800 dark:text-secondary-100">{article.author}</span></span>
    <span aria-hidden="true">·</span>
    <span>Written <time dateTime={article.date}>{article.dateLabel}</time></span>
  </p>
);

const ArticleCard = () => (
  <article className="portfolio-card project-card project-card-featured max-w-3xl">
    <span className="category-label">Football & engineering</span>
    <h3 className="mt-6 text-2xl font-bold tracking-tight text-secondary-950 dark:text-white">
      <a className="focus-ring rounded hover:text-primary-700 dark:hover:text-primary-300" href={articlePath}>{article.title}</a>
    </h3>
    <p className="mt-4 leading-relaxed text-secondary-600 dark:text-secondary-400">Why I’m bringing my software engineering experience to football data, and why a dependable foundation comes first.</p>
    <div className="mt-5"><ArticleByline /></div>
    <a className="text-link mt-6 inline-block" href={articlePath}>Read the article <span aria-hidden="true">→</span></a>
  </article>
);

export const BlogPreview = () => (
  <section className="section-padding bg-primary-50/50 dark:bg-dark-950" aria-labelledby="writing-heading">
    <div className="container-custom max-w-6xl">
      <div className="section-heading">
        <p className="section-kicker">Notes from the journey</p>
        <h2 id="writing-heading">Thinking out loud.</h2>
        <p>Sharing what I’m learning about software, data, and the ideas behind my projects.</p>
      </div>
      <ArticleCard />
      <a className="text-link mt-8 inline-block" href="#/blog">Explore the blog <span aria-hidden="true">→</span></a>
    </div>
  </section>
);

const Blog = ({ hash }: { hash: string }) => {
  const isArticle = hash === articlePath;

  return (
    <section className="hero-surface min-h-screen pb-20 pt-32 lg:pb-32 lg:pt-40">
      <div className="container-custom max-w-6xl">
        {hash === '#/blog' ? (
          <>
            <div className="section-heading">
              <p className="section-kicker">The blog</p>
              <h1 className="text-4xl font-bold tracking-tight text-secondary-950 dark:text-white sm:text-5xl">Ideas in progress.</h1>
              <p>Notes on building useful software, exploring football data, and learning along the way.</p>
            </div>
            <ArticleCard />
          </>
        ) : isArticle ? (
          <article className="mx-auto max-w-3xl">
            <a href="#/blog" className="text-link">← All articles</a>
            <p className="section-kicker mt-12">Football & engineering</p>
            <h1 className="text-balance text-4xl font-bold tracking-tight text-secondary-950 dark:text-white sm:text-5xl">{article.title}</h1>
            <div className="mt-6 border-b border-primary-200 pb-6 dark:border-primary-400/20"><ArticleByline /></div>
            <div className="mt-8 space-y-6 text-lg leading-relaxed text-secondary-700 dark:text-secondary-300">
              <p>I have spent much of my career building software that helps people make better decisions. Now I’m bringing that experience to a subject I’ve followed for most of my life: football.</p>
              <p>At Charter Communications, I worked on agent performance applications used across a large call-center organization. My work included performance tracking, scorecards, coaching tools, and the data systems behind them. I built and maintained software with .NET, Angular, and SQL, and worked with teams delivering applications through Kubernetes and CI/CD pipelines.</p>
              <p>That experience taught me that useful software is about more than making a feature work. The information has to be reliable, the system has to be maintainable, and the result has to make sense to the person using it. Those lessons are shaping how I approach my current portfolio project, <strong>FormationFootballPlatform</strong>.</p>
              <p>The goal is to build a platform for exploring football competitions, teams, players, matches, and eventually match events. I’m starting with the foundations: how to represent the football domain, how the data connects, and how to make its source and limitations clear. I’m also learning how to work responsibly with public football data by checking its fields, identifiers, licensing, and attribution requirements before building around it.</p>
              <p>I’m taking this step by step because it’s tempting to jump straight to predictions or flashy visualizations. But those are only useful if the data underneath them is sound. A player statistic needs a clear definition. A match needs a stable identifier. An event coordinate needs to be understood in the context of the source that recorded it.</p>
              <p>FormationFootballPlatform is a work in progress, and that is part of the point. I want my portfolio to show not just finished screens, but how I approach a problem: understand the domain, build a dependable data foundation, and then create tools that help people explore the game.</p>
              <p>My aim is to combine the software engineering experience I already have with deeper work in football data, analytics, and applied AI. I’m excited to see where that takes me—and to share what I learn along the way.</p>
            </div>
            <a href="#/blog" className="text-link mt-10 inline-block">← Back to the blog</a>
          </article>
        ) : (
          <div className="section-heading">
            <p className="section-kicker">The blog</p>
            <h1 className="text-4xl font-bold tracking-tight text-secondary-950 dark:text-white">Article not found.</h1>
            <p><a className="text-link" href="#/blog">Browse the blog</a> to find an article.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Blog;
