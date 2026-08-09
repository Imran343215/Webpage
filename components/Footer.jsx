import { Icon } from "./Icons";

const cols = [
  {
    title: "Company",
    links: ["About", "Work", "Process", "Careers", "Contact"],
  },
  {
    title: "Services",
    links: ["Corporate Sites", "B2B Platforms", "E-commerce", "Web Apps", "CRO"],
  },
  {
    title: "Resources",
    links: ["Case Studies", "Blog", "Pricing", "FAQ", "Partnerships"],
  },
];

const socials = ["twitter", "linkedin", "dribbble"];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#top" className="brand">
              <span className="brand-mark">
                <Icon name="spark" size={18} />
              </span>
              Webscape<span className="gradient-text">.</span>
            </a>
            <p>
              We design and build websites and B2B platforms that turn
              attention into revenue.
            </p>
            <div className="socials">
              {socials.map((s) => (
                <a key={s} href="#top" aria-label={s} className="social-btn">
                  <Icon name="globe" size={17} />
                  <span className="sr-only">{s}</span>
                </a>
              ))}
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title} className="footer-col">
              <h4>{c.title}</h4>
              <ul>
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#top">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Webscape Studio. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#top">Privacy</a>
            <a href="#top">Terms</a>
            <a href="#top" aria-label="Back to top">
              <Icon name="arrow" size={15} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}