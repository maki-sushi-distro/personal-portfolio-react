const navigationLinks = [
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
];

function Navigation({ onNavigate }) {
  return (
    <nav aria-label="Main navigation" className="md:justify-self-center">
      <ul className="grid md:flex md:items-center md:gap-2 lg:gap-4">
        {navigationLinks.map(({ href, label }) => (
          <li key={href}>
            <a
              href={href}
              onClick={onNavigate}
              className="flex min-h-11 items-center rounded-lg px-3 text-lg font-medium hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring md:px-2 md:font-normal"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export { Navigation };
