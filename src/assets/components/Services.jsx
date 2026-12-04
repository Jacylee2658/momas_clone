import "../styles/Services.css";

function Services() {
  return (
    <section className="services" id="services">
      <h2 className="services-title">
        Our <span>Services</span>
      </h2>
      <p className="services-subtitle">
        We make energy access simple, smart, and reliable for homes and
        businesses.
      </p>

      <div className="services-grid">
        <article className="service-card">
          <div className="service-icon">
            <img src="/images/icons/Featured icon.png" alt="" />
          </div>
          <h3 className="service-name">Meter Manufacturing & Repair</h3>
          <p className="service-text">
            MEMMCOL goes beyond meter manufacturing, with experts skilled in
            detecting, troubleshooting, and resolving both hardware and
            software issues.
          </p>
        </article>

        {/* Only this card has "featured" */}
        <article className="service-card featured">
          <div className="service-icon">
            <img src="/images/icons/Featured icon (1).png" alt="" />
          </div>
          <h3 className="service-name">Meter Installation</h3>
          <p className="service-text">
            Through Momas Systems, MEMMCOL is the first wholly indigenous
            company to deploy, install, and manage prepaid metering solutions
            for Nigeria’s Power Holding Company.
          </p>
        </article>

        <article className="service-card">
          <div className="service-icon">
            <img src="/images/icons/Featured icon (2).png" alt="" />
          </div>
          <h3 className="service-name">Energy Management</h3>
          <p className="service-text">
            To address power loss from poor substation connections, Momas
            developed solutions to measure consumption, optimize load, and
            remotely control.
          </p>
        </article>

        <article className="service-card">
          <div className="service-icon">
            <img src="/images/icons/Featured icon (3).png" alt="" />
          </div>
          <h3 className="service-name">24/7 Customer Service</h3>
          <p className="service-text">
            The MEMMCOL Customer Care Centre offers a dedicated single point
            of contact, providing prompt assistance and building strong,
            lasting relationships with customers.
          </p>
        </article>

        <article className="service-card">
          <div className="service-icon">
            <img src="/images/icons/Featured icon (4).png" alt="" />
          </div>
          <h3 className="service-name">Consultancy Services</h3>
          <p className="service-text">
            We provide consultancy from research to execution for utilities
            and institutions, offering guidance and tailored software
            solutions designed to meet specific user needs.
          </p>
        </article>

        <article className="service-card">
          <div className="service-icon">
            <img src="/images/icons/Featured icon (5).png" alt="" />
          </div>
          <h3 className="service-name">Research & Development</h3>
          <p className="service-text">
            Momas has grown through strong technical expertise and a dedicated
            R&D team, creating innovative, efficient, and sustainable products
            that meet user needs globally.
          </p>
        </article>
      </div>
    </section>
  );
}

export default Services;