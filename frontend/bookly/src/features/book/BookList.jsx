import React, { useEffect, useState } from 'react';
import { Minus, FilePen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useGetBooksQuery } from './bookApiSlice';
import InfiniteScroll from "react-infinite-scroll-component";

const BookList = () => {
    const navigate = useNavigate();
    const [page, setPage] = useState(1);
    const [books, setBooks] = useState([]);

    const { data: bookData, isLoading, isError } = useGetBooksQuery({ page, limit: 10 });

    // Append new books whenever a new page's data arrives
    useEffect(() => {
        if (bookData?.books) {
            setBooks(prev => {
                // Avoid duplicates if user scrolls fast
                const newBooks = bookData.books.filter(
                    b => !prev.some(prevBook => prevBook._id === b._id)
                );
                return [...prev, ...newBooks];
            });
        }
    }, [bookData]);

    const fetchMoreBooks = () => {
        if (page < (bookData?.totalPages || 1)) {
            setPage(prev => prev + 1);
        }
    };

    if (isLoading && books.length === 0) return <p>Loading...</p>;
    if (isError) return <p>Something went wrong!</p>;

    return (
        <div className='flex-center' style={{ flexDirection: "column" }}>
            <div style={{ marginTop: "8rem" }}>
                <button className='btn-primary' onClick={() => navigate("/dash/book/new")}>
                    create book
                </button>
            </div>

            <div className="header-wrapper">
                <div className="fav-wrapper">
                    <div className="dmtx">
                        <h3>My books</h3>
                    </div>

                    <InfiniteScroll
                        dataLength={books.length}
                        next={() => setPage(prev => prev + 1)}
                        hasMore={page < (bookData?.totalPages || 1)}
                        loader={page < (bookData?.totalPages || 1) ? <h4>Loading...</h4> : null}
                        endMessage={page >= (bookData?.totalPages || 1) ? <p style={{ textAlign: "center" }}>No more books</p> : null}
                    >
                        {books.map(book => (
                            <div className="favorite-book" key={book._id}>
                                <div className="book-info">
                                    <img src={book.image} alt={book.title} />
                                    <div className="text">
                                        <h4>{book.title}</h4>
                                        <p>by {book.author}</p>
                                        {book.categories?.length > 0 && (
                                            <p className="book-categories">
                                                &nbsp;
                                                {book.categories.map((cat, index) => (
                                                    <span key={cat._id || index}>
                                                        {cat.name}
                                                        {index < book.categories.length - 1 && ', '}
                                                    </span>
                                                ))}
                                            </p>
                                        )}
                                    </div>
                                </div>
                                <div className="book-actions">
                                    <button onClick={() => navigate(`/dash/book/${book.id}`)} style={{ border: 'none' }}><FilePen size={19} /></button>
                                    <button className="fav-book-remove" style={{ border: 'none' }}><Minus size={17} /></button>
                                </div>
                            </div>
                        ))}
                    </InfiniteScroll>
                </div>
            </div>
        </div>
    );
};

export default BookList;
