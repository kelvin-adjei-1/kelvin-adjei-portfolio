import profilePhoto from '../assets/images/kelvin-profile-photo.jpeg';
import { contact } from '../data/portfolio';

const Hero = () => (
  <section id="home" className="hero-surface relative overflow-hidden pb-16 pt-32 dark:bg-dark-950 lg:pb-20 lg:pt-36">
    <div className="pointer-events-none absolute right-0 top-10 h-96 w-96 rounded-full bg-primary-200/40 blur-3xl dark:bg-primary-700/20" aria-hidden="true" />
    <div className="container-custom relative max-w-6xl">
      <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
        <div>
          <p className="hero-eyebrow"><span aria-hidden="true" /> Software engineer · Full-stack, cloud & AI</p>
          <h1 className="mt-6 max-w-3xl text-5xl font-bold tracking-tight text-secondary-950 dark:text-white sm:text-6xl lg:text-7xl">Building what <span className="hero-highlight">comes next.</span></h1>
          <p className="mt-6 max-w-2xl text-xl font-medium leading-relaxed text-secondary-800 dark:text-secondary-200 sm:text-2xl">I'm Kelvin Adjei. I turn complex problems into useful software.</p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-secondary-600 dark:text-secondary-400">From high-scale enterprise workflows to independent product prototypes, I bring together full-stack engineering, cloud, and data to make complicated work feel simpler.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn-primary">Explore my projects <span className="ml-2" aria-hidden="true">→</span></a>
          <a href="#contact" className="btn-secondary">Get in touch</a>
        </div>
        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
          <span className="flex items-center gap-2 text-secondary-600 dark:text-secondary-400"><span className="hero-status-dot" aria-hidden="true" />{contact.location}</span>
          <a className="text-link" href={contact.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a className="text-link" href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <a className="text-link" href="#/blog">Read the blog →</a>
        </div>
      </div>
      <div className="mx-auto w-full max-w-sm">
        <div className="hero-portrait relative rounded-[2rem] p-2 shadow-strong">
          <img src={profilePhoto} alt="Kelvin Adjei" className="aspect-[4/5] w-full rounded-[1.6rem] object-cover" />
          <div className="hero-portrait-label"><span className="hero-status-dot" aria-hidden="true" /> ENGINEERING · CLOUD · DATA</div>
        </div>
      </div>
    </div>
      <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-primary-200 bg-primary-200/70 dark:border-primary-400/20 dark:bg-primary-400/20 sm:grid-cols-3">
        <div className="bg-white/90 p-5 dark:bg-dark-900/90 sm:p-6">
          <p className="text-2xl font-bold tracking-tight text-secondary-950 dark:text-white">1.5M+</p>
          <p className="mt-1 text-sm leading-relaxed text-secondary-600 dark:text-secondary-400">users supported by enterprise applications</p>
        </div>
        <div className="bg-white/90 p-5 dark:bg-dark-900/90 sm:p-6">
          <p className="text-2xl font-bold tracking-tight text-secondary-950 dark:text-white">~40K</p>
          <p className="mt-1 text-sm leading-relaxed text-secondary-600 dark:text-secondary-400">patients supported by healthcare solutions</p>
        </div>
        <div className="bg-white/90 p-5 dark:bg-dark-900/90 sm:p-6">
          <p className="text-2xl font-bold tracking-tight text-secondary-950 dark:text-white">End to end</p>
          <p className="mt-1 text-sm leading-relaxed text-secondary-600 dark:text-secondary-400">from data modeling to cloud delivery</p>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
