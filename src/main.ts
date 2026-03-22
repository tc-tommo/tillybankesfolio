import './style.css'

const starSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" aria-hidden="true"><path d="M12 2.5l2.2 6.8h7.1l-5.7 4.1 2.2 6.8L12 16.1 6.2 20.2l2.2-6.8L2.7 9.3h7.1L12 2.5z"/></svg>`

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <a class="skip" href="#main">Skip to content</a>
  <header class="site-header">
    <nav aria-label="Primary">
      <a href="#main">Home</a>
      <a href="#about">About</a>
      <a href="#experience">Experience</a>
    </nav>
    <a class="header-mark" href="#main" aria-label="Home">${starSvg}</a>
    <div class="header-actions">
      <a class="btn-outline" href="#contact">Contact Me</a>
      <button type="button" class="icon-btn" aria-label="Search">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
          <circle cx="11" cy="11" r="6"/><path d="M15.5 15.5L20 20"/>
        </svg>
      </button>
      <button type="button" class="icon-btn" aria-label="Profile">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
          <circle cx="12" cy="9" r="3.5"/><path d="M6 19c0-3.3 2.7-6 6-6s6 2.7 6 6"/>
        </svg>
      </button>
    </div>
  </header>
  <main id="main">
    <section class="hero" aria-labelledby="hero-heading">
      <h1 id="hero-heading">Tilly Bankes</h1>
      <p class="hero-tagline">Your human creator of all things seamstress-iness</p>
      <a class="btn-outline" href="#contact">Contact Moi</a>
    </section>
    <section class="testimonials" aria-labelledby="testimonials-heading">
      <h2 id="testimonials-heading" class="visually-hidden">Testimonials</h2>
      <div class="testimonials-grid">
        <div class="testimonials-row testimonials-row--two">
          <figure class="testimonial">
            <blockquote><p>“Quote one goes here.”</p></blockquote>
            <figcaption><cite>Name, role</cite></figcaption>
          </figure>
          <figure class="testimonial">
            <blockquote><p>“Quote two goes here.”</p></blockquote>
            <figcaption><cite>Name, role</cite></figcaption>
          </figure>
        </div>
        <figure class="testimonial testimonial--solo">
          <blockquote><p>“Third quote, centered below.”</p></blockquote>
          <figcaption><cite>Name, role</cite></figcaption>
        </figure>
      </div>
    </section>
  </main>
  <footer class="site-footer">
    <div class="footer-main">
      <div class="footer-brand">
        <a class="header-mark" href="#main" aria-label="Home">${starSvg}</a>
        <nav aria-label="Footer">
          <a href="#main">Home</a>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
        </nav>
      </div>
      <div class="newsletter">
        <h2>Keep up with the tea?</h2>
        <form class="newsletter-form" action="#" method="post">
          <label class="visually-hidden" for="footer-email">Email</label>
          <input id="footer-email" type="email" name="email" placeholder="Email" autocomplete="email" />
          <button type="submit" class="btn-signup">Sign Up</button>
        </form>
        <p class="newsletter-note">Placeholder — hook up your provider and privacy copy.</p>
      </div>
    </div>
    <div class="footer-bar">
      <a href="#">Cookie Settings</a>
      <p class="copy">© ${new Date().getFullYear()}</p>
    </div>
  </footer>
`
