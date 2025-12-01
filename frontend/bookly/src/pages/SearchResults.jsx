import "../styles/CategorySingle.css";
import { useEffect, useState } from "react";
import { Heart } from 'lucide-react';
import { useTranslation } from "react-i18next";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useGetBooksQuery } from "../features/book/bookApiSlice";
import InfiniteScroll from "react-infinite-scroll-component";
import toast from "react-hot-toast";

export default function SearchResults() {
  const { t } = useTranslation(["book"]);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const searchTerm = searchParams.get("searchTerm") || "";

  const [page, setPage] = useState(1);
  const [books, setBooks] = useState([]);
  const [likedBooks, setLikedBooks] = useState([]);
  const [burstBooks, setBurstBooks] = useState([]);
  const [firstLoad, setFirstLoad] = useState(true);

  const { data: bookData, isLoading, isError } = useGetBooksQuery(
    { page, limit: 10, search: searchTerm },
    { skip: !searchTerm }
  );

  useEffect(() => {
    setBooks([]);
    setPage(1);
    setFirstLoad(true);
  }, [searchTerm]);

  useEffect(() => {
    if (!isLoading && bookData && firstLoad) {
      if (!bookData.books || bookData.books.length === 0) {
        toast.error(t("no_books_found"));
      }
      setFirstLoad(false);
    }
  }, [isLoading, bookData, firstLoad]);

  useEffect(() => {
    if (bookData?.books?.length) {
      setBooks((prev) => {
        const newBooks = bookData.books.filter(
          (b) => !prev.some((prevBook) => prevBook._id === b._id)
        );
        return [...prev, ...newBooks];
      });
    }
  }, [bookData]);

  if (isError) return <p>Something went wrong loading books.</p>;

  const handleLike = (bookId) => {
    setLikedBooks((prev) =>
      prev.includes(bookId)
        ? prev.filter((id) => id !== bookId)
        : [...prev, bookId]
    );
    setBurstBooks((prev) => [...prev, bookId]);
    setTimeout(
      () => setBurstBooks((prev) => prev.filter((id) => !prev.includes(bookId))),
      500
    );
  };

  return (
    <div className="cat_single_container">
      <div className="fxcdtk">
        <a className="before-element" href="/">{t("home")}</a> / <span>{searchTerm}</span>
      </div>
      <section>
        {isLoading && books.length === 0 ? (
          <p>Loading...</p>
        ) : books.length === 0 ? (
          <p style={{ height: "calc(100vh - 570px)" , textAlign: "center", fontFamily: "var(--font-secondary)", fontSize: "18px" }}>{t("no_books_found")}</p>
        ) : (
          <InfiniteScroll
            className="padding-shelf"
            dataLength={books.length}
            next={() => setPage((prev) => prev + 1)}
            hasMore={page < (bookData?.totalPages || 1)}
            loader={<h4 style={{ textAlign: "center" }}>Loading more...</h4>}
          >
            {books.map((book) => {
              const isLiked = likedBooks.includes(book._id);
              const isBurst = burstBooks.includes(book._id);
              return (
                <div className="book-cardie" key={book._id}>
                  <div className="book-info">
                    <img
                      style={{ width: "90px", height: "120px", objectFit: "cover", borderRadius: "3px", padding: "0.5rem" }}
                      src={book.image}
                      alt={book.title}
                    />
                    <div className="text">
                      <h4>{book.title}</h4>
                      <p>{book.author}</p>
                    </div>
                  </div>

                  <div onClick={() => handleLike(book._id)} className="heart-icon-wrapper">
                    <div className="heart-icon">
                      <Heart
                        className={`heart-i ${isLiked ? "liked" : ""}`}
                        size={20}
                        stroke="currentColor"
                        fill={isLiked ? "red" : "none"}
                      />
                    </div>
                  </div>

                  <button className="view-button" onClick={() => navigate(`/books/${book.slug}`)}>
                    View
                  </button>
                </div>
              );
            })}
          </InfiniteScroll>
        )}
      </section>
      {!isLoading && books.length > 0 && page >= (bookData?.totalPages || 1) && (
        <p style={{ textAlign: "center", marginTop: "2rem" }}>
          No more books found.
        </p>
      )}
    </div>
  );
}
