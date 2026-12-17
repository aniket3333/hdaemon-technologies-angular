import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <header class="header">
      <a class="brand" href="#home" aria-label="HDaemon Technologies home">
        <span class="brand-mark">H</span>
        <span>HDAEMON <b>TECHNOLOGIES</b></span>
      </a>
      <button class="menu-toggle" type="button" (click)="menuOpen = !menuOpen" aria-label="Toggle navigation">☰</button>
      <nav [class.open]="menuOpen">
        <a href="#services" (click)="menuOpen = false">Services</a>
        <a href="#expertise" (click)="menuOpen = false">Expertise</a>
        <a href="#process" (click)="menuOpen = false">Our Process</a>
        <a href="#about" (click)="menuOpen = false">About</a>
        <a class="nav-cta" href="#contact" (click)="menuOpen = false">Let's talk <span>↗</span></a>
      </nav>
    </header>

    <main>
      <section class="hero section-wrap" id="home">
        <div class="hero-copy">
          <div class="eyebrow"><span class="pulse"></span> SOFTWARE DEVELOPMENT · AI · CLOUD</div>
          <h1>Engineering<br><span>Tomorrow,</span><br>Today.</h1>
          <p class="hero-text">We turn ambitious ideas into reliable digital products. From custom software to AI-powered experiences, we build technology that moves businesses forward.</p>
          <div class="hero-actions">
            <a class="button button-primary" href="#contact">Start a conversation <span>↗</span></a>
            <a class="text-link" href="#services">Explore what we do <span>↓</span></a>
          </div>
          <div class="hero-note"><span class="note-line"></span> Thoughtful engineering. Measurable impact.</div>
        </div>
        <div class="hero-art" aria-label="Abstract technology illustration">
          <div class="orbit orbit-one"></div><div class="orbit orbit-two"></div>
          <div class="core"><div class="core-inner">H<span>.</span></div></div>
          <div class="float-card card-top"><span class="mini-icon">⌘</span><div><b>Build smarter</b><small>Purpose-built solutions</small></div></div>
          <div class="float-card card-bottom"><span class="status-dot"></span><div><b>Ready for what's next</b><small>Scalable by design</small></div></div>
          <div class="art-caption">IDEAS <span>→</span> IMPACT</div>
        </div>
        <div class="hero-scroll">SCROLL TO DISCOVER <span>↓</span></div>
      </section>

      <section class="trust-strip">
        <div class="section-wrap trust-inner"><span>TECHNOLOGY THAT WORKS FOR YOU</span><div class="trust-items"><b>.NET</b><b>ANGULAR</b><b>REACT</b><b>SQL</b><b>AZURE</b></div></div>
      </section>

      <section class="section-wrap section" id="services">
        <div class="section-kicker">01 / WHAT WE DO</div>
        <div class="section-heading"><h2>Technology built<br>around <em>your ambition.</em></h2><p>We combine product thinking, modern engineering and a practical mindset to solve real business challenges.</p></div>
        <div class="service-grid">
          <article class="service-card"><div class="service-number">01</div><div class="service-icon">⌘</div><h3>Custom Software</h3><p>Purpose-built web applications and business systems designed around the way your team works.</p><a href="#contact">Explore service <span>↗</span></a></article>
          <article class="service-card featured"><div class="service-number">02</div><div class="service-icon">✳</div><h3>AI & Intelligent Apps</h3><p>Bring AI into your workflows with intelligent features, automation and practical integrations.</p><a href="#contact">Explore service <span>↗</span></a></article>
          <article class="service-card"><div class="service-number">03</div><div class="service-icon">◈</div><h3>Cloud & Modernization</h3><p>Build, modernize and scale with cloud-ready architecture and dependable integrations.</p><a href="#contact">Explore service <span>↗</span></a></article>
        </div>
      </section>

      <section class="expertise-section" id="expertise">
        <div class="section-wrap expertise-layout">
          <div><div class="section-kicker">02 / OUR EXPERTISE</div><h2>The right tools.<br><em>The right way.</em></h2><p class="expertise-intro">A modern technology stack, selected to deliver maintainable products, smooth experiences and dependable performance.</p><a class="button button-outline" href="#contact">Discuss your project <span>↗</span></a></div>
          <div class="stack-panel">
            <div class="stack-row"><span>BACKEND</span><div><b>.NET</b><b>C#</b><b>ASP.NET CORE</b></div></div>
            <div class="stack-row"><span>FRONTEND</span><div><b>ANGULAR</b><b>REACT</b><b>TYPESCRIPT</b></div></div>
            <div class="stack-row"><span>DATA</span><div><b>SQL SERVER</b><b>REST APIs</b><b>DAPPER</b></div></div>
            <div class="stack-row"><span>CLOUD & AI</span><div><b>AZURE</b><b>AZURE OPENAI</b><b>LLM INTEGRATION</b></div></div>
          </div>
        </div>
      </section>

      <section class="section-wrap section" id="about">
        <div class="section-kicker">03 / WHY HDAEMON</div>
        <div class="why-layout"><h2>More than code.<br><em>A technology partner.</em></h2><div class="why-content"><p class="large-copy">Good software should make work simpler, decisions clearer and growth easier.</p><div class="why-points"><div><span>01</span><p><b>Business-first thinking</b><small>We start with the problem, not the technology.</small></p></div><div><span>02</span><p><b>Built to grow</b><small>Clean foundations that can evolve with your needs.</small></p></div><div><span>03</span><p><b>Clear collaboration</b><small>Practical communication from first idea to delivery.</small></p></div></div></div></div>
      </section>

      <section class="process-section" id="process">
        <div class="section-wrap section"><div class="section-kicker">04 / HOW WE WORK</div><div class="section-heading"><h2>From first thought<br>to <em>what's next.</em></h2><p>A clear, collaborative process keeps every project focused and moving forward.</p></div>
          <div class="process-grid"><div><span>01</span><h3>Discover</h3><p>Understand your goals, users and challenges.</p></div><div><span>02</span><h3>Define</h3><p>Shape the solution, scope and delivery plan.</p></div><div><span>03</span><h3>Develop</h3><p>Build, test and refine with regular feedback.</p></div><div><span>04</span><h3>Deliver</h3><p>Launch with confidence and keep improving.</p></div></div>
        </div>
      </section>

      <section class="section-wrap section contact-section" id="contact">
        <div class="contact-card"><div class="section-kicker">05 / LET'S BUILD SOMETHING</div><h2>Have an idea?<br><em>Let's make it real.</em></h2><p>Tell us what you're working on. We'll start with a conversation and explore how technology can help.</p><a class="button button-primary" href="mailto:anikethiware3@gmail.com?subject=Project%20Enquiry">Start a conversation <span>↗</span></a><div class="contact-orb"></div></div>
      </section>
    </main>

    <footer><div class="section-wrap footer-inner"><a class="brand" href="#home"><span class="brand-mark">H</span><span>HDAEMON <b>TECHNOLOGIES</b></span></a><span>Engineering Tomorrow, Today.</span><a href="mailto:anikethiware3@gmail.com">anikethiware3@gmail.com</a><small>© 2026 HDaemon Technologies. All rights reserved.</small></div></footer>
  `,
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  menuOpen = false;
}
