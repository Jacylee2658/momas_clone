import "../styles/Intro.css";

function Intro() {
  return (
    <section className="intro">
      <p className="intro-text">
        We combine creative design, technical expertise, and attention to
        detail to turn your vision into reality. With proactive service and
        continuous performance monitoring, we strive to set the industry
        benchmark, always keeping you at the center of everything we do.
      </p>

      <div className="gallery">
        <img src="/images/gallery/Frame 369.png" alt="Technician installing a meter" className="gallery-photo" />
        <img src="/images/gallery/Frame 370.png" alt="Engineers working on circuit boards" className="gallery-photo" />
        <img src="/images/gallery/Frame 371.png" alt="Technician at a meter testing bench" className="gallery-photo" />
        <img src="/images/gallery/Frame 372.png" alt="Team assembling meters" className="gallery-photo" />
        <img src="/images/gallery/Frame 374.png" alt="Staff in the MEMMCOL factory" className="gallery-photo" />
        <img src="/images/gallery/Frame 375.png" alt="Staff in the MEMMCOL factory" className="gallery-photo" />
      </div>
    </section>
  );
}

export default Intro;