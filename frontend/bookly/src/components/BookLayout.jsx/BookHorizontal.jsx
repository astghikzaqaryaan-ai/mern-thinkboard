import React from "react";
import { Heart, Trash, EllipsisVertical } from "lucide-react";

const BookHorizontal = ({
    book,
    isFav = false,
    onLike,
    showRemoveId,
    setShowRemove,
    onDelete,
    token,
    navigate
}) => {
    return (
        
        <div className="book-horizontal-card">
            <a href="" style={{ height: "175", width: "130px" }}>
                <img
                    src={book.image}
                    alt={book.title}
                    className="book-horizontal-img"
                />
            </a>
            <div className="book-horizontal-info">
                <div className="book-horizontal-main">
                    <h4 className="book-horizontal-title">{book.title}</h4>
                    <p className="book-horizontal-author">{book.author}</p>
                </div>
                <div className="book-horizontal-bottom">
                    <span className="rating-wrapper">
                        {book.avgRating ? `${book.avgRating.toFixed(1)} (${book.totalRatings})` : "No rating"}
                    </span>
                </div>
            </div>

            <div className="book-horizontal-heart">
                <button
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        if (token) onLike(book._id);
                    }}
                >
                    <Heart
                        className={isFav ? "liked" : ""}
                        size={20}
                        stroke={isFav ? "red" : "var(--text-primary)"}
                        fill={isFav ? "red" : "none"}
                    />
                </button>
            </div>

            <div className="book-actions-horizontal">
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        setShowRemove(showRemoveId === book._id ? null : book._id);
                    }}
                >
                    <EllipsisVertical size={24} />
                </button>

                {showRemoveId === book._id && (
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onDelete(book._id);
                            setShowRemove(null);
                        }}
                        className="small-remove-button flex-center"
                    >
                        <Trash size={20} /> Remove
                    </button>
                )}
            </div>
        </div>
    );
};

export default BookHorizontal;
