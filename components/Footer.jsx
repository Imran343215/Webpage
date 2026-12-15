import { Icon } from "./Icons";
import { CONTACT, telHref, mailHref, waHref } from "@/lib/site";
import { EmailLink } from "./EmailProvider";

const cols = [
  {
    title: "Company",
    links: ["About", "Work", "Process", "Contact"],
    hrefs: ["/#about", "/#work", "/#process", "/contact"],
    internal: true,
  },
  {
    title: "Services",
    links: ["Corporate Sites", "E-commerce", "B2B & SaaS", "Motion", "Web Apps"],
  },
  {
    title: "Live sites",
    internal: true,
    links: ["MyBeautyWorld", "Pavilion Barbers", "The Fragrance Shop", "Barakat Food", "EF Medispa"],
    hrefs: ["/work/mybeautyworld", "/work/pavilion", "/work/tfs", "/work/barakat", "/work/efmedispa"],
  },
];

const contactCol = {
  title: "Contact",
  links: [CONTACT.phone, CONTACT.email, "WhatsApp us"],
  hrefs: [telHref(), mailHref("Website enquiry"), waHref("Hi! I'd like to discuss a project.")],
  externalLast: true,
};
cols.push(contactCol);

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
              A design &amp; development studio creating high-end websites for
              businesses of every kind — beautiful, animated, and built to perform.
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
                    {c.hrefs && c.hrefs[c.links.indexOf(l)]?.startsWith("mailto:") ? (
                      <EmailLink subject="Website enquiry">{l}</EmailLink>
                    ) : (
                    <a href={c.hrefs ? c.hrefs[c.links.indexOf(l)] : "#top"} {...(c.hrefs && !c.internal && !c.externalLast ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...(c.externalLast && l === "WhatsApp us" ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{l}</a>
                    )}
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