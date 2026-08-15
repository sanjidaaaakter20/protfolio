import type { JSX } from 'react';
import { NavLink } from 'react-router-dom';

/** Site navigation. Deliberately these five items — there is no blog. */
const links = [
  { to: '/about', label: 'About' },
  { to: '/resume', label: 'Resume' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/art', label: 'Art' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar(): JSX.Element {
  return (
    <nav className="navbar" aria-label="Primary">
      <ul>
        {links.map((link) => (
          <li key={link.to}>
            <NavLink to={link.to} className={({ isActive }) => (isActive ? 'is-active' : undefined)}>
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
