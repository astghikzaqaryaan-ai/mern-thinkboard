import "../styles/Navbar.css";
import { useEffect, useState } from "react";
import { Heart } from 'lucide-react';
import "../styles/CategorySingle.css";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import { useGetBooksQuery } from "../features/book/bookApiSlice"
import { useGetCategoriesQuery } from "../features/category/categoryApiSlice";
import { useSelector } from "react-redux";
import InfiniteScroll from "react-infinite-scroll-component";

export default function CatSingledet() {
  const { t, i18n } = useTranslation(["book"]);
  const navigate = useNavigate();
  const { slug } = useParams();
  const lang = useSelector((state) => state.language.lang);

  const [page, setPage] = useState(1);
  const [books, setBooks] = useState([]);

  const { data: categoryData } = useGetCategoriesQuery({ page: 1, limit: 10 });
  const categories =
    categoryData?.ids?.map((id) => categoryData.entities[id]) || [];
  const category = categories.find((c) => c.slug === slug);

  const translatedName =
    category
      ? lang === "en"
        ? category.name
        : category.translations?.[lang] || category.name
      : slug;


  const { data: bookData, isLoading, isError } = useGetBooksQuery({
    page,
    limit: 10,
    ...(slug ? { categorySlug: slug } : {}),
  });

  useEffect(() => {
    setBooks([]);
    setPage(1);
  }, [slug]);

  useEffect(() => {
    if (bookData?.books) {
      setBooks((prev) => {
        const newBooks = bookData.books.filter(
          (b) => !prev.some((prevBook) => prevBook._id === b._id)
        );
        return [...prev, ...newBooks];
      });
    }
  }, [bookData]);

  if (isError) return <p>Something went wrong loading books.</p>;

  return (
    <div className="main-wrapper">
      <div className="cat_single_container">
        <div className="fxcdtk">
          <a className="before-element" href="/">{t("home")}</a>/
          <a href="#">{translatedName}</a>
        </div>
        <section >
          {isLoading && books.length === 0 ? (
            <p>Loading...</p>
          ) : (
            <InfiniteScroll
              className="padding-shelf"
              dataLength={books.length}
              next={() => setPage((prev) => prev + 1)}
              hasMore={page < (bookData?.totalPages || 1)}
              loader={<h4 style={{ textAlign: "center" }}>Loading more...</h4>}
            >
              {books.map((book) => {
                return (
                  <div className="cardegories-item-inner" key={book._id}>
                    <div className="book-info book">
                      <img className="book-info-img"
                        src={book.image} alt={book.title} />
                      <div className="text">
                        <h4>{book.title}</h4>
                        <p>{book.author}</p>
                      </div>
                      <button
                        className="view-button"
                        onClick={() => {
                          navigate(`/books/${book.slug}`)
                        }
                        }
                      >
                        View
                      </button>
                    </div>
                  </div>
                );
              })}
            </InfiniteScroll>
          )}
        </section>
        {!isLoading && books.length > 0 && page >= (bookData?.totalPages || 1) && (
          <p style={{ textAlign: "center", marginTop: "2rem" }}>
            No more books in this category.
          </p>
        )}
      </div>
    </div>
  );
}