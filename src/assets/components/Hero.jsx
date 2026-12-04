import "../styles/Hero.css";

function Hero() {
  return(
    <section className="hero">

      {/* Left Side content */}
      <div className="hero-content">

        <div className="hero-badge">
            ✦ Smart Energy Today. Sustainable Future Tomorrow.
        </div>

        <h1>
          World-class metering,
          technology and <span>innovation</span>
        </h1>

        <p>
          From smart meters to the MomasPay app your customers top up with - designed, built and supported locally.
        </p>

        <div className="hero-buttons">
          <button className="hero-btn">
            Connect with Us
          </button>

          <button className="explore-btn">
            Explore Products
          </button>
        </div>
      
      </div>

      {/* Right side image */}
      <div className="hero-image">
        <img src="/images/hero-image.png" alt="MomasPay customer" />
      </div>
    </section>
  );
}

export default Hero;