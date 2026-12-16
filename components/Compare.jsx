"use client";

import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { Icon } from "./Icons";

// 2 = yes, 1 = partly, 0 = no
const rows = [
  ["Custom design and code", 2, 0, 2],
  ["Fast, SEO-ready performance", 2, 1, 1],
  ["You own the code and content", 2, 1, 1],
  ["AI features and automation", 2, 0, 1],
  ["Direct access to the people building it", 2, 1, 1],
  ["Fixed scope and transparent quote", 2, 2, 1],
  ["Support and updates after launch", 2, 1, 1],
];

const Mark = ({ v }) =>
  v === 2 ? <span className="mk-yes"><Icon name="check" size={14} /></span> : v === 1 ? <span className="mk-part">Partly</span> : <span className="mk-no">—</span>;

export default function Compare() {
  return (
    <section id="compare" className="section compare">
      <div className="container">
        <Reveal className="center">
          <span className="eyebrow"><Icon name="chart" size={14} /> How we compare</span>
          <h2 className="section-title">Why teams choose <span className="gradient-text">Webscape</span></h2>
          <p className="section-sub">A straight comparison with the two usual alternatives.</p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="cmp-scroll">
            <table className="cmp">
              <thead>
                <tr><th /><th className="us">Webscape</th><th>Template / DIY builder</th><th>Typical agency</th></tr>
              </thead>
              <tbody>
                {rows.map(([label, a, b, c]) => (
                  <tr key={label}>
                    <td>{label}</td>
                    <td className="us"><Mark v={a} /></td>
                    <td><Mark v={b} /></td>
                    <td><Mark v={c} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="cmp-note">A general comparison — individual providers vary.</p>
        </Reveal>
      </div>
    </section>
  );
}
