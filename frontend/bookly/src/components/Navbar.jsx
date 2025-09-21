import "../styles/Navbar.css";
import { useEffect } from "react";

export default function Navbar() {
  useEffect(() => {
    const toggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
    const desktopLight = document.querySelector(".light-text.desktop-btn");
    const desktopDark = document.querySelector(".dark-text.desktop-btn");
    const mobileLight = document.querySelector(".light-text.mobile-btn");
    const mobileDark = document.querySelector(".dark-text.mobile-btn");

    if (!toggle || !navMenu) return;

    // ----------------- Toggle Menu -----------------
    const toggleMenu = () => {
      navMenu.classList.toggle('show-menu');
      toggle.classList.toggle('show-icon');
    };
    toggle.addEventListener('click', toggleMenu);

    // ----------------- Close menu on link click -----------------
    const navLinks = navMenu.querySelectorAll(".nav_link");
    navLinks.forEach(link => {
      link.addEventListener("click", (e) => {
        if (!link.classList.contains("dropdown-toggle") && link.dataset.noClose !== "true") {
          navMenu.classList.remove("show-menu");
          toggle.classList.remove("show-icon");
        }
      });
    });

    // ----------------- Close menu on outside click -----------------
    const outsideClickHandler = (e) => {
      if (!navMenu.contains(e.target) && !toggle.contains(e.target)) {
        navMenu.classList.remove("show-menu");
        toggle.classList.remove("show-icon");
      }
    };
    document.addEventListener("click", outsideClickHandler);

    // ----------------- Dropdowns -----------------
    dropdownToggles.forEach(dt => {
      dt.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        const dropdown = this.nextElementSibling;
        if (dropdown) dropdown.classList.toggle('show');
        this.classList.toggle('active');
      });
    });

    const dropdownOutsideHandler = (e) => {
      dropdownToggles.forEach(dt => {
        const dropdown = dt.nextElementSibling;
        if (!dt.contains(e.target) && !dropdown.contains(e.target)) {
          dropdown.classList.remove('show');
          dt.classList.remove('active');
        }
      });
    };
    document.addEventListener('click', dropdownOutsideHandler);

    // ----------------- Theme -----------------
    const lightTheme = {
      primary: "#F8F9FD",
      secondary: "#89AAE6",
      textPrimary: "#101828",
      textSecondary: "#667085",
      dropdownBg: "rgb(252, 253, 251)",
      white: "#fff",
      shadow: "rgba(32, 7, 65, 0.14)",
      background: "#fff",
      container1: "#EFE5DC",
      searchinput: "rgba(0,0,0,0.5)",
      bgcsearch: "#fff",
      linecl: "#EDEDED",
      bckg: "#fff",
      itemsbackground: "#fff",
      searchForm: "#2A2D45"
    };

    const darkTheme = {
      primary: "#1c1c1c",
      secondary: "#89AAE6",
      textPrimary: "#fff",
      textSecondary: "#ccc",
      dropdownBg: "#1a1a1a",
      white: "#2F2B43",
      shadow: "rgba(0,0,0,0.5)",
      background: "#2F2B43",
      container1: "#1c1c1c",
      searchinput: "#bebebe",
      bgcsearch: "#111",
      linecl: "#667085",
      bckg:"#111",
      itemsbackground: "#1c1c1c",
      searchForm: "#1C1832"
    };

    function setTheme(theme) { 
      const root = document.documentElement;
      Object.keys(theme).forEach(key => {
        root.style.setProperty(`--${key}`, theme[key]);
      });
    }

    [desktopLight, mobileLight].forEach(btn => {
      if (!btn) return;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        setTheme(lightTheme);
        document.querySelectorAll(".light-text").forEach(b => b.classList.add("active"));
        document.querySelectorAll(".dark-text").forEach(b => b.classList.remove("active"));
      });
    });

    [desktopDark, mobileDark].forEach(btn => {
      if (!btn) return;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        setTheme(darkTheme);
        document.querySelectorAll(".dark-text").forEach(b => b.classList.add("active"));
        document.querySelectorAll(".light-text").forEach(b => b.classList.remove("active"));
      });
    });

     // Cleanup
    return () => {
      toggle.removeEventListener('click', toggleMenu);
      document.removeEventListener("click", outsideClickHandler);
      document.removeEventListener("click", dropdownOutsideHandler);
      dropdownToggles.forEach(dt => dt.replaceWith(dt.cloneNode(true))); 
      [desktopLight, mobileLight, desktopDark, mobileDark].forEach(btn => {
        if (!btn) return;
        btn.replaceWith(btn.cloneNode(true)); 
      });
    };

  }, []);



    return (
     <header className="header">
  <nav className="container">
    <div className="navigation">
      <a href="#" className="nav_logo logo-img">Bookly</a>
      <ul className="nav_menu" id="nav-menu">
        {/* <a href="#" class="logo">
              <img src="svg" alt="Logo">
          </a> */}
        {/* <div class="nav__toggle" id="nav-toggle">
              <i class="ri-menu-line nav__burger"></i>
              <i class="ri-close-line nav__close"></i>
          </div> */}
        <li className="nav_list">
          <a href="index.html" className="nav_link">
            <span className="active">Home</span>
          </a>
        </li>
        <li className="nav_list" data-no-close="true">
          <button className="nav_link dropdown-toggle">
            <span>Categories </span>
            <i className="ri-arrow-drop-down-line dropdown-icon" />
          </button>
          <div className="dropdown">
            <div className="dropdown-inner">
              {/* 1 */}
              <div className="dropdown-item">
                <h3 className="item-heading"> Categories</h3>
                <div className="item-list">
                  <div className="item-img">
                  </div>
                  <div className="item-list-info">
                    <a href="CategorySingle.jsx" className="item-link">Adventure</a>
                  </div>
                </div>
                <div className="item-list">
                  <div className="item-img">
                  </div>
                  <div className="item-list-info">
                    <a href="adventure.html" className="item-link">Adventure</a>
                  </div>
                </div>
                <div className="item-list">
                  <div className="item-img">
                  </div>
                  <div className="item-list-info">
                    <a href="adventure.html" className="item-link">Adventure</a>
                  </div>
                </div>
                <div className="item-list">
                  <div className="item-img">
                  </div>
                  <div className="item-list-info">
                    <a href="adventure.html" className="item-link">Adventure</a>
                  </div>
                </div>
                <div className="item-list">
                  <div className="item-img">
                  </div>
                  <div className="item-list-info">
                    <a href="adventure.html" className="item-link">Adventure</a>
                  </div>
                </div>
                <div className="item-list">
                  <div className="item-img">
                  </div>
                  <div className="item-list-info">
                    <a href="adventure.html" className="item-link">Adventure</a>
                  </div>
                </div>
                <div className="item-list">
                  <div className="item-img">
                  </div>
                  <div className="item-list-info">
                    <a href="adventure.html" className="item-link">Adventure</a>
                  </div>
                </div>
                <div className="item-list">
                  <div className="item-img">
                  </div>
                  <div className="item-list-info">
                    <a href="adventure.html" className="item-link">Adventure</a>
                  </div>
                </div>
                <div className="item-list">
                  <div className="item-img">
                  </div>
                  <div className="item-list-info">
                    <a href="adventure.html" className="item-link">Adventure</a>
                  </div>
                </div>
                <div className="item-list">
                  <div className="item-img">
                  </div>
                  <div className="item-list-info">
                    <a href="adventure.html" className="item-link">Adventure</a>
                  </div>
                </div>
                <div className="item-list">
                  <div className="item-img">
                  </div>
                  <div className="item-list-info">
                    <a href="adventure.html" className="item-link">Adventure</a>
                  </div>
                </div>
                <div className="item-list">
                  <div className="item-img">
                  </div>
                  <div className="item-list-info">
                    <a href="adventure.html" className="item-link">Adventure</a>
                  </div>
                </div>
                <div className="item-list">
                  <div className="item-img">
                  </div>
                  <div className="item-list-info">
                    <a href="adventure.html" className="item-link">Adventure</a>
                  </div>
                </div>
                <div className="item-list">
                  <div className="item-img">
                  </div>
                  <div className="item-list-info">
                    <span className="info-badge">New</span>
                    <a href="adventure.html" className="item-link">Adventure</a>
                  </div>
                </div>
                <div className="item-list">
                  <div className="item-img">
                  </div>
                  <div className="item-list-info">
                    <a href="adventure.html" className="item-link">Adventure</a>
                  </div>
                </div>
              </div>
              {/* 2 */}
              <div className="dropdown-item">
                <h3 className="item-heading"> Categories</h3>
                <div className="item-list">
                  <div className="item-img">
                  </div>
                  <div className="item-list-info">
                    <a href="adventure.html" className="item-link">Adventure</a>
                  </div>
                </div>
                <div className="item-list">
                  <div className="item-img">
                  </div>
                  <div className="item-list-info">
                    <a href="adventure.html" className="item-link">Adventure</a>
                  </div>
                </div>
                <div className="item-list">
                  <div className="item-img">
                  </div>
                  <div className="item-list-info">
                    <span className="info-badge">New</span>
                    <a href="adventure.html" className="item-link">Adventure</a>
                  </div>
                </div>
                <div className="item-list">
                  <div className="item-img">
                  </div>
                  <div className="item-list-info">
                    <a href="adventure.html" className="item-link">Adventure</a>
                  </div>
                </div>
              </div>
              {/* 3 */}
              <div className="dropdown-item">
                <h3 className="item-heading"> Categories</h3>
                <div className="item-list">
                  <div className="item-img">
                  </div>
                  <div className="item-list-info">
                    <a href="adventure.html" className="item-link">Adventure</a>
                  </div>
                </div>
                <div className="item-list">
                  <div className="item-img">
                  </div>
                  <div className="item-list-info">
                    <a href="adventure.html" className="item-link">Adventure</a>
                  </div>
                </div>
                <div className="item-list">
                  <div className="item-img">
                  </div>
                  <div className="item-list-info">
                    <span className="info-badge">New</span>
                    <a href="adventure.html" className="item-link">Adventure</a>
                  </div>
                </div>
                <div className="item-list">
                  <div className="item-img">
                  </div>
                  <div className="item-list-info">
                    <a href="adventure.html" className="item-link">Adventure</a>
                  </div>
                </div>
                <div className="item-list">
                  <div className="item-img">
                  </div>
                  <div className="item-list-info">
                    <a href="adventure.html" className="item-link">Adventure</a>
                  </div>
                </div>
                <div className="item-list">
                  <div className="item-img">
                  </div>
                  <div className="item-list-info">
                    <a href="adventure.html" className="item-link">Adventure</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </li>
        <li className="nav_list">
          <a href="#" className="nav_link">
            <span>About</span>
          </a>
        </li>
        <li className="nav_list">
          <a href="donate.html" className="nav_link">
            <span>Donate</span>
          </a>
        </li>
        <li className="nav_list">
          <a href="contact.html" className="nav_link">
            <span>Contact</span>
          </a>
        </li>
        <hr className="hr-set" />
        <li className=" menu-set nav_list_dropdown">
          <a href="#" className="dropdown-toggle">
            <svg xmlns="http://www.w3.org/2000/svg" width={28} height={28} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-settings2-icon lucide-settings-2"><path d="M14 17H5" /><path d="M19 7h-9" /><circle cx={17} cy={17} r={3} /><circle cx={7} cy={7} r={3} /></svg>
          </a>
          <div className="commit">
            <div className="dropdown-settings-inner">
              {/* Theme */}
              <div className="dropdown-item">
                <h3 className="item-heading">Theme</h3>
                <div className="item-list">
                  <div className="item-circle">
                    <i className="ri-sun-line" />
                  </div>
                  <div className="item-list-info">
                    <button className="light-text mobile-btn active">Light</button>
                  </div>
                </div>
                <div className="item-list">
                  <div className="item-circle">
                    <i className="ri-moon-line" />
                  </div>
                  <div className="item-list-info">
                    <button className="dark-text mobile-btn">Dark</button>
                  </div>
                </div>
              </div>
              {/* Language */}
              <div className="dropdown-item">
                <h3 className="item-heading">Language</h3>
                <div className="item-list">
                  <div className="item-circle">
                    <i className="ri-global-line" />
                  </div>
                  <div className="item-list-info ">
                    <h4>English</h4>
                  </div>
                </div>
                <div className="item-list">
                  <div className="item-circle">
                    <i className="ri-translate-2" />
                  </div>
                  <div className="item-list-info">
                    <h4>Հայերեն</h4>
                  </div>
                </div>
                <div className="item-list">
                  <div className="item-circle">
                    <i className="ri-translate-2" />
                  </div>
                  <div className="item-list-info">
                    <h4>Russian</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </li>
      </ul>
      {/* Actions group */}
      <div className="nav_action">
        <li className="nav_list_dropdown sett">
          <a href="#" className="dropdown-toggle">
            <svg xmlns="http://www.w3.org/2000/svg" width={28} height={28} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-settings2-icon lucide-settings-2"><path d="M14 17H5" /><path d="M19 7h-9" /><circle cx={17} cy={17} r={3} /><circle cx={7} cy={7} r={3} /></svg>
          </a>
          <div className="dropdown-settings">
            <div className="dropdown-settings-inner">
              {/* Theme */}
              <div className="dropdown-item">
                <h3 className="item-heading">Theme</h3>
                <div className="item-list">
                  <div className="item-img">
                    <i className="ri-sun-line" />
                  </div>
                  <div className="item-list-info">
                    <button className="light-text desktop-btn active">Light</button>
                  </div>
                </div>
                <div className="item-list">
                  <div className="item-img">
                    <i className="ri-moon-line" />
                  </div>
                  <div className="item-list-info">
                    <button className="dark-text desktop-btn">Dark</button>
                  </div>
                </div>
              </div>
              {/* Language */}
              <div className="dropdown-item">
                <h3 className="item-heading">Language</h3>
                <div className="item-list">
                  <div className="item-img">
                    <i className="ri-global-line" />
                  </div>
                  <div className="item-list-info ">
                    <h4>English</h4>
                  </div>
                </div>
                <div className="item-list">
                  <div className="item-img">
                    <i className="ri-translate-2" />
                  </div>
                  <div className="item-list-info">
                    <h4>Հայերեն</h4>
                  </div>
                </div>
                <div className="item-list">
                  <div className="item-img">
                    <i className="ri-translate-2" />
                  </div>
                  <div className="item-list-info">
                    <h4>Russian</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </li>
        <div>
          <a href="#"><svg xmlns="http://www.w3.org/2000/svg" width={28} height={28} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-user-icon lucide-user acc-icon"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx={12} cy={7} r={4} /></svg></a>
        </div>
        <a href="#" className="btn" id="btn-login">Sign up</a>
        <a href="#" className="btn-primary" id="btn-signin">
          Log in</a>
        <div className="nav_toggle" id="nav-toggle">
          <i className="ri-menu-line nav_burger" />
          <i className="ri-close-line nav_close" />
        </div>
      </div>
    </div>
  </nav>
</header>

    );
}
