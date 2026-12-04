// One reusable footer column.
// Footer.jsx tells it: the title, whether it is open, what to do on click,
// and (as "children") the links to show inside it.
function FooterColumn({ title, isOpen, onToggle, children }) {
  return (
    <div className={isOpen ? "footer-column open" : "footer-column"}>
      <button
        className="footer-heading"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        {title}
        <span className="footer-toggle-icon">{isOpen ? "−" : "+"}</span>
      </button>

      {/* children = whatever was placed between <FooterColumn> and </FooterColumn> */}
      <ul className="footer-links">{children}</ul>
    </div>
  );
}

export default FooterColumn;