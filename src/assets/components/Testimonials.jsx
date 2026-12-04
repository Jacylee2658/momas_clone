import "../styles/Testimonials.css";

function Testimonials() {
  return (
    <section className="testimonials-section">
      <div className="testimonials-container">
        
        {/* Header Row */}
        <div className="testimonials-header">
          <div>
            <h2 className="testimonials-title">Testimonials</h2>
            <p className="testimonials-subtitle">Don't just take our word for it.</p>
          </div>
          
          {/* Arrow Buttons */}
          <div className="testimonial-arrows">
            <button className="arrow-btn prev">&larr;</button>
            <button className="arrow-btn next">&rarr;</button>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="testimonials-grid">
          
          {/* Card 1 (Active by default) */}
          <article className="testimonial-card active">
            <p className="testimonial-quote">
              They stand out as a truly local manufacturer, with homegrown innovations led by Engr. Balogun and a hands-on, technical leadership team creating impactful solutions. They stand out as a truly local manufacturer, with homegrown innovations led by Engr.
            </p>
            <div className="testimonial-author">
              <img src="/images/customer/Group 48095423.png" alt="Khalil Halilu" className="author-img" />
              <div>
                <h4 className="author-name">Khalil Halilu</h4>
                <p className="author-title">EVC & CEO NASENI</p>
              </div>
            </div>
          </article>

          {/* Card 2 */}
          <article className="testimonial-card">
            <p className="testimonial-quote">
              The key thing for them is that they are a local manufacturer, when I say that, it means that a lot of their technology, innovations is mostly, I know the chairman, Engr Balogun, I know he is not only a business man but he is also technically very engaged and so are some of the other directors and even the management so my view is that as a company, they look inwards a lot.
            </p>
            <div className="testimonial-author">
              <img src="/images/customer/Group 48095423 (1).png" alt="ENGR Adeoye Fadeyibi" className="author-img" />
              <div>
                <h4 className="author-name">ENGR Adeoye Fadeyibi</h4>
                <p className="author-title">MD Eko Disco</p>
              </div>
            </div>
          </article>

          {/* Card 3 */}
          <article className="testimonial-card">
            <p className="testimonial-quote">
              Momas is one of the foremost indigenous meter manufacturing companies in this country. They have shown capacity and efficiency in that field. They are the topmost now in the country and I'm so happy that an indigenous manufacturing company can comfortably compete with international standard.
            </p>
            <div className="testimonial-author">
              <img src="/images/customer/Group 48095423 (2).png" alt="Mr Chinyeaka Ohaa" className="author-img" />
              <div>
                <h4 className="author-name">Mr Chinyeaka Ohaa</h4>
                <p className="author-title">Perm. Sec. Fed. Min. of Power, Abuja</p>
              </div>
            </div>
          </article>

        </div>

      </div>
    </section>
  );
}

export default Testimonials;