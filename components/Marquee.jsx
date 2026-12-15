const brands = [
  "MyBeautyWorld",
  "Pavilion Barbers",
  "The Fragrance Shop",
  "Barakat Food",
  "EF Medispa",
  "Next.js",
  "AI assistants",
  "E-commerce",
  "Booking flows",
  "Framer Motion",
  "Node & Express",
];

export default function Marquee() {
  const row = [...brands, ...brands];
  return (
    <section className="marquee-section" aria-label="Companies we work with">
      <p className="marquee-label">Built for real businesses · Shipped to production</p>
      <div className="marquee">
        <div className="marquee-track">
          {row.map((b, i) => (
            <span className="marquee-item" key={i}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
                <path
                  d="M9 1l2.2 5.8L17 9l-5.8 2.2L9 17l-2.2-5.8L1 9l5.8-2.2L9 1z"
                  fill="currentColor"
                  opacity="0.6"
                />
              </svg>
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}