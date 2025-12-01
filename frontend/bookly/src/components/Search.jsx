import { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addRecentSearch } from "../features/search/searchSlice";
import { useGetBooksQuery } from "../features/book/bookApiSlice";
import "../styles/Navbar.css";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { CircleX } from 'lucide-react';
import toast from "react-hot-toast"

export default function Search() {
  const dispatch = useDispatch()
  const searchRef = useRef(null);
  const navigate = useNavigate();

  const { recentSearches } = useSelector(state => state.search)
  const [searchTerm, setSearchTerm] = useState("");

  const { t } = useTranslation(["auth"]);
  const [isFocused, setIsFocused] = useState(false);

  const { data: bookData } = useGetBooksQuery(
    { search: searchTerm, limit: 5 },
    { skip: !searchTerm }
  )

  const liveSuggestions = bookData?.books || [];

  const showDropdown = isFocused && (searchTerm || recentSearches.length);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setIsFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    if (!trimmed) return;

    if (trimmed.length > 200) {
      toast.error(t("search_term_is_too_long"));
      return;
    }
    const sanitizedSearch = trimmed
      .replace(/[<>\/\\'"]/g, "")
      .replace(/\s{2,}/g, " ");
    const encodedSearch = encodeURIComponent(sanitizedSearch);

    dispatch(addRecentSearch(encodedSearch))
    navigate(`/search?searchTerm=${encodedSearch}`);
    setIsFocused(false);
  };

  const handleSelectSuggestion = (book) => {
    setSearchTerm(`${book.title} | ${book.author}`);
    dispatch(addRecentSearch(book.title));
    navigate(`/books/${book.slug}`);
    setIsFocused(false);
  };


  return (
    <>
      {isFocused && <div className="search-overlay"></div>}
      <section className="search-form" ref={searchRef}>
        <form onSubmit={handleSearch}>
          <div className={`search ${isFocused ? "active" : ""}`}>
            <div className="sbtaztc">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="17"
                width="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="grey"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-search-icon"
              >
                <path d="m21 21-4.5-4.5" />
                <circle cx={11} cy={11} r={8} />
              </svg>
            </div>

            <input
              type="text"
              placeholder={t("search")}
              name="search"
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onFocus={() => setIsFocused(true)}
            />
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => setSearchTerm("")}
              className="lucide-search-wrapper"
            >
              {searchTerm ? (
                <CircleX size={18} color="white" />
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  height={24}
                  widthq={24}
                  color="white"
                >
                  <path d="m21 21-4.34-4.34" />
                  <circle cx={11} cy={11} r={8} />
                </svg>
              )}
            </button>
          </div>

          {showDropdown && (
            <div className="search-dropdown">
              {(searchTerm ? liveSuggestions : recentSearches).map((item, i) => {
                if (typeof item === "string") {
                  return (
                    <div
                      key={i}
                      className="search-option"
                      onMouseDown={() => setSearchTerm(item)}
                      onClick={handleSearch}
                    >
                      {item}
                    </div>
                  );
                } else {
                  return (
                    <div
                      key={i}
                      className="search-option"
                      onMouseDown={() => handleSelectSuggestion(item)}
                    >
                      <div><strong>{item.title}</strong></div>
                      <div style={{ fontSize: "0.85rem", color: "#888" }}>
                        {item.author} | {(item.tags || []).join(", ")}
                      </div>
                    </div>
                  );
                }
              })}
            </div>
          )}
        </form>
      </section>
    </>
  );
}
