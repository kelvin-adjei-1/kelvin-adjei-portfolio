type Article = {
  path: string;
  title: string;
  author: string;
  date: string;
  dateLabel: string;
  category: string;
  description: string;
};

const articles: Article[] = [
  {
    path: '#/blog/designing-a-football-database-with-entity-framework-core',
    title: 'Designing a Football Database with Entity Framework Core',
    author: 'Kelvin Adjei',
    date: '2026-12-16',
    dateLabel: 'December 16, 2026',
    category: 'Database design',
    description: 'A look at how I use Entity Framework Core and PostgreSQL to model football competitions, teams, players, and matches in FormationFootballPlatform.',
  },
  {
    path: '#/blog/from-enterprise-software-to-football-intelligence',
    title: 'From Enterprise Software to Football Intelligence',
    author: 'Kelvin P Adjei',
    date: '2026-12-14',
    dateLabel: 'December 14, 2026',
    category: 'Football & engineering',
    description: 'Why I’m bringing my software engineering experience to football data, and why a dependable foundation comes first.',
  },
];

const ArticleByline = ({ article }: { article: Article }) => (
  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-secondary-600 dark:text-secondary-300">
    <span>By <span className="font-semibold text-secondary-800 dark:text-secondary-100">{article.author}</span></span>
    <span aria-hidden="true">·</span>
    <span>Written <time dateTime={article.date}>{article.dateLabel}</time></span>
  </p>
);

const ArticleCard = ({ article }: { article: Article }) => (
  <article className="portfolio-card project-card project-card-featured max-w-3xl">
    <span className="category-label">{article.category}</span>
    <h3 className="mt-6 text-2xl font-bold tracking-tight text-secondary-950 dark:text-white">
      <a className="focus-ring rounded hover:text-primary-700 dark:hover:text-primary-300" href={article.path}>{article.title}</a>
    </h3>
    <p className="mt-4 leading-relaxed text-secondary-600 dark:text-secondary-400">{article.description}</p>
    <div className="mt-5"><ArticleByline article={article} /></div>
    <a className="text-link mt-6 inline-block" href={article.path}>Read the article <span aria-hidden="true">→</span></a>
  </article>
);

const CodeBlock = ({ children }: { children: string }) => (
  <pre className="overflow-x-auto rounded-xl border border-primary-200 bg-secondary-950 p-5 text-sm leading-relaxed text-secondary-100 dark:border-primary-400/20"><code>{children}</code></pre>
);

