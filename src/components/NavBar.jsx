import {useCallback, useState} from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { siblingPath } from '../seoMeta'
import { useLocalePath } from '../locale'

import './NavBar.css'

const NavBar = () => {
  const [t, i18n] = useTranslation('global')
  const to = useLocalePath()
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const [menuOpen, setMenuOpen] = useState(false)

  const handleLng = useCallback((e) => {
    e.preventDefault();
    navigate(siblingPath(pathname))
    setMenuOpen(false);
  }, [navigate, pathname])

  return (
    <nav>
      <div className={menuOpen ? "navOpen nav" : "nav"}>
        <Link to={to("/")} className="logo" onClick={() => setMenuOpen(false)}>
          {t("header.name")}
        </Link>
        <a
          href="#"
          className="toggleButton"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={menuOpen ? "barOpen bar" : "bar"}></span>
          <span className={menuOpen ? "barOpen bar" : "bar"}></span>
        </a>
        <div className={menuOpen ? "navBar navBarOpen" : "navBar"}>
          <a href="#" className="langToggle" onClick={(e) => handleLng(e)}>
            {i18n.language === "en" ? "ΕΛΛΗΝΙΚΑ" : "ENGLISH"}
          </a>
          <Link
            to={to("/about")}
            className="navItem"
            onClick={() => setMenuOpen(false)}
          >
            {t("header.about")}
          </Link>
          <Link
            to={to("/contact")}
            className="buttonNav"
            onClick={() => setMenuOpen(false)}
          >
            {t("header.getIn")}
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default NavBar
