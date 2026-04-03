import './Hero.css';

export default function Hero({ dict }: { dict: any }) {
  return (
    <section className="hero fade-in-element">
      <div className="container hero-container">
        <div className="hero-content">
          <h1>
            {dict.hero.title1} <br/>
            <span className="text-gradient">{dict.hero.title2}</span>
          </h1>
          <p className="hero-subtitle">{dict.hero.subtitle}</p>
          <a href="#contact" className="hero-cta">
            {dict.hero.cta}
          </a>
        </div>
        <div className="hero-visual">
          <div className="glow-orb"></div>
          <div className="glass-card mockup-card">
            <div className="mockup-header">
              <span></span><span></span><span></span>
            </div>
            <div className="mockup-body"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
