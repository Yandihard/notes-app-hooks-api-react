import { useContext } from "react";
import { Link } from "react-router-dom";
import { MdLogout, MdGTranslate, MdLightMode, MdDarkMode } from "react-icons/md";
import ThemeContext from "../context/ThemeContext";
import LocaleContext from "../context/LocaleContext";

function Navigation({ isLoggedIn, onLogout, name }) {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { locale, toggleLocale } = useContext(LocaleContext);

  return (
    <header className="navigation-header">
      <h1>
        <Link to="/">{locale === 'id' ? 'Aplikasi Catatan' : 'Notes App'}</Link>
      </h1>

      <div className="nav-actions">
        {isLoggedIn && (
          <nav className="navigation">
            <ul>
              <li>
                <Link to="/archives">{locale === 'id' ? 'Arsip' : 'Archives'}</Link>
              </li>
            </ul>
          </nav>
        )}
        <button className="toggle-locale" onClick={toggleLocale} type="button"><MdGTranslate /></button>
        <button
          className="toggle-theme"
          onClick={toggleTheme}
          title="Toggle Theme"
        >
          {theme === "light" ? <MdDarkMode /> : <MdLightMode />}
        </button>

        {isLoggedIn && (
          <button className="button-logout" onClick={onLogout}>
            <MdLogout /> {name}
          </button>
        )}
      </div>
    </header>
  );
}

export default Navigation;
