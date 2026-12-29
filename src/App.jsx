import { useState } from "react";
import { ArrowUpRight, Copy, Check } from "lucide-react";

const projects = [
  {
    number: "01",
    type: "SHOPIFY STORE REDESIGN",
    name: "Wild Like Me",
    description:
      "A complete Shopify store redesign for an artisan apothecary brand. Rebuilt the storefront with a refined visual identity, improved navigation, and thoughtfully designed product and collection pages.",
    image: "/images/wild-like-me.png",
    url: "https://wildlikemeco.com/",
  },
  {
    number: "02",
    type: "HOMEPAGE & PRODUCT PAGE REFRESH",
    name: "Good Form Foods",
    description:
      "Refreshed the homepage and product pages for a food and beverage brand, improving visual presentation, product discovery, and the overall shopping experience.",
    image: "/images/good-form-foods.png",
    url: "https://goodformfoods.com/",
  },
  {
    number: "03",
    type: "SHOPIFY STORE DEVELOPMENT",
    name: "Glochi",
    description:
      "Designed and built a complete Shopify storefront for a skincare brand, creating a clean, minimal shopping experience that reflects its premium brand identity.",
    image: "/images/glochi.png",
    url: "https://glochi.com.au/",
  },
  {
    number: "04",
    type: "SHOPIFY STORE DEVELOPMENT",
    name: "Magnalure",
    description:
      "Built a complete Shopify ecommerce store for a magnetic fishing and outdoor accessories brand, creating a polished storefront to showcase its products and simplify the shopping experience.",
    image: "/images/magnalure.png",
    url: "https://magnalure.com/",
  },
];

const services = [
  "Shopify Store Design & Development",
  "Custom Liquid Development",
  "Figma to Shopify",
  "Store Redesign",
  "CRO & Conversion Optimization",
  "Performance Optimization",
];

const reviews = [
  {
    quote:
      "I had a great experience working with Shahriar Jubayer Eshat while redesigning and streamlining my website to convert sales better. His communication was always clear and fast. He took the time to make all of the changes I had asked for. I will continue to use him for projects in the future.",
    name: "Sierra Doran",
    role: "Founder, Wild Like Me",
    initials: "SM",
  },
  {
    quote:
      "Overall great experience and will come back when I need another website upgrade. Great communication. Worked fast. Has given additional support after the work was completed. Reasonable price. Highly recommend.",
    name: "Megan Benzik & Austin O'Neal",
    role: "Founders, Good Form Foods",
    initials: "MA",
  },
  // {
  //   quote:
  //     "He translated our minimal skincare identity straight into Shopify without losing any polish. Clean code, great attention to typography, and launched right on schedule.",
  //   name: "Amina Lin",
  //   role: "Creative Director, Glochi",
  //   initials: "AL",
  // },
];

