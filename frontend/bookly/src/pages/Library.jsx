import { useEffect, useState } from "react";
import { useGetBooksQuery } from "../features/book/bookApiSlice"
import InfiniteScroll from "react-infinite-scroll-component";
import { Heart } from 'lucide-react';
import { useTranslation } from "react-i18next";
import "../styles/CategorySingle.css";

const Library = () => {
    const [page, setPage] = useState(1);
    const [books, setBooks] = useState([]);
    const [likedBooks, setLikedBooks] = useState([]);
    const [burstBooks, setBurstBooks] = useState([]);
     const { t, i18n } = useTranslation(["book"]);
    const { data: bookData, isLoading, isError } = useGetBooksQuery({
        page,
        limit: 10,
    });

    useEffect(() => {
        setBooks([]);
        setPage(1);
    }, []);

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

    return (
        <div className="cat_single_container">
            <div className="fxcdtk">
                <a className="before-element" href="/">{t("home")}</a>/
                <a href="#">{t("library")}</a>
            </div>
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
                        const isLiked = likedBooks.includes(book._id);
                        const isBurst = burstBooks.includes(book._id);
                        return (
                            <div className="cardegories-item-inner" key={book._id}>
                                <div className="book-info book">
                                    <img className="book-info-img"
                                        src={book.image} alt={book.title} />
                                    <div className="text">
                                        <h4>{book.title}</h4>
                                        <p>{book.author}</p>
                                    </div>
                                </div>

                                <div
                                    onClick={() => handleLike(book._id)}
                                    className="heart-icon-wrapper"
                                >
                                    <div className="heart-icon">
                                        <Heart
                                            className={`heart-i ${isLiked ? "liked" : ""}`}
                                            size={20}
                                            stroke="currentColor"
                                            fill={isLiked ? "red" : "none"}
                                        />
                                    </div>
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
                        );
                    })}
                </InfiniteScroll>
            )}
        </div>
    )
}

export default Library
