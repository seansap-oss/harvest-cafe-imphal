import { useEffect, useState } from "react";
import "./App.css";

const heroSlides = [
  "/images/Hero/hero 6.jpg",
  "/images/Cafe/cafe 1.jpg",
  "/images/Food/food 1.jpg",
  "/images/Cafe/Cafe 2.jpg",
];

const images = {
  cafe1: "/images/Cafe/cafe 1.jpg",
  cafe2: "/images/Cafe/Cafe 2.jpg",
  cafe3: "/images/Cafe/cafe 3.jpg",
  food1: "/images/Food/food 1.jpg",
  food2: "/images/Food/food images.jpg",
  food3: "/images/Food/images.jpg",
  life: "/images/Lifestyle/481083566_601146846257017_3440822070042338651_n.jpg",
};

function App() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="site">
      <header className="header">
        <a className="brand" href="#home">
          <img src="/images/logo.png" alt="Harvest Cafe" className="brand-logo" />

          <div className="brand-text">
            <span>Harvest</span>
            <small>Cafe x Kitchen</small>
          </div>
        </a>

        <nav>
          <a href="#experience">Experience</a>
          <a href="#menu">Menu</a>
          <a href="#gallery">Gallery</a>
          <a href="#visit">Visit</a>
        </nav>

        <a className="header-button" href="#menu">Explore Menu</a>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="hero-copy">
            <p className="label">Specialty Cafe · Imphal</p>

            <h1>
              Where every meal
              <br />
              feels like home.
            </h1>

            <p className="hero-story">
              Harvest Cafe x Kitchen was created as a garden retreat within the
              city — a place where good food, thoughtful design, and meaningful
              conversations come together. Inspired by slower living and warm
              hospitality, Harvest invites guests to pause, reconnect, and enjoy
              the simple pleasure of gathering well.
            </p>

            <div className="hero-actions">
              <a href="#menu" className="dark-button">Explore the Menu</a>
              <a href="#visit" className="text-button">Plan your visit</a>
            </div>

            <div className="hero-stats">
              <div><strong>Garden</strong><span>Dining</span></div>
              <div><strong>Brunch</strong><span>Culture</span></div>
              <div><strong>Warm</strong><span>Hospitality</span></div>
            </div>
          </div>

          <div className="hero-frame">
            {heroSlides.map((slide, index) => (
              <img
                key={slide}
                src={slide}
                alt="Harvest Cafe"
                className={index === activeSlide ? "active" : ""}
              />
            ))}
            <span>Harvest moments</span>
          </div>
        </section>

        <section id="experience" className="experience-section">
          <div className="section-intro">
            <p className="label">Zoned Seating & Experience</p>
            <h2>A space designed around the way you unwind.</h2>
          </div>

          <div className="experience-grid">
            <article>
              <img src={images.cafe1} alt="Garden dining" />
              <h3>Garden Dining</h3>
              <p>Open-air calm, soft greens, warm evenings, and long conversations.</p>
            </article>

            <article>
              <img src={images.food1} alt="Weekend plates" />
              <h3>Weekend Plates</h3>
              <p>Fresh brunch, comforting food, and coffee served with care.</p>
            </article>

            <article>
              <img src={images.life} alt="Cafe moments" />
              <h3>Cafe Moments</h3>
              <p>A place for friends, families, creators, and quiet corners.</p>
            </article>
          </div>
        </section>

        <section id="menu" className="menu-feature">
          <p className="label">Inside Harvest</p>
          <h2>A room made for lingering.</h2>
          <p>
            From the first pour to the last bite, every corner is built around
            warmth, fresh food, quiet beauty, and the people who fill it.
          </p>

          <div className="menu-layout">
            <div className="large-photo"><img src={images.cafe2} alt="" /><span>The common room</span></div>
            <div className="small-photo"><img src={images.food2} alt="" /><span>Garden bowls</span></div>
            <div className="small-photo"><img src={images.food3} alt="" /><span>Daily plates</span></div>
            <div className="small-photo"><img src={images.food1} alt="" /><span>Brewed by hand</span></div>
            <div className="small-photo"><img src={images.cafe3} alt="" /><span>Quiet corners</span></div>
          </div>
        </section>

        <section className="owner-note">
          <p className="label">From Harvest</p>
          <h2>Not every cafe is built for speed. Some are built for conversations.</h2>
          <p>
            Harvest feels personal because it is designed around simple things:
            food that comforts, coffee that slows the day, greenery that softens
            the city, and a space where guests feel invited to stay longer.
          </p>
        </section>

        <section id="gallery" className="gallery-section">
          <div className="section-intro">
            <p className="label">Photo Journal</p>
            <h2>Food, light, garden corners, and moments worth remembering.</h2>
          </div>

          <div className="journal-grid">
            <img src={heroSlides[0]} alt="" />
            <img src={images.food1} alt="" />
            <img src={images.food2} alt="" />
            <img src={images.cafe1} alt="" />
            <img src={images.life} alt="" />
          </div>
        </section>

        <section className="future-section">
          <p className="label">Built For The Next Step</p>
          <h2>More than a website. A future cafe platform.</h2>

          <div className="future-grid">
            <div>QR Ordering</div>
            <div>Customer Reviews</div>
            <div>Rewards Program</div>
            <div>iOS & Android Ready</div>
          </div>
        </section>

        <section id="visit" className="visit">
          <p className="label">Visit Us</p>
          <h2>Harvest Cafe x Kitchen</h2>
          <p>Imphal, Manipur</p>

          <a className="dark-button" href="https://www.instagram.com/harvestcafeimphal/" target="_blank" rel="noreferrer">
            View Instagram
          </a>
        </section>
      </main>

      <footer className="footer">
        <p>Designed & Developed by</p>
        <h3>Av<span>i</span>T Solutions</h3>
        <small>Websites • Mobile Apps • Custom Software • Audio Visual Complete Solutions</small>
        <a href="https://www.avitsolutions.tech" target="_blank" rel="noreferrer">
          www.avitsolutions.tech
        </a>
      </footer>
    </div>
  );
}

export default App;
