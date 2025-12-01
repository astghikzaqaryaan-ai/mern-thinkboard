import "../styles/Navbar.css";
import { useState, useEffect, useRef } from "react";
import { Heart } from "lucide-react";
import { useSelector } from "react-redux";
import { useGetBooksQuery } from "../features/book/bookApiSlice";
import { useGetCategoriesQuery } from "../features/category/categoryApiSlice";
import { useGetCollectionsQuery, useAddToCollectionMutation } from "../features/book/favApiSlice"
import { selectCurrentToken } from "../features/auth/authSlice";
import Modal from "./Modal"
import { Star } from 'lucide-react';
import "../styles/Skeleton.css"
import "../styles/BookLayout.css"
import { MoveRight } from 'lucide-react';
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ChevronRight } from 'lucide-react';
export default function CatTabs() {
  const lang = useSelector(state => state.language.lang);
  const [activeTab, setActiveTab] = useState("all");
  const containerRef = useRef(null);
  const [burstId, setBurstId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState(null);
  const token = useSelector(selectCurrentToken)
  const navigate = useNavigate()
  const { t } = useTranslation("navbar");

  const tabNames = { en: "All", hy: "Բոլորը", ru: "Все" };

  const { data: categoryData, isLoading: categoriesLoading } = useGetCategoriesQuery({ page: 1, limit: 50 });
  const categories = categoryData?.ids?.map(id => categoryData.entities[id]) || [];

  const { data: booksData, isLoading: booksLoading } = useGetBooksQuery({
    limit: 6,
    categorySlug: activeTab === "all" ? undefined : activeTab,
  });

  const { data: favoritesData } = useGetCollectionsQuery();
  const favorites = favoritesData?.favorites || [];
  const [toggleFavorite] = useAddToCollectionMutation();

  const handleTabClick = (slug) => setActiveTab(slug);

  const handleLike = async (e, bookId) => {
    e.preventDefault();
    setBurstId(bookId);
    setTimeout(() => setBurstId(null), 800);
    try { await toggleFavorite(bookId).unwrap(); }
    catch (err) { console.error(err); }
  };
  useEffect(() => {
    const tabsContainer = document.querySelector("[role=tablist]");
    if (!tabsContainer) return;
    function moveIndicator() {
      const activeBtn = tabsContainer.querySelector('[aria-selected="true"]');
      if (!activeBtn) return;
      tabsContainer.style.setProperty("--_width", activeBtn.offsetWidth + "px");
      tabsContainer.style.setProperty("--_left", activeBtn.offsetLeft + "px");
    }
    moveIndicator();
    window.addEventListener("resize", moveIndicator);
    return () => window.removeEventListener("resize", moveIndicator);
  }, [activeTab, categories]);

  const isLoading = categoriesLoading || booksLoading;

  const toggleLayout = () => {
    setLayout((prev) => (prev === "grid" ? "list" : "grid"));
  };

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollLeft = 0; 
    }
  }, [activeTab, booksData]);
  return (
    <div className="padding-no-left">
      {isLoading ? (
        <div className="skeleton-wrapper">
          <div style={{
            width: "1200px",
            marginLeft: "auto",
            marginRight: "auto"
          }}>
            <div className="skeleton-tabs" />
          </div>
          <div className="skeleton-books">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="skeleton-book">
                <div className="skeleton-img" />
                <div>
                  <div className="skeleton-text-big" />
                  <div className="skeleton-text-small" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="wrp">
          <div className="tabs-wrapper">
            <div role="tablist" aria-labelledby="categories-tabs">
              <button
                id="tab-all"
                role="tab"
                aria-controls="tabPanel-all"
                aria-selected={activeTab === "all"}
                tabIndex={activeTab === "all" ? 0 : -1}
                onClick={() => handleTabClick("all")}
              >
                {tabNames[lang] || "All"}
              </button>

              {categories.map(cat => {
                const label = lang === "en" ? cat.name : cat.translations?.[lang] || cat.name;
                return (
                  <button
                    key={cat._id}
                    id={`tab-${cat.slug}`}
                    role="tab"
                    aria-controls={`tabPanel-${cat.slug}`}
                    aria-selected={activeTab === cat.slug}
                    tabIndex={activeTab === cat.slug ? 0 : -1}
                    onClick={() => handleTabClick(cat.slug)}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="tab-panels">
            {booksData?.books?.length > 0 ? (
              <div
                id={`tabPanel-${activeTab}`}
                role="tabpanel"
                tabIndex={0}
                aria-labelledby={`tab-${activeTab}`}
                className="tabpanel is-active"
              >
                <div className="container-2" ref={containerRef}>
                  {booksData.books.map(book => {
                    const isFav = favorites.some(fav => fav._id === book._id);
                    return (
                      <div key={book._id} className="column-grid">
                        <a href={`/books/${book.slug}`} className="book-link">
                          <div className="book cardegory-item" data-category="fiction">
                            <div className="cardegories-item-inner">
                               <img src={book.image} alt={book.title} />
                              <div className="book-info">
                                <div className="book-horizontal-info">
                                <div className="book-horizontal-main">
                                  <h4> {book.title.length > 17 ? `${book.title.slice(0, 17)}...` : book.title}</h4>
                                  <p>{book.author.length > 20 ? `${book.author.slice(0, 20)}...` : book.author}</p>
                                  </div>
                                  <div className='rating-wrapper'>
                                    <span className='rating-container'>
                                      <div className='rating-icon'>
                                        <span className='rating-icon-wrapper'>
                                          <div className='flex-center'>
                                            <Star size={12} color='var(--text-secondary)' fill='var(--text-secondary)' />
                                          </div>
                                          <div className='flex-center'>
                                            {Number.isInteger(book.avgRating) ? book.avgRating : book.avgRating.toFixed(1)}
                                            {book.avgRating !== 0 && ` (${book.totalRatings})`}
                                          </div>
                                        </span>
                                      </div>
                                    </span>
                                  </div>
                                </div>
                              </div>
                              <div className="heart-icon-wrapper">
                                <div className="heart-icon">
                                  <Heart
                                    className={`heart-i ${isFav ? "liked" : ""} ${burstId === book._id ? "burst" : ""}`}
                                    size={20}
                                    stroke={isFav ? "red" : "var(--text-primary)"}
                                    fill={isFav ? "red" : "none"}
                                    onClick={e => {
                                      e.preventDefault();
                                      e.stopPropagation();
                                      if (token) handleLike(e, book._id);
                                      else {
                                        setModalContent({
                                          message: "Login to add favorites.",
                                          onConfirmLogin: () => navigate("/login"),
                                          onConfirmSignup: () => navigate("/signup")
                                        });
                                        setIsModalOpen(true);
                                      }
                                    }}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </a>
                      </div>
                    );
                  })}
                </div>
                <button
                  className="see-more"
                  onClick={() => {
                    if (activeTab === "all") {
                      navigate("/library");
                    } else {
                      navigate(`/categories/${activeTab}`);
                    }
                  }}
                >
                  < ChevronRight size={20} />
                </button>


              </div>
            ) : (
              <p>No books found for this category</p>
            )}
          </div>
        </div>
      )}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        {modalContent && (
          <>
            <p>{modalContent.message}</p>
            <button
              className="button"
              style={{
                marginBottom: "1rem"
              }}
              onClick={modalContent.onConfirmLogin}>Go to Login</button>
            <button
              className="button"
              onClick={modalContent.onConfirmSignup}>Go to Signup</button>
          </>
        )}
      </Modal>
    </div>
  );
}
