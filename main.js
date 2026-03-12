import './style.css';

document.body.classList.add('grain');

document.querySelector('#app').innerHTML = `
  <header class="header hairlines">
    <nav class="nav-container glass">
      <div class="logo">/ DUNCAN</div>
      <div class="nav-links">
        <a href="#problem">Problem</a>
        <a href="#solution">Solution</a>
        <a href="#value">Value</a>
        <a href="#contact" class="cta-mini">Get Started</a>
      </div>
    </nav>
  </header>

  <main>
    <section id="hero" class="hero hairlines">
      <div class="glow-gradient"></div>
      <div class="hero-content">
        <div class="eyebrow functional">[ AI AUTOMATION ]</div>
        <h1 class="hero-title">/ Intelligence Backed by Real-Time Clarity</h1>
        <p class="hero-subtitle">Capture signals, analyze intent, and automate workflows effortlessly.</p>
        <div class="hero-actions">
          <button class="btn btn-primary">Start Building</button>
          <button class="btn btn-ghost">View Docs</button>
        </div>
      </div>
      <div class="bg-grid"></div>
    </section>

    <section id="problem" class="problem grid-modular hairlines">
      <div class="grid-item problem-card glass">
        <div class="label functional">STEP 01</div>
        <h3>Inefficient Workflows</h3>
        <p>Your current processes are slow and prone to human error.</p>
      </div>
      <div class="grid-item problem-card glass">
        <div class="label functional">STEP 02</div>
        <h3>Data Silos</h3>
        <p>Information is scattered, making it impossible to act fast.</p>
      </div>
      <div class="grid-item problem-card glass">
        <div class="label functional">STEP 03</div>
        <h3>Missing Insights</h3>
        <p>Without real-time clarity, you're flying blind.</p>
      </div>
    </section>

    <section id="value" class="value-stack hairlines">
      <div class="glow-gradient" style="background: radial-gradient(circle at 80% 20%, rgba(208, 13, 0, 0.05) 0%, transparent 60%);"></div>
      <div class="container container-narrow">
        <div class="eyebrow functional">VALUE STACK</div>
        <h2 class="section-title">/ Everything you need to scale.</h2>
        <div class="value-tiers grid-modular">
          <div class="value-tier glass">
            <h4>Tier 01: Core Engine</h4>
            <p>Seamless orchestration between AI and code.</p>
            <div class="price-indicator">$499 Value</div>
          </div>
           <div class="value-tier glass">
            <h4>Tier 02: Advanced Scrapers</h4>
            <p>High-fidelity data extraction at scale.</p>
            <div class="price-indicator">$799 Value</div>
          </div>
           <div class="value-tier glass">
            <h4>Tier 03: Custom Directives</h4>
            <p>Tailored SOPs for your business logic.</p>
            <div class="price-indicator">$1,200 Value</div>
          </div>
        </div>
        <div class="value-summary glass">
          <div class="total-value">Total Value: $2,498</div>
          <div class="actual-price">Your Price: $997</div>
          <button class="btn btn-primary">Secure This Deal</button>
        </div>
      </div>
    </section>

    <section id="proof" class="social-proof hairlines">
      <div class="container">
        <div class="label functional">SOCIAL PROOF</div>
        <div class="testimonials grid-modular">
          <div class="testimonial glass">
            <p>"The 3-layer architecture changed everything for us. 90%+ success rates in production."</p>
            <div class="author">/ Duncan A.</div>
          </div>
          <div class="testimonial glass">
            <p>"Beautifully designed and functionally superior to anything we've used before."</p>
            <div class="author">/ Sarah J.</div>
          </div>
        </div>
      </div>
    </section>

    <section id="transform" class="transformation hairlines">
      <div class="bg-grid opacity-20"></div>
      <div class="container">
        <div class="eyebrow functional">TRANSFORMATION</div>
        <div class="timeline grid-modular">
          <div class="step glass">
            <div class="step-num">01</div>
            <h5>Quick Win</h5>
            <p>Setup initial directives and see results in 24h.</p>
          </div>
          <div class="step glass">
             <div class="step-num">02</div>
            <h5>Compound</h5>
            <p>System self-anneals and handles edge cases.</p>
          </div>
          <div class="step glass">
             <div class="step-num">03</div>
            <h5>10X</h5>
            <p>Full scale automation with zero manual intervention.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="secondary-cta" class="cta-secondary glass">
       <div class="avatar-stack">
        <img src="https://i.pravatar.cc/40?u=1" alt="Avatar">
        <img src="https://i.pravatar.cc/40?u=2" alt="Avatar">
        <img src="https://i.pravatar.cc/40?u=3" alt="Avatar">
      </div>
      <h2>Ready to automate your future?</h2>
      <button class="btn btn-primary">Yes, Let's Build</button>
    </section>
  </main>

  <footer class="footer hairlines">
    <div class="footer-content">
      <div class="footer-logo">/ DUNCAN</div>
      <p>&copy; 2026 Neo-Bauhaus AI. All rights reserved.</p>
    </div>
  </footer>
`;
