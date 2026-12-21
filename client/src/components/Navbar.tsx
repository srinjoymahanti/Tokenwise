
import { Zap } from "lucide-react";
import { FaGithub } from "react-icons/fa";

interface NavbarProps {
  showLinks?: boolean;
}

export default function Navbar({
  showLinks = true
}: NavbarProps) {
  return (
    <nav className="navbar">
      <a href="#" className="brand">
        <span className="brand-icon">
          <Zap size={21} fill="currentColor" />
        </span>
        <span>tokenwise</span>
      </a>

      {showLinks && (
  <div className="nav-links">
    <a href="#how-it-works">How it works</a>
    <a href="#analyzer">Cost analyzer</a>
    <a href="#about">About</a>
  </div>
)}

      <a
        href="https://github.com"
        target="_blank"
        rel="noreferrer"
        className="github-link"
      >
        <FaGithub size={17} />
        <span>GitHub</span>
      </a>
    </nav>
  );
}