function Navbar() {
  return (
    <header className="navbar">
      <a className="wordmark" href="#top">
        ESHAT JUBAYER
      </a>
      <nav aria-label="Main navigation">
        <a href="#projects">PROJECTS</a>
        <a href="#reviews">REVIEWS</a>
        <a href="#about">ABOUT</a>
        <a href="#contact">CONTACT</a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="intro-line">
        <div className="profile-wrap">
          <img
            className="profile"
            src="/images/profile.jpg"
            alt="Eshat Jubayer"
          />
          <div>
            <p className="eyebrow">SHOPIFY DESIGNER & DEVELOPER</p>
            <p className="profile-name">Eshat Jubayer</p>
          </div>
        </div>
        <span className="availability">
          <i /> AVAILABLE FOR WORK
        </span>
      </div>
      <h1>
        I build Shopify
        <br />
        experiences.
      </h1>
      <p className="hero-copy">
        Shopify designer and developer with 7+ years of experience. A Shopify
        expert across store design, custom Liquid development and
        Figma-to-Shopify builds — creating storefronts that look premium and
        convert.
      </p>
      <div className="hero-actions">
        <a className="button button-dark" href="#projects">
          View selected projects
        </a>
        <a className="button button-light" href="#contact">
          Get in touch
        </a>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="projects section" id="projects">
      <div className="section-heading">
        <h2>Selected Projects</h2>
        <span className="eyebrow">04 STORES</span>
      </div>
      <div className="project-list">
        {projects.map((project) => (
          <article className="project" key={project.number}>
            <div className="project-info">
              <p className="eyebrow">
                {project.number} — {project.type}
              </p>
              <h3>{project.name}</h3>
              <p className="project-description">{project.description}</p>
              <a
                className="demo-link"
                href={project.url}
                target="_blank"
                rel="noreferrer"
              >
                Demo <ArrowUpRight size={12} strokeWidth={1.7} />
              </a>
            </div>
            <a
              className={`project-image project-image-${project.number}`}
              href={project.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${project.name} website`}
            >
              <img
                src={project.image}
                alt={`${project.name} Shopify storefront preview`}
              />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section className="reviews section" id="reviews">
      <div className="section-heading">
        <div>
          <h2>Client Reviews</h2>
          <p className="reviews-intro">
            Notes from founders and eCommerce teams I've partnered with on store
            builds and redesigns.
          </p>
        </div>
        <span className="eyebrow">KIND WORDS</span>
      </div>

      <div className="review-grid">
        {reviews.map((review) => (
          <article className="review-card" key={review.name}>
            <div className="review-top">
              <span className="review-stars" aria-label="5 out of 5 stars">
                ★★★★★
              </span>
              <span className="verified-badge">Verified</span>
            </div>
            <p className="review-quote">"{review.quote}"</p>
            <div className="review-author">
              <span className="review-avatar">{review.initials}</span>
              <div>
                <strong>{review.name}</strong>
                <small>{review.role}</small>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about section" id="about">
      <h2>About</h2>
      <p className="about-copy">
        I'm a Shopify designer and developer with 7+ years of experience
        building ecommerce stores end to end. Considered typography, clean
        Liquid, and a storefront that feels premium and is effortless to shop.
      </p>
      <div className="services-grid">
        {services.map((service, index) => (
          <div className="service" key={service}>
            <span className="service-number">0{index + 1}</span>
            {service}
          </div>
        ))}
      </div>
    </section>
  );
}

function Elsewhere() {
  const links = [
    {
      name: "LinkedIn",
      handle: "shahriar-jubayer-eshat",
      href: "https://linkedin.com/in/shahriar-jubayer-eshat/",
    },
    {
      name: "Instagram",
      handle: "@eshat.dev",
      href: "https://instagram.com/eshat.dev",
    },
    {
      name: "Contra",
      handle: "eshatjubayer22_yk8d2wpk",
      href: "https://contra.com/eshatjubayer22_yk8d2wpk",
    },
  ];

  return (
    <section className="elsewhere section">
      <h2>Elsewhere</h2>
      <div className="social-grid">
        {links.map((link) => (
          <a
            className="social-card"
            href={link.href}
            target="_blank"
            rel="noreferrer"
            key={link.name}
          >
            <span>{link.name}</span>
            <ArrowUpRight size={13} />
            <small>{link.handle}</small>
          </a>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const email = "eshatjubayer22@outlook.com";

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <footer className="contact section" id="contact">
      <h2>Contact</h2>
      <p>
        Have a store to build or rebuild? The fastest way to reach me is
        <br className="desktop-break" /> email.
      </p>

      <div className="email-row">
        <a className="email-link" href={`mailto:${email}`}>
          {email}
        </a>
        <button
          className="copy-button"
          type="button"
          onClick={copyEmail}
          aria-label="Copy email address"
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      <div className="footer-bottom">
        <span>© 2026 ESHAT JUBAYER</span>
        <div>
          <a
            href="https://linkedin.com/in/shahriar-jubayer-eshat/"
            target="_blank"
            rel="noreferrer"
          >
            LINKEDIN
          </a>
          <a
            href="https://instagram.com/eshat.dev"
            target="_blank"
            rel="noreferrer"
          >
            INSTAGRAM
          </a>
          <a
            href="https://contra.com/eshatjubayer22_yk8d2wpk"
            target="_blank"
            rel="noreferrer"
          >
            CONTRA
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <main className="page-shell">
      <Navbar />
      <Hero />
      <Projects />
      <Reviews />
      <About />
      <Elsewhere />
      <Contact />
    </main>
  );
}
