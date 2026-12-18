
import { ArrowRight, Sparkles, TrendingDown } from "lucide-react";

interface HeroProps {
  onStart: () => void;
}

export default function Hero({ onStart }: HeroProps) {
  return (
    <section className="hero" id="about">
      <div className="hero-content">
        <div className="eyebrow">
          <Sparkles size={14} />
          LLM COST INTELLIGENCE
        </div>

        <h1>
          Your AI shouldn't cost
          <span> more than it needs to.</span>
        </h1>

        <p className="hero-description">
          Analyze your LLM usage, discover cheaper model alternatives,
          and uncover hidden savings without sacrificing quality.
        </p>

        <div className="hero-actions">
          <button className="primary-button" onClick={onStart}>
            Analyze my costs
            <ArrowRight size={18} />
          </button>

          <a href="#how-it-works" className="secondary-link">
            See how it works
          </a>
        </div>

        <div className="hero-trust">
          <span><TrendingDown size={16} /> Find hidden savings</span>
          <span>•</span>
          <span>No signup required</span>
        </div>
      </div>

      <div className="hero-visual">
        <div className="visual-card">
          <div className="visual-top">
            <span>Optimization preview</span>
            <span className="live-dot">● Demo</span>
          </div>

          <div className="visual-label">Potential monthly savings</div>

          <div className="visual-savings">$2,840.00</div>

          <div className="visual-positive">
            <TrendingDown size={15} />
            Illustrative example
          </div>

          <div className="visual-divider" />

          <div className="visual-row">
            <span>Current spending</span>
            <strong>$4,200</strong>
          </div>

          <div className="visual-row">
            <span>Optimized spending</span>
            <strong>$1,360</strong>
          </div>

          <div className="visual-bar">
            <div />
          </div>

          <div className="visual-footer">
            <span>Estimated optimization</span>
            <strong>67.6%</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
