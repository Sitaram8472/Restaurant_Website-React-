import "./Header.css";
import logo from "../../assets/image/logo.png";

export default function HeaderSection() {
  const NavLinks = [
    { href: "/", label: "Home" },
    { href: "/About", label: "About" },
    { href: "/Gallery", label: "Gallery" },
    { href: "/Service", label: "Service" },
    { href: "/Contact", label: "Contact" },
  ];

  return (
    <header className="Header">
      <nav className="nav">
        <img src={logo} alt="Logo" />
        <ul className="nav-link">
          {NavLinks.map((link, index) => (
            <li key={index}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        <a href="/login" className="login">
          <i className="fa-solid fa-user-plus"></i>
        </a>
      </nav>
    </header>
  );
}
