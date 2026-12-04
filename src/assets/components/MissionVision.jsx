import "../styles/MissionVision.css";

function MissionVision() {
  return (
    <section className="about" id="about">
      {/* ---------- Mission ---------- */}
      <div className="about-row">
        <div className="about-text">
          <img
          src="/images/30575 1.png"
          alt="Handshake over a digital world map"
          className="about-image"
        />

          <img src="/images/icons/Featured icon (6).png" alt="" className="about-icon" />
          <h2 className="about-title">
            <span>Our</span> Mission
          </h2>
          <p>
            To be the most innovative utility solution provider through the
            deployment of appropriate technologies to maximize benefits for
            our stakeholders.
          </p>
        </div>
      </div>

      <img src="/images/2148106997 1.png" alt="" className="about-curve" />

      {/* ---------- Vision ---------- */}
      <div className="about-row reverse">
        <div className="about-text">
          <img src="/images/Featured icon.png" alt="" className="about-icon" />
          <h2 className="about-title">
            <span>Our</span> Vision
          </h2>
          <p>
            To be a global manufacturer of metering and technological
            solutions of first choice that is committed to continuous
            innovations.
          </p>
        </div>
      </div>
    </section>
  );
}

export default MissionVision;