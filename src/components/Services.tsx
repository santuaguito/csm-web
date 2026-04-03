import './Services.css';

export default function Services({ dict }: { dict: any }) {
  return (
    <section id="services" className="section services">
      <div className="container">
        <h2 className="section-title text-gradient">{dict.services.title}</h2>
        
        <div className="services-grid">
          <div className="service-card glass-card fade-in-element">
            <div className="service-icon">✦</div>
            <h3>{dict.services.design.title}</h3>
            <p>{dict.services.design.desc}</p>
          </div>
          
          <div className="service-card glass-card fade-in-element" style={{ animationDelay: '0.2s' }}>
            <div className="service-icon">⚡</div>
            <h3>{dict.services.performance.title}</h3>
            <p>{dict.services.performance.desc}</p>
          </div>
          
          <div className="service-card glass-card fade-in-element" style={{ animationDelay: '0.4s' }}>
            <div className="service-icon">⚲</div>
            <h3>{dict.services.seo.title}</h3>
            <p>{dict.services.seo.desc}</p>
          </div>
        </div>

        <div id="benefits" className="benefits fade-in-element" style={{ animationDelay: '0.6s' }}>
          <h2 className="section-title">{dict.benefits.title}</h2>
          <ul className="benefits-list">
            <li><span>✓</span> {dict.benefits.b1}</li>
            <li><span>✓</span> {dict.benefits.b2}</li>
            <li><span>✓</span> {dict.benefits.b3}</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
