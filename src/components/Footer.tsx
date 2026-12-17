import { CONTACT } from "../config";

const COLUMNS = [
  {
    heading: "Product",
    links: [
      { label: "How it works", href: "#how-it-works" },
      { label: "The offer", href: "#offer" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    heading: "Built for",
    links: ["Food", "Beverages", "Household goods", "Fresh produce", "Personal care"].map((label) => ({
      label,
      href: "#contact",
    })),
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: CONTACT.aboutUrl },
      { label: "Contact", href: "#contact" },
      { label: "Privacy", href: CONTACT.privacyUrl },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="sf">
      <div className="sf__shell">
        <div className="sf__top">
          <div className="sf__brand">
            <a className="sf__logo" href="#top" aria-label="Buyisa home">
              BUYISA<span aria-hidden="true">•</span>
            </a>
            <p className="sf__tagline">Get back what retailers take.</p>
          </div>
          {COLUMNS.map((column) => (
            <nav className="sf__col" aria-label={column.heading} key={column.heading}>
              <h2 className="sf__heading">{column.heading}</h2>
              <ul>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="sf__bottom">
          <p>© {new Date().getFullYear()} Buyisa. Examples on this page are illustrative.</p>
          <p>South Africa</p>
        </div>
      </div>
    </footer>
  );
}
