import { personalDetails } from '../data';
import { Github, Linkedin, Mail, ArrowUp, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const scrollToTop = () => {
    document.getElementById('home')?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  };

  return (
    <footer className="border-t border-border-subtle bg-bg-dark/80 px-6 pb-8 pt-12 text-content-secondary">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-8 border-b border-border-subtle pb-8 sm:grid-cols-2 lg:grid-cols-12">
          
          {/* Brand & Closing Pitch (6 cols) */}
          <div className="space-y-4 sm:col-span-2 lg:col-span-6">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-surface-1 border border-border-medium text-accent font-display font-bold text-xs">
                AT
              </div>
              <span className="font-display font-bold text-base text-content-primary">
                {personalDetails.name}
              </span>
            </div>
            
            <div>
              <Link
                to="/chat"
                className="inline-flex items-center gap-2 text-sm font-medium text-accent-light underline underline-offset-4 hover:text-content-primary"
              >
                <Sparkles size={13} />
                <span>Ask my AI assistant a question</span>
              </Link>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="space-y-3 lg:col-span-2">
            <p className="text-sm font-semibold text-content-primary">Portfolio</p>
            <ul className="space-y-2 text-sm">
              <li><Link to="/#skills" className="hover:text-content-primary">Skills</Link></li>
              <li><Link to="/#experience" className="hover:text-content-primary">Experience</Link></li>
              <li><Link to="/#projects" className="hover:text-content-primary">Projects</Link></li>
            </ul>
          </nav>

          {/* Connect & Links (3 cols) */}
          <div className="min-w-0 space-y-3 lg:col-span-4">
            <p className="text-sm font-semibold text-content-primary">Connect</p>
            <div className="flex flex-col items-start space-y-2 text-sm">
              <a
                href={personalDetails.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-content-secondary hover:text-content-primary transition-colors"
              >
                <Github size={14} />
                <span>GitHub</span>
              </a>
              <a
                href={personalDetails.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-content-secondary hover:text-content-primary transition-colors"
              >
                <Linkedin size={14} />
                <span>LinkedIn</span>
              </a>
              <a
                href={personalDetails.huggingface}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-content-secondary hover:text-content-primary transition-colors"
              >
                <span
                  aria-hidden="true"
                  className="size-3.5 shrink-0 bg-current [mask:url('/images/huggingface.svg')_center/contain_no-repeat]"
                />
                <span>Hugging Face</span>
              </a>
              <a
                href={`mailto:${personalDetails.email}`}
                className="inline-flex items-center gap-2 text-content-secondary hover:text-content-primary transition-colors"
              >
                <Mail size={14} className="shrink-0" />
                <span className="break-all">{personalDetails.email}</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-content-faint">
          <p>© {new Date().getFullYear()} {personalDetails.name}</p>
          
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-content-muted hover:text-content-primary transition-colors"
            aria-label="Scroll back to top"
          >
            <span>Back to top</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
