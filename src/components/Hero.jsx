import { Download, Github, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { personalDetails } from '../data';

const Hero = () => {
  return (
    <section
      id="home"
      tabIndex={-1}
      className="relative flex items-center justify-center overflow-hidden px-6 pb-12 pt-24 sm:pt-28 lg:min-h-[86vh] lg:pb-20 lg:pt-32 tech-grid"
    >
      {/* Background Architectural Glow & Vignette */}
      <div 
        aria-hidden="true" 
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[480px] w-[640px] max-w-full rounded-full bg-accent/10 blur-[120px]" 
      />
      <div 
        aria-hidden="true" 
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-bg-base/60 to-bg-base" 
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="relative flex items-center justify-center justify-self-start lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:justify-self-center lg:py-4">
          <div aria-hidden="true" className="absolute hidden size-[344px] rounded-full border border-dashed border-border-medium opacity-60 lg:block" />
          <div aria-hidden="true" className="absolute hidden size-[384px] rounded-full border border-border-subtle opacity-60 lg:block" />
          <div aria-hidden="true" className="absolute -inset-4 rounded-full bg-gradient-to-tr from-accent/20 via-transparent to-secondary-cyan/15 opacity-70 blur-2xl" />

          <div className="relative size-24 rounded-full bg-gradient-to-b from-white/15 via-border-subtle to-white/5 p-1 shadow-elevation-high sm:size-32 lg:size-72 lg:p-2">
            <div className="relative size-full overflow-hidden rounded-full border border-border-medium bg-surface-1">
              <img
                src="/images/my.JPG"
                alt={`Portrait of ${personalDetails.name}`}
                className="size-full object-cover object-center grayscale-[12%] contrast-[1.04] transition duration-500 hover:grayscale-0"
              />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden rounded-full shadow-[inset_0_0_30px_rgba(0,0,0,0.5)] lg:block" />
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start text-left lg:col-span-7 lg:col-start-1 lg:row-start-1">
          
          {/* Eyebrow / Availability Badge */}
          <div



            className="inline-flex items-center gap-2.5 rounded-full border border-border-medium bg-surface-1/90 px-3.5 py-1.5 text-xs text-content-secondary shadow-elevation-low"
          >
            <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-secondary-emerald" />
            <span className="font-medium text-content-primary">Open to AI and full-stack roles</span>
          </div>

          {/* Main Statement / Headline */}
          <div



            className="mt-6"
          >
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-content-primary leading-[1.1]">
              Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-light to-secondary-cyan">agentic AI</span> and scalable software
            </h1>
          </div>

          {/* Role & Name Anchor */}
          <div



            className="mt-4 flex flex-col gap-1 font-mono text-sm text-content-secondary sm:flex-row sm:flex-wrap sm:items-center sm:gap-2.5 sm:text-base"
          >
            <span className="text-content-primary font-semibold">{personalDetails.name}</span>
            <span aria-hidden="true" className="hidden text-content-faint sm:inline">•</span>
            <span className="text-accent-light">{personalDetails.role}</span>
          </div>

          {/* Description */}
          <p



            className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-content-secondary font-normal"
          >
            {personalDetails.about}
          </p>

          {/* CTAs */}
          <div



            className="mt-8 flex w-full flex-wrap items-center gap-3 sm:w-auto sm:gap-4"
          >
            {/* Primary CTA */}
            <Link
              to="/#projects"
              className="inline-flex items-center justify-center rounded-xl bg-accent-hover px-4 py-3.5 text-sm font-semibold text-white shadow-elevation-low transition hover:bg-accent-dark hover:shadow-accent-sm focus-visible:ring-2 focus-visible:ring-accent sm:px-6"
            >
              View projects
            </Link>

            {/* Secondary CTA: Direct Download CV */}
            <a
              href="/files/CV_Ai.pdf"
              download
              className="group inline-flex items-center justify-center gap-2 rounded-xl border border-border-medium bg-surface-1 px-4 py-3.5 text-sm font-medium text-content-primary shadow-elevation-low transition hover:border-border-highlight hover:bg-surface-2 focus-visible:ring-2 focus-visible:ring-accent sm:px-5"
              aria-label="Download Abdullah Tahir's AI Resume PDF"
            >
              <Download size={16} className="text-content-secondary group-hover:text-content-primary transition-colors" />
              <span>Download CV</span>
            </a>
          </div>

          {/* Social Links & Meta */}
          <div



            className="mt-10 flex items-center gap-5 pt-6 border-t border-border-subtle w-full max-w-xl"
          >
            <span className="text-sm font-medium text-content-secondary">Connect</span>
            <div className="flex items-center gap-3">
              <a
                href={personalDetails.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-medium bg-surface-1 text-content-secondary transition-all hover:text-content-primary hover:border-accent hover:bg-surface-2 focus-visible:ring-1 focus-visible:ring-accent"
              >
                <Github size={17} />
              </a>
              <a
                href={personalDetails.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-medium bg-surface-1 text-content-secondary transition-all hover:text-content-primary hover:border-accent hover:bg-surface-2 focus-visible:ring-1 focus-visible:ring-accent"
              >
                <Linkedin size={17} />
              </a>
              <a
                href={personalDetails.huggingface}
                target="_blank"
                rel="noreferrer"
                aria-label="Hugging Face Profile"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-medium bg-surface-1 text-content-secondary transition-all hover:text-content-primary hover:border-accent hover:bg-surface-2 focus-visible:ring-1 focus-visible:ring-accent"
              >
                <span
                  aria-hidden="true"
                  className="size-[17px] shrink-0 bg-current [mask:url('/images/huggingface.svg')_center/contain_no-repeat]"
                />
              </a>
              <a
                href={`mailto:${personalDetails.email}`}
                aria-label="Send Email"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-medium bg-surface-1 text-content-secondary transition-all hover:text-content-primary hover:border-accent hover:bg-surface-2 focus-visible:ring-1 focus-visible:ring-accent"
              >
                <Mail size={17} />
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