const FootballDatabaseArticle = ({ article }: { article: Article }) => (
  <article className="mx-auto max-w-3xl">
    <a href="#/blog" className="text-link">← All articles</a>
    <p className="section-kicker mt-12">Software engineering · Database design · Football analytics</p>
    <h1 className="text-balance text-4xl font-bold tracking-tight text-secondary-950 dark:text-white sm:text-5xl">{article.title}</h1>
    <div className="mt-6 border-b border-primary-200 pb-6 dark:border-primary-400/20"><ArticleByline article={article} /></div>
    <div className="mt-8 space-y-6 text-lg leading-relaxed text-secondary-700 dark:text-secondary-300">
      <p>One of the most interesting parts of building <strong>FormationFootballPlatform</strong> has been figuring out how to represent the complexity of football in a relational database.</p>
      <p>A match seems straightforward at first. Two teams play against each other, players participate, and events happen throughout the game. Once you start designing the database, though, you run into questions that affect how the entire application works.</p>
      <p>What happens when a player transfers to another club? How do you identify the same team across different data providers? How do you keep historical match data accurate as new information comes in?</p>
      <p>I’m using <strong>Entity Framework Core, C#, and PostgreSQL</strong> to work through these questions as I build the platform.</p>

      <h2 className="pt-4 text-2xl font-bold text-secondary-950 dark:text-white">Starting with the football domain</h2>
      <p>I started by designing the main entities around how football competitions are organized.</p>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-base">
          <thead>
            <tr className="border-b border-primary-200 text-left dark:border-primary-400/20">
              <th className="py-3 pr-4">Entity</th>
              <th className="py-3">Purpose</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['Competition', 'Represents a league, cup, or tournament'],
              ['Season', 'Organizes a competition into a specific season'],
              ['Team', 'Stores a team’s core information'],
              ['Player', 'Stores a player’s profile'],
              ['TeamSeason', 'Records a team’s participation in a season'],
              ['Match', 'Connects two teams to a season'],
              ['MatchEvent', 'Stores selected match events, such as goals and yellow cards'],
            ].map(([entity, purpose]) => (
              <tr key={entity} className="border-b border-primary-100 dark:border-primary-400/10">
                <td className="py-3 pr-4 font-semibold"><code>{entity}</code></td>
                <td className="py-3">{purpose}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>The relationships between these entities are important because football data has a lot of historical context.</p>
      <p>For example, a team can participate in multiple seasons. I use a <code>TeamSeason</code> entity to represent that relationship. This gives the platform a way to record which teams participated in each season while keeping the team’s core information in one place.</p>

      <h2 className="pt-4 text-2xl font-bold text-secondary-950 dark:text-white">Configuring relationships with EF Core</h2>
      <p>I use EF Core’s Fluent API in <code>FootballDbContext</code> to define relationships, indexes, and database constraints.</p>
      <p>Here is how I configure the relationship between teams and seasons.</p>
      <CodeBlock>{`model.Entity<TeamSeason>()
    .HasKey(x => new { x.TeamId, x.SeasonId });

model.Entity<TeamSeason>()
    .HasOne<Team>()
    .WithMany()
    .HasForeignKey(x => x.TeamId)
    .OnDelete(DeleteBehavior.Restrict);

model.Entity<TeamSeason>()
    .HasOne<Season>()
    .WithMany()
    .HasForeignKey(x => x.SeasonId)
    .OnDelete(DeleteBehavior.Restrict);`}</CodeBlock>
      <p>The composite primary key combines the team ID and season ID. This prevents the same team from being entered twice for the same season.</p>
      <p>I also use restricted deletes for these relationships. If a season or team is still referenced by a participation record, the database prevents its deletion.</p>
      <p>That helps protect the historical data the platform depends on.</p>

      <h2 className="pt-4 text-2xl font-bold text-secondary-950 dark:text-white">Protecting data quality</h2>
      <p>Another area I’ve spent time on is defining what makes a valid match.</p>
      <p>A match should have two different teams. A scheduled match should not have a final score. A finished match should have valid, nonnegative scores.</p>
      <p>I use a combination of C# validation and PostgreSQL constraints to enforce these rules.</p>
      <p>For example, this constraint prevents a team from being assigned as both the home and away team.</p>
      <CodeBlock>{`model.Entity<Match>().ToTable(t =>
{
    t.HasCheckConstraint(
        "ck_match_distinct_teams",
        "\\"HomeTeamId\\" <> \\"AwayTeamId\\"");
});`}</CodeBlock>
      <p>The platform also checks that both teams participate in the match’s season.</p>
      <p>Some of these checks happen in <code>FootballDbContext</code> when changes are saved. I’m continuing to work on the balance between application validation and database constraints, especially for rules that involve multiple records.</p>

      <h2 className="pt-4 text-2xl font-bold text-secondary-950 dark:text-white">Designing for search and performance</h2>
      <p>As the number of teams, players, and matches grows, search becomes an important part of the user experience.</p>
      <p>I’m using database indexes to support common access patterns. For example, the platform stores a normalized team name using a PostgreSQL computed column.</p>
      <CodeBlock>{`model.Entity<Team>()
    .Property(x => x.NormalizedName)
    .HasComputedColumnSql(
        "lower(btrim(\\"Name\\"))",
        stored: true);

model.Entity<Team>()
    .HasIndex(x => x.NormalizedName);`}</CodeBlock>
      <p>I also use composite indexes for queries that filter or sort by multiple fields, such as retrieving matches for a season.</p>
      <p>This part has pushed me to think about how the frontend will access the data. A database design needs to support the queries that users actually make through the application.</p>

      <h2 className="pt-4 text-2xl font-bold text-secondary-950 dark:text-white">Working with external football data</h2>
      <p>FormationFootballPlatform currently uses StatsBomb Open Data as its source of historical football data.</p>
      <p>One challenge is that external providers have their own identifiers. A StatsBomb team ID and a team ID from another provider may refer to the same club using different values.</p>
      <p>I introduced an <code>ExternalIdentity</code> entity to connect source identifiers to the platform’s internal records.</p>
      <CodeBlock>{`model.Entity<ExternalIdentity>()
    .HasIndex(x => new
    {
        x.Source,
        x.EntityType,
        x.ExternalId
    })
    .IsUnique();`}</CodeBlock>
      <p>This allows me to keep internal IDs consistent while recording where each external identifier came from.</p>
      <p>The platform also stores imported event and lineup JSON in PostgreSQL using <code>jsonb</code>. Selected events, including goals and yellow cards, are represented in the relational model for the match timeline.</p>
      <p>Working with the source data has made provenance and licensing an important part of the design. The current prototype runs locally while I work through the requirements for displaying football data in a public portfolio.</p>

      <h2 className="pt-4 text-2xl font-bold text-secondary-950 dark:text-white">Managing changes with migrations</h2>
      <p>I’ve been using EF Core migrations to evolve the database as the platform grows.</p>
      <p>The project has migrations covering the initial foundation, competition and match data, status rules, indexes, match events, and source data provenance.</p>
      <p>I use the following command to generate SQL for reviewing the schema changes.</p>
      <CodeBlock>{`dotnet ef migrations script --project src\\FormationFootball.Infrastructure --startup-project src\\FormationFootball.Infrastructure`}</CodeBlock>
      <p>Reviewing the generated SQL helps me understand how changes to my C# models affect PostgreSQL.</p>
      <p>I also keep database credentials outside the repository and apply migrations explicitly in the local environment.</p>

      <h2 className="pt-4 text-2xl font-bold text-secondary-950 dark:text-white">What I’ve learned so far</h2>
      <p>My experience with enterprise applications gave me a strong foundation in SQL, APIs, and application development. Building a football data platform has given me a new set of problems to apply those skills to.</p>
      <p>The biggest lesson so far has been how much database design influences everything that comes afterward. The way I model a match affects the event timeline. The way I manage team identities affects imports. The way I record season participation affects competition pages and future analytics.</p>
      <p>My next goal is to keep expanding the platform’s support for competition data and player statistics as I establish which source fields and usage rights are available.</p>
      <p>I’m looking forward to using this foundation for football analytics, including shot analysis and eventually my own expected goals models.</p>
      <p>For now, I’m enjoying the work of getting the data model right. It’s bringing together my background in software engineering and my interest in football in a way that feels natural.</p>

      <hr className="border-primary-200 dark:border-primary-400/20" />
      <h2 className="pt-2 text-2xl font-bold text-secondary-950 dark:text-white">Explore the project</h2>
      <p><a className="text-link" href="https://github.com/kelvin-adjei-1/formation-football-platform" target="_blank" rel="noreferrer">FormationFootballPlatform on GitHub <span aria-hidden="true">↗</span></a></p>
      <p className="text-sm text-secondary-500 dark:text-secondary-400"><em>This article draws on local project files, including FootballDbContext.cs, the domain models, and architecture notes. It describes the current local prototype.</em></p>
    </div>
    <a href="#/blog" className="text-link mt-10 inline-block">← Back to the blog</a>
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
      <div className="grid gap-6 lg:grid-cols-2">
        {articles.map((article) => <ArticleCard key={article.path} article={article} />)}
      </div>
      <a className="text-link mt-8 inline-block" href="#/blog">Explore the blog <span aria-hidden="true">→</span></a>
    </div>
  </section>
);

const Blog = ({ hash }: { hash: string }) => {
  const article = articles.find((item) => item.path === hash);
  const footballDatabaseArticle = articles[0];
  const enterpriseArticle = articles[1];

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
            <div className="grid gap-6 lg:grid-cols-2">
              {articles.map((item) => <ArticleCard key={item.path} article={item} />)}
            </div>
          </>
        ) : article?.path === footballDatabaseArticle.path ? (
          <FootballDatabaseArticle article={footballDatabaseArticle} />
        ) : article?.path === enterpriseArticle.path ? (
          <article className="mx-auto max-w-3xl">
            <a href="#/blog" className="text-link">← All articles</a>
            <p className="section-kicker mt-12">Football & engineering</p>
            <h1 className="text-balance text-4xl font-bold tracking-tight text-secondary-950 dark:text-white sm:text-5xl">{enterpriseArticle.title}</h1>
            <div className="mt-6 border-b border-primary-200 pb-6 dark:border-primary-400/20"><ArticleByline article={enterpriseArticle} /></div>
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
