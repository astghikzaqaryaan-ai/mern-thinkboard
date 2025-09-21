import "../styles/CatTabs.css";
import { useEffect } from "react";

export default function CatTabs() {
   useEffect(() => {
    const tabsContainer = document.querySelector("[role=tablist]");
    const tabButtons = tabsContainer.querySelectorAll("[role=tab]");
    const tabPanels = document.querySelectorAll("[role=tabpanel]");

    // Click handler
    const handleClick = (e) => {
      const clickedTab = e.target.closest("button");
      const currentTab = tabsContainer.querySelector('[aria-selected="true"]');
      if (!clickedTab || clickedTab === currentTab) return;
      switchTab(clickedTab);
    };

    tabsContainer.addEventListener("click", handleClick);

    // Keyboard navigation
    const handleKeydown = (e) => {
      switch (e.key) {
        case "ArrowLeft":
          moveLeft();
          break;
        case "ArrowRight":
          moveRight();
          break;
        case "Home":
          e.preventDefault();
          switchTab(tabButtons[0]);
          break;
        case "End":
          e.preventDefault();
          switchTab(tabButtons[tabButtons.length - 1]);
          break;
      }
    };

    tabsContainer.addEventListener("keydown", handleKeydown);

    function moveLeft() {
      const currentTab = document.activeElement;
      if (!currentTab.previousElementSibling) {
        tabButtons.item(tabButtons.length - 1).focus();
      } else {
        currentTab.previousElementSibling.focus();
      }
    }

    function moveRight() {
      const currentTab = document.activeElement;
      if (!currentTab.nextElementSibling) {
        tabButtons.item(0).focus();
      } else {
        currentTab.nextElementSibling.focus();
      }
    }

    function switchTab(newTab) {
      const activePanelId = newTab.getAttribute("aria-controls");
      const activePanel = document.querySelector("#" + CSS.escape(activePanelId));

      tabButtons.forEach((button) => {
        button.setAttribute("aria-selected", false);
        button.setAttribute("tabindex", "-1");
      });

      tabPanels.forEach((panel) => panel.classList.remove("is-active"));

      activePanel.classList.add("is-active");
      activePanel.removeAttribute("hidden");
      newTab.setAttribute("aria-selected", true);
      newTab.setAttribute("tabindex", "0");
      newTab.focus();

      moveIndicator(newTab);
    }

    function moveIndicator(newTab) {
      const width = newTab.offsetWidth;
      const left = newTab.offsetLeft;
      tabsContainer.style.setProperty("--_width", width + "px");
      tabsContainer.style.setProperty("--_left", left + "px");
    }

    // Initialize indicator
    const activeTab = tabsContainer.querySelector('[aria-selected="true"]');
    if (activeTab) moveIndicator(activeTab);

    // Cleanup
    return () => {
      tabsContainer.removeEventListener("click", handleClick);
      tabsContainer.removeEventListener("keydown", handleKeydown);
    };
  }, []);

return (
    <div className="padding-no-left">
  <div className="wrappper">
    <div className="tabs-wrapper">
      <div role="tablist" aria-labelledby="channel-name">
        <button id="tab-1" role="tab" aria-controls="tabPanel-1" aria-selected="true" tabIndex={0}>Բոլորը
        </button>
        <button id="tab-2" role="tab" aria-controls="tabPanel-2" aria-selected="false" tabIndex={-1}>Մշակութային
        </button>
        <button id="tab-3" role="tab" aria-controls="tabPanel-3" aria-selected="false" tabIndex={-1}>Մշակութային
        </button>
        <button id="tab-4" role="tab" aria-controls="tabPanel-4" aria-selected="false" tabIndex={-1}>Playlists
        </button>
        <button id="tab-5" role="tab" aria-controls="tabPanel-5" aria-selected="false" tabIndex={-1}>Community
        </button>
        <button id="tab-6" role="tab" aria-controls="tabPanel-6" aria-selected="false" tabIndex={-1}>Channels
        </button>
        <button id="tab-7" role="tab" aria-controls="tabPanel-7" aria-selected="false" tabIndex={-1}>About
        </button>
        <button id="tab-7" role="tab" aria-controls="tabPanel-7" aria-selected="false" tabIndex={-1}>About
        </button>
      </div>
    </div>
    <div className="panels-wrapper">
      <div className="tab-panels">
        <div id="tabPanel-1" role="tabpanel" tabIndex={0} aria-labelledby="tab-1" className="tabpanel is-active">
          <div className="container-2">
            <div className="column-grid">
              <a href="book1.html" className="book-link">
                <div className="book cardegory-item" data-category="fiction">
                  <div className="cardegories-item-inner">
                    <img src="img/book1.png" alt="Book 1" />
                    <div className="book-info">
                      <h5>Աշնան Արև</h5>
                      <p>Ավետիք Իսահակյան</p>
                    </div>
                  </div>
                </div>
              </a>
            </div>
            <div className="column-grid">
              <a href="book1.html" className="book-link">
                <div className="book cardegory-item" data-category="fiction">
                  <div className="cardegories-item-inner">
                    <img src="img/book1.png" alt="Book 1" />
                    <div className="book-info">
                      <h5>Աշնան Արև</h5>
                      <p>Ավետիք Իսահակյան</p>
                    </div>
                  </div>
                </div>
              </a>
            </div>
            <div className="column-grid">
              <a href="book1.html" className="book-link">
                <div className="book cardegory-item" data-category="fiction">
                  <div className="cardegories-item-inner">
                    <img src="img/book1.png" alt="Book 1" />
                    <div className="book-info">
                      <h5>Աշնան Արև</h5>
                      <p>Ավետիք Իսահակյան</p>
                    </div>
                  </div>
                </div>
              </a>
            </div>
            <div className="column-grid">
              <a href="book1.html" className="book-link">
                <div className="book cardegory-item" data-category="fiction">
                  <div className="cardegories-item-inner">
                    <img src="img/book1.png" alt="Book 1" />
                    <div className="book-info">
                      <h5>Աշնան Արև</h5>
                      <p>Ավետիք Իսահակյան</p>
                    </div>
                  </div>
                </div>
              </a>
            </div>
            <div className="column-grid">
              <a href="book1.html" className="book-link">
                <div className="book cardegory-item" data-category="fiction">
                  <div className="cardegories-item-inner">
                    <img src="img/book1.png" alt="Book 1" />
                    <div className="book-info">
                      <h5>Աշնան Արև</h5>
                      <p>Ավետիք Իսահակյան</p>
                    </div>
                  </div>
                </div>
              </a>
            </div>
            <div className="column-grid">
              <a href="book1.html" className="book-link">
                <div className="book cardegory-item" data-category="fiction">
                  <div className="cardegories-item-inner">
                    <img src="img/book1.png" alt="Book 1" />
                    <div className="book-info">
                      <h5>Աշնան Արև</h5>
                      <p>Ավետիք Իսահակյան</p>
                    </div>
                  </div>
                </div>
              </a>
            </div>
            <div className="column-grid">
              <a href="book1.html" className="book-link">
                <div className="book cardegory-item" data-category="fiction">
                  <div className="cardegories-item-inner">
                    <img src="img/book1.png" alt="Book 1" />
                    <div className="book-info">
                      <h5>Աշնան Արև</h5>
                      <p>Ավետիք Իսահակյան</p>
                    </div>
                  </div>
                </div>
              </a>
            </div>
            <div className="column-grid">
              <a href="book1.html" className="book-link">
                <div className="book cardegory-item" data-category="fiction">
                  <div className="cardegories-item-inner">
                    <img src="img/book1.png" alt="Book 1" />
                    <div className="book-info">
                      <h5>Աշնան Արև</h5>
                      <p>Ավետիք Իսահակյան</p>
                    </div>
                  </div>
                </div>
              </a>
            </div>
            <div className="column-grid">
              <a href="book1.html" className="book-link">
                <div className="book cardegory-item" data-category="fiction">
                  <div className="cardegories-item-inner">
                    <img src="img/book1.png" alt="Book 1" />
                    <div className="book-info">
                      <h5>Աշնան Արև</h5>
                      <p>Ավետիք Իսահակյան</p>
                    </div>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
        <div id="tabPanel-2" className="tabpanel" role="tabpanel" tabIndex={0} aria-labelledby="tab-2">
          <div className="container-2">
            <div className="column-grid">
              <a href="book1.html" className="book-link">
                <div className="book cardegory-item" data-category="fiction">
                  <div className="cardegories-item-inner">
                    <img src="img/book1.png" alt="Book 1" />
                    <div className="book-info">
                      <h5>Աշնան</h5>
                      <p>Ավետիք Իսահակյան</p>
                    </div>
                  </div>
                </div>
              </a>
            </div>
            <div className="column-grid">
              <a href="book1.html" className="book-link">
                <div className="book cardegory-item" data-category="fiction">
                  <div className="cardegories-item-inner">
                    <img src="img/book1.png" alt="Book 1" />
                    <div className="book-info">
                      <h5>Աշնան Արև</h5>
                      <p>Ավետիք Իսահակյան</p>
                    </div>
                  </div>
                </div>
              </a>
            </div>
            <div className="column-grid">
              <a href="book1.html" className="book-link">
                <div className="book cardegory-item" data-category="fiction">
                  <div className="cardegories-item-inner">
                    <img src="img/book1.png" alt="Book 1" />
                    <div className="book-info">
                      <h5>Աշնան Արև</h5>
                      <p>Ավետիք Իսահակյան</p>
                    </div>
                  </div>
                </div>
              </a>
            </div>
            <div className="column-grid">
              <a href="book1.html" className="book-link">
                <div className="book cardegory-item" data-category="fiction">
                  <div className="cardegories-item-inner">
                    <img src="img/book1.png" alt="Book 1" />
                    <div className="book-info">
                      <h5>Աշնան Արև</h5>
                      <p>Ավետիք Իսահակյան</p>
                    </div>
                  </div>
                </div>
              </a>
            </div>
            <div className="column-grid">
              <a href="book1.html" className="book-link">
                <div className="book cardegory-item" data-category="fiction">
                  <div className="cardegories-item-inner">
                    <img src="img/book1.png" alt="Book 1" />
                    <div className="book-info">
                      <h5>Աշնան Արև</h5>
                      <p>Ավետիք Իսահակյան</p>
                    </div>
                  </div>
                </div>
              </a>
            </div>
            <div className="column-grid">
              <a href="book1.html" className="book-link">
                <div className="book cardegory-item" data-category="fiction">
                  <div className="cardegories-item-inner">
                    <img src="img/book1.png" alt="Book 1" />
                    <div className="book-info">
                      <h5>Աշնան Արև</h5>
                      <p>Ավետիք Իսահակյան</p>
                    </div>
                  </div>
                </div>
              </a>
            </div>
            <div className="column-grid">
              <a href="book1.html" className="book-link">
                <div className="book cardegory-item" data-category="fiction">
                  <div className="cardegories-item-inner">
                    <img src="img/book1.png" alt="Book 1" />
                    <div className="book-info">
                      <h5>Աշնան Արև</h5>
                      <p>Ավետիք Իսահակյան</p>
                    </div>
                  </div>
                </div>
              </a>
            </div>
            <div className="column-grid">
              <a href="book1.html" className="book-link">
                <div className="book cardegory-item" data-category="fiction">
                  <div className="cardegories-item-inner">
                    <img src="img/book1.png" alt="Book 1" />
                    <div className="book-info">
                      <h5>Աշնան Արև</h5>
                      <p>Ավետիք Իսահակյան</p>
                    </div>
                  </div>
                </div>
              </a>
            </div>
            <div className="column-grid">
              <a href="book1.html" className="book-link">
                <div className="book cardegory-item" data-category="fiction">
                  <div className="cardegories-item-inner">
                    <img src="img/book1.png" alt="Book 1" />
                    <div className="book-info">
                      <h5>Աշնան Արև</h5>
                      <p>Ավետիք Իսահակյան</p>
                    </div>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
        <div id="tabPanel-3" className="tabpanel" role="tabpanel" tabIndex={0} aria-labelledby="tab-3">
          <p>A lot of content, all under 60 seconds</p>
        </div>
        <div id="tabPanel-4" className="tabpanel" role="tabpanel" tabIndex={0} aria-labelledby="tab-4">
          <p>Binge watch some playlists here</p>
        </div>
        <div id="tabPanel-5" className="tabpanel" role="tabpanel" tabIndex={0} aria-labelledby="tab-5">
          <p>Community posts and polls and whatnot</p>
        </div>
        <div id="tabPanel-6" className="tabpanel" role="tabpanel" tabIndex={0} aria-labelledby="tab-6">
          <p>Channels I like go here I guess</p>
        </div>
        <div id="tabPanel-7" className="tabpanel" role="tabpanel" tabIndex={0} aria-labelledby="tab-7">
          <p>About me</p>
        </div>
      </div>
    </div>
  </div>
</div>

);
}
