import "../styles/Navbar.css";
import "../styles/Dashboard.css";
import { useEffect, useRef, useState } from "react";
import CategoriesDropdown from "./CategoriesDropdown";
import { useDispatch, useSelector } from "react-redux";
import { setLanguage } from "../features/language/langSlice";
import { useNavigate, useLocation, Link } from "react-router-dom"
import { selectCurrentUser, selectCurrentToken } from "../features/auth/authSlice"
import { useSendLogoutMutation } from '../features/auth/authApiSlice'
import { useTranslation } from "react-i18next";
import { ChevronDown, Menu, User } from 'lucide-react';
import { X } from 'lucide-react';
import { ChevronLeft } from 'lucide-react';
import { toggleTheme, selectThemeMode } from "../features/theme/themeSlice";
import { Moon, Sun } from "lucide-react";
import { House } from 'lucide-react';
import { BookCopy } from 'lucide-react';
import { EqualApproximately } from 'lucide-react';
import { HandCoins } from 'lucide-react';
import { Library } from 'lucide-react';


export default function Navbar() {
  const [isLight, setIsLight] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);
  const user = useSelector(selectCurrentUser)
  const token = useSelector(selectCurrentToken)
  const location = useLocation()
  const navigate = useNavigate()

  const { t } = useTranslation(["navbar"]);

  const dispatch = useDispatch();
  const mode = useSelector(selectThemeMode);
  const currentLang = useSelector((state) => state.language.lang);

  const languageOptions = [
    { code: "hy", label: "Հայ" },
    { code: "en", label: "Eng" },
    { code: "ru", label: "Рус" }
  ];

  const handleSelect = (langCode) => {
    dispatch(setLanguage(langCode));
    setIsOpen(false);
    setTimeout(() => setShowDropdown(false), 300);
  };

  const toggleDropdown = () => {
    if (isOpen) {
      setIsOpen(false);
      setTimeout(() => setShowDropdown(false), 300);
    } else {
      setShowDropdown(true);
      setIsOpen(true);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
        setTimeout(() => setShowDropdown(false), 300);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);


  useEffect(() => {
    const navMenu = document.getElementById("nav-menu");
    const toggle = document.getElementById("nav-toggle");

    if (!navMenu || !toggle) return;

    const handleToggle = (e) => {
      setIsMenuOpen((prev) => !prev);
      navMenu.classList.toggle("show-menu");
      toggle.classList.toggle("show-icon");
    };
    toggle.addEventListener("click", handleToggle);

    const handleOutsideClick = (e) => {
      if (!navMenu.contains(e.target) && !toggle.contains(e.target)) {
        setIsMenuOpen(false);
        navMenu.classList.remove("show-menu");
        toggle.classList.remove("show-icon");
      }
    };
    document.addEventListener("click", handleOutsideClick);

    return () => {
      toggle.removeEventListener("click", handleToggle);
      document.removeEventListener("click", handleOutsideClick);
    };
  }, []);

  const goBack = () => {
    navigate(-1);
  }
  
  return (
    <header className="header">
      <div className="navigation">
        <div className="navigation-left">
          <a href="#" className=" logo-img">Bookly</a>
          <div className="lang-dropdown" ref={dropdownRef}>
            <button className="lang-btn" onClick={toggleDropdown}>
              {languageOptions.find(l => l.code === currentLang)?.label || "Lang"}
              < ChevronDown size={13} />
            </button>
            {showDropdown && (
              <ul className={`dropdown-menu ${isOpen ? "open" : "close"}`}>
                {languageOptions.map((lang, index) => (
                  <li
                    key={lang.code}
                    className="dropdown-item"
                    style={{ animationDelay: `${index * 100}ms` }}
                    onClick={() => handleSelect(lang.code)}
                  >
                    {lang.label}
                  </li>
                ))}
              </ul>

            )}
          </div>
        </div>
        <ul className={`nav_menu ${isMenuOpen ? "show-menu" : ""}`} id="nav-menu">


          <li className="nav_list bg-light">
            <a href="/" className="nav_link">
              <div className="float-left">
                <House className="hd-irss" size={20} />
                <span className="active">{t("home")}</span>
              </div>
            </a>
          </li>
          {token ? (
            <li className="nav_list bg-light">
              <Link to="/dash"
                state={{ tab: "created" }}
                className="nav_link">
                <div className="float-left">
                  <Library className="hd-irss" size={20} />
                  <span>{t("collections")}</span>
                </div>
              </Link>
            </li>
          ) : null
          }
          <CategoriesDropdown title={t("categories")} />

          <li className="nav_list bg-light">
            <a href="/" className="nav_link">
              <div className="float-left">
                < EqualApproximately className="hd-irss" size={24} />
                <span>{t("about")}</span>
              </div>
            </a>
          </li>
          <hr className="hr-set" />
          <li className="nav_list bg-light">
            <div
              onClick={() => dispatch(toggleTheme())}
              className="theme-toggle-btn nav_link"
            > <div className="float-left">
                <div
                  style={{
                    marginRight: "10px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center"
                  }}
                >
                  {mode === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                </div>
                <p
                  style={{
                    fontSize: "16px",
                    margin: "0px",
                    fontFamily: "var(--font-primary)"
                  }}
                > {mode === "dark" ? "dark" : "light"}</p>
              </div>
            </div>
          </li>
          {!token ? (
            <>
              <li className="nav_list bg-action bg-none">
                <a href="/signup" className="nav_link center">
                  <div className="flex-center">
                    <span style={{ color: "white" }}>{t("signup")}</span>
                  </div>
                </a>
              </li>
              <li className="nav_list bg-light bg-none">
                <a href="/login" className="nav_link center">
                  <div className="flex-center">
                    <span style={{ fontWeight: "500" }}>{t("login")}</span>
                  </div>
                </a>
              </li>
            </>
          ) : null}
        </ul>
        <div className="nav_left">
          {token ? (
            <>

            </>
          ) : (
            <>
              <Link to="/signup" className="btn nav_action" id="btn-signin">
                {t("signup")}</Link>
              <Link to="/login" className="btn-primary nav_action" id="btn-signin">
                {t("login")}</Link>
            </>
          )}
          <div className="flex-center gap-4">
            {token ? (<>
              <Link to="/dash" className="user-profile-mobile">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaDcWINhPeAMFcQ5yD2-ft-VPhNhHzLqWppA&s" alt="User Avatar" className="avatar-mobile" />
              </Link>
            </>) : (<>
              <div>
                <a href="/signup"><svg xmlns="http://www.w3.org/2000/svg" width={26} height={26} color="var(--text-primary)" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-user-icon lucide-user acc-icon"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx={12} cy={7} r={4} /></svg></a>
              </div>
            </>)}
            <div className="nav_toggle" id="nav-toggle">
              <Menu size={26} className={`nav_burger ${isMenuOpen ? "rotate" : ""}`} />
              <X size={24} className={`nav_close ${isMenuOpen ? "rotate" : ""}`} />
            </div>
          </div>
        </div>
        {/* <div className="nav_action">
         <button
        onClick={() => setIsLight(!isLight)}
        className="theme-toggle-btn"
      >
        {isLight ? <Sun size={24} /> : <Moon size={24} />}
      </button>
        <li className="nav_list_dropdown sett">
          <a href="#" className="dropdown-toggle">
             
          </a>
        </li>
        <div>
          <a href="/auth"><svg xmlns="http://www.w3.org/2000/svg" width={28} height={28} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-user-icon lucide-user acc-icon"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx={12} cy={7} r={4} /></svg></a>
        </div>
        <Link to="/signup" className="btn-primary" id="btn-signin">
          Sign up</Link>
        <Link to="/login" className="btn-primary" id="btn-signin">
          Log in</Link>
       <div className="nav_toggle" id="nav-toggle">
  <i className={`ri-menu-line nav_burger ${isMenuOpen ? "rotate" : ""}`} />
  <i className={`ri-close-line nav_close ${isMenuOpen ? "rotate" : ""}`} />
</div>
      </div> */}
      </div>
      <div style={{ position: "relative" }}>
        {location.pathname !== "/" && (
          <div onClick={goBack} className="arrow-back">
            <ChevronLeft />
          </div>
        )}
      </div>
    </header>

  );
}

