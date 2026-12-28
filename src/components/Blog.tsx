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
    path: '#/blog/building-a-22-man-football-squad',
    title: 'Building a 22-Man Football Squad: My 2–8–4–8 Philosophy',
    author: 'Kelvin Adjei',
    date: '2026-12-28',
    dateLabel: 'December 28, 2026',
    category: 'Football & recruitment',
    description: 'My proposed 2–8–4–8 squad-building model for Manchester United, covering recruitment priorities, player profiles, and January and summer transfer strategy.',
  },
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

const SquadBuildingArticle = ({ article }: { article: Article }) => (
  <article className="mx-auto max-w-3xl">
    <a href="#/blog" className="text-link">← All articles</a>
    <p className="section-kicker mt-12">Football recruitment · Squad building · Manchester United</p>
    <h1 className="text-balance text-4xl font-bold tracking-tight text-secondary-950 dark:text-white sm:text-5xl">{article.title}</h1>
    <div className="mt-6 border-b border-primary-200 pb-6 dark:border-primary-400/20"><ArticleByline article={article} /></div>

    <figure className="mt-8 overflow-hidden rounded-2xl border border-primary-100 bg-white shadow-soft dark:border-primary-400/20 dark:bg-dark-800">
      <img src={`${import.meta.env.BASE_URL}images/man-utd-tielemans-forest-2026.webp`} alt="Youri Tielemans celebrates a Manchester United goal against Nottingham Forest" className="h-72 w-full object-cover sm:h-96" />
      <figcaption className="px-5 py-3 text-sm text-secondary-500 dark:text-secondary-400">
        Youri Tielemans celebrates against Nottingham Forest in the 2026/27 Premier League season. Official Manchester United match image.
      </figcaption>
    </figure>

    <div className="mt-8 space-y-6 text-lg leading-relaxed text-secondary-700 dark:text-secondary-300">
      <h2 className="pt-2 text-2xl font-bold text-secondary-950 dark:text-white">Introduction</h2>
      <p>Building a successful football team takes more than signing talented players. It requires a clear recruitment philosophy, a balanced squad and an understanding of how different player profiles complement one another.</p>
      <p>My preferred approach is what I call the <strong>2–8–4–8 philosophy</strong>: a 22-player core with two goalkeepers, eight defenders, four central midfielders and eight attackers.</p>
      <p>The structure allows a team to compete across multiple competitions, adapt to different opponents and manage injuries without losing its identity. Using Manchester United as an example, I want to explain how I would apply this philosophy, which players I would build around, who I would move on and how I would approach the January and summer transfer windows.</p>

      <h2 className="pt-4 text-2xl font-bold text-secondary-950 dark:text-white">1. The 2–8–4–8 squad-building philosophy</h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-base">
          <thead><tr className="border-b border-primary-200 text-left dark:border-primary-400/20"><th className="py-3 pr-4">Position group</th><th className="py-3 pr-4">Players</th><th className="py-3">Main responsibility</th></tr></thead>
          <tbody>
            {[
              ['Goalkeepers', '2', 'Reliable goalkeeping and distribution'],
              ['Defenders', '8', 'Defensive stability, width and progression'],
              ['Central midfielders', '4', 'Possession, defensive protection and ball progression'],
              ['Attackers', '8', 'Goals, creativity, width and pressing'],
              ['Total', '22', 'Balanced first-team core'],
            ].map(([position, count, responsibility]) => (
              <tr key={position} className="border-b border-primary-100 dark:border-primary-400/10"><td className="py-3 pr-4 font-semibold">{position}</td><td className="py-3 pr-4">{count}</td><td className="py-3">{responsibility}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>This structure would be supported by academy players and additional goalkeeper cover where competition regulations require it. My preferred starting point is a <strong>4–2–3–1</strong>, with the flexibility to switch to a 4–3–3.</p>
      <p>With four central midfielders, versatility is important. At least one attacking midfielder should be capable of dropping into central midfield when needed.</p>
      <ul className="list-disc space-y-2 pl-6">
        <li><strong>Two goalkeepers</strong> provide a clear first and second choice.</li>
        <li><strong>Eight defenders</strong> allow two options across the defensive line.</li>
        <li><strong>Four central midfielders</strong> provide combinations for a double pivot.</li>
        <li><strong>Eight attackers</strong> add depth across the wings, attacking midfield and striker.</li>
      </ul>
      <p>The numbers alone will not make the squad successful. Recruitment decisions must still account for fitness, quality and tactical fit.</p>

      <h2 className="pt-4 text-2xl font-bold text-secondary-950 dark:text-white">2. Build around a reliable core</h2>
      <p>Every successful team needs players who establish its identity. I would recruit around six clear roles:</p>
      <ul className="list-disc space-y-2 pl-6">
        <li>A dependable first-choice goalkeeper.</li>
        <li>A centre-back who can organize the defence.</li>
        <li>A midfielder who protects the defence.</li>
        <li>A midfielder who controls the tempo.</li>
        <li>An attacking player who creates chances.</li>
        <li>A striker who consistently gets into goalscoring positions.</li>
      </ul>
      <p>For Manchester United, I would consider Senne Lammens, Matthijs de Ligt, Kobbie Mainoo, Bruno Fernandes and Benjamin Šeško as potential members of that core. Their roles would depend on performance, availability and the system the manager wants to play.</p>

      <h2 className="pt-4 text-2xl font-bold text-secondary-950 dark:text-white">3. Recruit complementary player profiles</h2>
      <p>Accumulating players with similar strengths can leave important weaknesses unresolved. A team can have several creative midfielders and still struggle to control transitions if none of them protects the defence. An attack can have gifted players and still lack someone who consistently makes runs behind the opposition.</p>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-base">
          <thead><tr className="border-b border-primary-200 text-left dark:border-primary-400/20"><th className="py-3 pr-4">Position</th><th className="py-3">Desired profile</th></tr></thead>
          <tbody>
            {[
              ['Goalkeeper', 'Strong shot-stopping and reliable distribution'],
              ['Centre-back', 'Leader with strong positioning'],
              ['Centre-back', 'Mobile defender comfortable defending space'],
              ['Full-back', 'Width and overlapping runs'],
              ['Full-back', 'Strong one-on-one defending'],
              ['Central midfield', 'Defensive protection, ball progression, tempo control and energy'],
              ['Winger', 'Direct running, width and chance creation'],
              ['Striker', 'Penalty-box movement and finishing'],
              ['Attacking midfielder', 'Creativity between the lines'],
            ].map(([position, profile]) => (
              <tr key={position + profile} className="border-b border-primary-100 dark:border-primary-400/10"><td className="py-3 pr-4 font-semibold">{position}</td><td className="py-3">{profile}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <figure className="overflow-hidden rounded-2xl border border-primary-100 bg-white shadow-soft dark:border-primary-400/20 dark:bg-dark-800">
        <img src={`${import.meta.env.BASE_URL}images/man-utd-bruno-arsenal-2026.webp`} alt="Bruno Fernandes scores a penalty for Manchester United at Arsenal" loading="lazy" className="h-72 w-full object-cover sm:h-96" />
        <figcaption className="px-5 py-3 text-sm text-secondary-500 dark:text-secondary-400">Bruno Fernandes from the penalty spot at Arsenal in the 2026/27 Premier League season. Official Manchester United match image.</figcaption>
      </figure>

      <h2 className="pt-4 text-2xl font-bold text-secondary-950 dark:text-white">4. Make versatility part of recruitment</h2>
      <p>I would aim to have three or four players who can perform effectively in multiple positions. A versatile player can help the team manage injuries, change formation or adjust to an opponent without making several substitutions.</p>
      <ul className="list-disc space-y-2 pl-6">
        <li>A full-back who can move into midfield.</li>
        <li>A centre-back who can cover at full-back.</li>
        <li>A winger who can play on either side.</li>
        <li>An attacking midfielder who can operate as a second striker.</li>
      </ul>
      <p>Diogo Dalot and Noussair Mazraoui offer useful defensive flexibility. Matheus Cunha and Bryan Mbeumo can operate in different attacking positions. I would also give academy prospect Shea Lacey opportunities to develop across the right wing and central attacking areas.</p>

      <h2 className="pt-4 text-2xl font-bold text-secondary-950 dark:text-white">Manchester United — Building my preferred squad</h2>
      <p>Manchester United provide an interesting case study because the club must balance immediate performance expectations with longer-term squad development. Using the published 2026/27 squad as a starting point, I would make several changes to create a more balanced group.</p>

      <h2 className="pt-4 text-2xl font-bold text-secondary-950 dark:text-white">5. Players I would move on</h2>
      <p>The five players I would consider selling are Lisandro Martínez, Manuel Ugarte, Joshua Zirkzee, Amad and Mason Mount. These decisions reflect my preferred squad structure and tactical priorities.</p>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-base">
          <thead><tr className="border-b border-primary-200 text-left dark:border-primary-400/20"><th className="py-3 pr-4">Departure</th><th className="py-3 pr-4">My rationale</th><th className="py-3">Replacement profile</th></tr></thead>
          <tbody>
            {[
              ['Lisandro Martínez', 'Prioritize availability and a defender comfortable covering larger spaces.', 'Mobile left-sided centre-back'],
              ['Manuel Ugarte', 'Need more progression and composure in defensive midfield.', 'Press-resistant holding midfielder'],
              ['Joshua Zirkzee', 'Creative forward role overlaps with other attackers.', 'Clinical penalty-box striker'],
              ['Amad', 'Reconsider the balance of right-sided attacking options.', 'Direct winger with pace'],
              ['Mason Mount', 'Prioritize a wider range of profiles around Bruno and Cunha.', 'Versatile attacker who offers width and goals'],
            ].map(([player, rationale, replacement]) => (
              <tr key={player} className="border-b border-primary-100 dark:border-primary-400/10"><td className="py-3 pr-4 font-semibold">{player}</td><td className="py-3 pr-4">{rationale}</td><td className="py-3">{replacement}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>I would assess these decisions carefully. Amad’s creativity would make a sale significant. Martínez’s passing ability would need to be replaced as part of the defensive plan. Neither departure should happen without a clear replacement or development plan.</p>
      <h3 className="text-xl font-bold text-secondary-950 dark:text-white">Performance evidence for the calls to move on</h3>
      <p>These figures are a historical evidence snapshot, not a claim about current 2026/27 form. They help explain where profile or availability questions arise.</p>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-base">
          <thead><tr className="border-b border-primary-200 text-left dark:border-primary-400/20"><th className="py-3 pr-4">Player</th><th className="py-3 pr-4">Published record</th><th className="py-3">Recruitment interpretation</th></tr></thead>
          <tbody>
            {[
              ['Lisandro Martínez', 'Just 14 appearances in 2023/24; another long-term injury in February 2025.', 'His passing is valuable, but recurring availability limits reliable left-sided cover.'],
              ['Manuel Ugarte', '45 appearances in his debut season, plus 2 goals across that campaign.', 'Strong availability and defensive work, but not enough evidence of the progressive passing profile I prefer.'],
              ['Joshua Zirkzee', 'Seven United goals in 2024/25: his debut goal and six further goals.', 'He can contribute creatively, yet the club needs a more direct penalty-box goalscoring profile.'],
              ['Amad', '11 goals across 2024/25; a more reserved 2025/26 followed due to African Cup of Nations scheduling.', 'He has proved he can create and finish, so his sale should depend on Lacey and a direct winger being ready.'],
              ['Mason Mount', '27 appearances in 2024/25, including 3 goals across United matches.', 'His ability remains valuable, but his role overlaps with multiple attacking profiles.'],
            ].map(([player, record, interpretation]) => (
              <tr key={player} className="border-b border-primary-100 dark:border-primary-400/10"><td className="py-3 pr-4 font-semibold">{player}</td><td className="py-3 pr-4">{record}</td><td className="py-3">{interpretation}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-base">The strongest evidence-led use of these numbers is to define recruitment requirements, not to judge a player solely from a season total. Availability, minutes, age, tactical role, chance quality and injury history should be compared before a decision.</p>

      <h2 className="pt-4 text-2xl font-bold text-secondary-950 dark:text-white">6. My proposed 22-man Manchester United squad</h2>
      <h3 className="text-xl font-bold text-secondary-950 dark:text-white">Goalkeepers — 2</h3>
      <p>Senne Lammens as first-choice goalkeeper and Karl Darlow as experienced backup. This maintains a clear hierarchy while ensuring the backup can perform when called upon.</p>
      <h3 className="text-xl font-bold text-secondary-950 dark:text-white">Defenders — 8</h3>
      <p>Diogo Dalot, Noussair Mazraoui, Patrick Dorgu, Luke Shaw, Matthijs de Ligt, Leny Yoro, Ayden Heaven and one new mobile left-sided centre-back.</p>
      <p>The new defender must defend space, receive under pressure, progress the ball and maintain availability. Left-back cover should be reviewed carefully before committing to another signing.</p>
      <h3 className="text-xl font-bold text-secondary-950 dark:text-white">Central midfielders — 4</h3>
      <p>Kobbie Mainoo, Carlos Baleba, Andrey Santos and Youri Tielemans.</p>
      <ul className="list-disc space-y-2 pl-6">
        <li><strong>Mainoo and Baleba:</strong> defensive protection with midfield progression.</li>
        <li><strong>Tielemans and Baleba:</strong> a passing controller alongside defensive transition cover.</li>
        <li><strong>Mainoo and Santos:</strong> movement and energy through midfield.</li>
      </ul>
      <p>Bruno Fernandes could also operate in a deeper role when the tactical situation allows it.</p>
      <h3 className="text-xl font-bold text-secondary-950 dark:text-white">Attackers — 8</h3>
      <p>Bruno Fernandes, Matheus Cunha, Bryan Mbeumo, Benjamin Šeško, Marcus Rashford, Shea Lacey and two new signings: a clinical striker and a direct winger.</p>
      <p>The new striker should offer a different penalty-box threat from Šeško. The new winger should stretch opposition defences, attack space and provide width when central forwards move inward.</p>

      <figure className="overflow-hidden rounded-2xl border border-primary-100 bg-white shadow-soft dark:border-primary-400/20 dark:bg-dark-800">
        <img src={`${import.meta.env.BASE_URL}images/man-utd-leipzig-action-2026.webp`} alt="Luke Shaw makes a defensive challenge in a Manchester United match" loading="lazy" className="h-72 w-full object-cover sm:h-96" />
        <figcaption className="px-5 py-3 text-sm text-secondary-500 dark:text-secondary-400">Luke Shaw challenges for the ball in Manchester United's 2026/27 match against RB Leipzig. Official Manchester United match image.</figcaption>
      </figure>

      <h2 className="pt-4 text-2xl font-bold text-secondary-950 dark:text-white">7. Why I would promote Shea Lacey</h2>
      <p>Academy development should be part of the squad-building strategy. I would bring Lacey into the first-team group and give him a clear pathway through first-team training, domestic cup appearances, selected substitutions and measured starts.</p>
      <p>His development would need to be supported by experienced players and a realistic playing schedule. Promoting Lacey would influence the Amad decision by giving the club more flexibility among right-sided attacking options.</p>

      <h2 className="pt-4 text-2xl font-bold text-secondary-950 dark:text-white">8. My January transfer strategy</h2>
      <p>January recruitment should focus on problems affecting the team immediately. I would avoid attempting to complete the rebuild in one window.</p>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-base">
          <thead><tr className="border-b border-primary-200 text-left dark:border-primary-400/20"><th className="py-3 pr-4">Priority</th><th className="py-3 pr-4">Position</th><th className="py-3">Action</th></tr></thead>
          <tbody>
            {[
              ['1', 'Centre-back', 'Recruit a mobile defender with strong availability'],
              ['2', 'Striker', 'Assess a clinical forward if goalscoring remains a concern'],
              ['3', 'Central midfield', 'Evaluate existing combinations before signing'],
              ['4', 'Winger', 'Identify targets and prepare for a summer move'],
            ].map(([priority, position, action]) => (
              <tr key={priority} className="border-b border-primary-100 dark:border-primary-400/10"><td className="py-3 pr-4">{priority}</td><td className="py-3 pr-4 font-semibold">{position}</td><td className="py-3">{action}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>The first priority would be a defender who can recover space, progress the ball, compete aerially and remain available. Recruitment should combine match footage, injury history and performance data.</p>
      <p>For a striker, I would examine expected goals per 90, non-penalty expected goals, shots inside the penalty area, movement, pressing contribution and availability. A goalscoring problem may be caused by finishing, service or tactical structure rather than player quality alone.</p>
      <p>In midfield, I would give Mainoo, Baleba, Santos and Tielemans time to establish effective partnerships. If they repeatedly fail to protect the defence while controlling possession under pressure, I would revisit the need for a specialist defensive midfielder.</p>

      <h2 className="pt-4 text-2xl font-bold text-secondary-950 dark:text-white">9. My summer transfer strategy</h2>
      <p>The summer window would allow more structural change. I would focus on four areas:</p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>Complete the attacking rebuild with a direct winger if Amad leaves.</li>
        <li>Review Shaw, Dorgu, Dalot and Mazraoui across a full season.</li>
        <li>Establish a clear midfield hierarchy and define the remaining roles.</li>
        <li>Give academy players meaningful opportunities when they demonstrate readiness.</li>
      </ol>
      <p>The squad review would use playing time, availability, tactical contribution and development potential. It would also determine whether players outside the proposed 22, including Harry Maguire, should remain as additional cover.</p>

      <h2 className="pt-4 text-2xl font-bold text-secondary-950 dark:text-white">10. How I would replace the departing players</h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-base">
          <thead><tr className="border-b border-primary-200 text-left dark:border-primary-400/20"><th className="py-3 pr-4">Departure</th><th className="py-3">Replacement plan</th></tr></thead>
          <tbody>
            {[
              ['Martínez', 'Sign a mobile left-sided centre-back'],
              ['Ugarte', 'Rebalance midfield around Baleba, Mainoo, Santos and Tielemans'],
              ['Zirkzee', 'Sign a clinical striker'],
              ['Amad', 'Promote Lacey and recruit a direct winger'],
              ['Mount', 'Redistribute attacking midfield duties among Bruno, Cunha and Lacey'],
            ].map(([departure, plan]) => (
              <tr key={departure} className="border-b border-primary-100 dark:border-primary-400/10"><td className="py-3 pr-4 font-semibold">{departure}</td><td className="py-3">{plan}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>The proposed plan would involve three incoming players and one academy promotion. The midfield and attacking midfield groups would absorb some responsibilities through tactical adjustments. The financial side also matters: selling players at a loss or losing too many experienced squad members at once could make the rebuild more difficult.</p>

      <h2 className="pt-4 text-2xl font-bold text-secondary-950 dark:text-white">11. How I would measure whether the philosophy is working</h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-base">
          <thead><tr className="border-b border-primary-200 text-left dark:border-primary-400/20"><th className="py-3 pr-4">Area</th><th className="py-3">What I would monitor</th></tr></thead>
          <tbody>
            {[
              ['Defensive stability', 'Goals conceded, expected goals against and chances allowed'],
              ['Midfield control', 'Progressive passes, turnovers and possession under pressure'],
              ['Attacking output', 'Expected goals, shots and chances created'],
              ['Player availability', 'Matches and minutes available'],
              ['Squad depth', 'Performance when first-choice players are absent'],
              ['Tactical flexibility', 'Ability to change formation without losing balance'],
              ['Academy development', 'Meaningful minutes and improvement over time'],
            ].map(([area, measure]) => (
              <tr key={area} className="border-b border-primary-100 dark:border-primary-400/10"><td className="py-3 pr-4 font-semibold">{area}</td><td className="py-3">{measure}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>I would consider the strength of opposition when evaluating these numbers. A team can win several matches while showing underlying weaknesses, and a difficult run can hide improvements in chance creation or defensive organization.</p>

      <h2 className="pt-4 text-2xl font-bold text-secondary-950 dark:text-white">Conclusion — Balance before recruitment</h2>
      <p>My 2–8–4–8 philosophy is built around a simple idea: <strong>every player should have a purpose within the squad.</strong></p>
      <p>I want eight defenders who provide reliable coverage, four central midfielders with complementary abilities and eight attackers who offer different ways to threaten the opposition. For Manchester United, I would build around a core that includes Lammens, De Ligt, Mainoo, Baleba, Tielemans, Bruno Fernandes and Šeško.</p>
      <p>I would consider moving on from Martínez, Ugarte, Zirkzee, Amad and Mount, while giving Shea Lacey a first-team opportunity. My immediate recruitment priorities would be a mobile centre-back, a clinical striker and a direct winger.</p>
      <p>The most important part would be making sure each signing solves a specific problem. A well-built squad should remain competitive when injuries happen, fixtures become congested and the manager needs to change approach.</p>

      <hr className="border-primary-200 dark:border-primary-400/20" />
      <h2 className="pt-2 text-2xl font-bold text-secondary-950 dark:text-white">About the author</h2>
      <p><strong>Kelvin Adjei</strong> is a software developer and football enthusiast building FormationFootballPlatform, a football data and analytics application. His interests include squad building, football analytics, player recruitment and using data to understand tactical decisions.</p>

      <h2 className="pt-2 text-2xl font-bold text-secondary-950 dark:text-white">Sources</h2>
      <ul className="list-disc space-y-2 pl-6">
        <li><a className="text-link" href="https://www.manutd.com/en/teams/mens-team" target="_blank" rel="noreferrer">Manchester United Men’s First Team</a></li>
        <li><a className="text-link" href="https://www.manutd.com/en/news/premier-league-squad-confirmed-for-2026-27" target="_blank" rel="noreferrer">Manchester United 2026/27 Squad List</a></li>
        <li><a className="text-link" href="https://www.premierleague.com/en/clubs/1/manchester-united/squad" target="_blank" rel="noreferrer">Premier League Manchester United Squad</a></li>
        <li><a className="text-link" href="https://www.manutd.com/en/teams/mens-team/lisandro-martinez" target="_blank" rel="noreferrer">Lisandro Martínez — Manchester United profile</a></li>
        <li><a className="text-link" href="https://www.manutd.com/en/teams/mens-team/manuel-ugarte" target="_blank" rel="noreferrer">Manuel Ugarte — Manchester United profile</a></li>
        <li><a className="text-link" href="https://www.manutd.com/en/teams/mens-team/joshua-zirkzee" target="_blank" rel="noreferrer">Joshua Zirkzee — Manchester United profile</a></li>
        <li><a className="text-link" href="https://www.manutd.com/en/teams/mens-team/amad-diallo" target="_blank" rel="noreferrer">Amad — Manchester United profile</a></li>
        <li><a className="text-link" href="https://www.manutd.com/en/teams/mens-team/mason-mount" target="_blank" rel="noreferrer">Mason Mount — Manchester United profile</a></li>
        <li><a className="text-link" href="https://theanalyst.com/articles/man-utd-january-transfer-priorities-stats" target="_blank" rel="noreferrer">Opta Analyst — Manchester United Transfer Priorities</a></li>
        <li><a className="text-link" href="https://www.skysports.com/football/news/13626605/premier-league-transfers-what-your-club-plans-to-do-in-january-window-2027" target="_blank" rel="noreferrer">Sky Sports — January 2027 Transfer Plans</a></li>
      </ul>
      <p className="rounded-xl border border-primary-100 bg-primary-50/70 p-5 text-base dark:border-primary-400/20 dark:bg-primary-400/10"><strong>Editorial note:</strong> This article presents a personal recruitment philosophy. Proposed departures and incoming players are hypothetical.</p>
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
  const squadBuildingArticle = articles[0];
  const footballDatabaseArticle = articles[1];
  const enterpriseArticle = articles[2];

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
        ) : article?.path === squadBuildingArticle.path ? (
          <SquadBuildingArticle article={squadBuildingArticle} />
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
