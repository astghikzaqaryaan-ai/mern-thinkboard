import { useState } from "react";
import { Star } from "lucide-react";
import "../styles/Rating.css";
import { useRateBookMutation, useRemoveRatingMutation } from "../features/book/bookApiSlice";

const Rating = ({ bookId, initialRating = 0, totalRatings = 0, avgRating = 0, onRate }) => {
  const [rating, setRating] = useState(initialRating);
  const [hovered, setHovered] = useState(0);
  const [open, setOpen] = useState(false);
  const [ratingsCount, setRatingsCount] = useState(totalRatings);
  const [average, setAverage] = useState(avgRating);

  const [rateBook] = useRateBookMutation();
  const [removeRating] = useRemoveRatingMutation();

  const handleRate = async (value) => {
    try {
      let res;

      if (rating === value) {
        res = await removeRating(bookId).unwrap();
        setRating(0);
      } else {
        res = await rateBook({ bookId, rating: value }).unwrap();
        setRating(res.userRating);
      }

      setRatingsCount(res.totalRatings);
      setAverage(res.avgRating);
      onRate?.(res.userRating);

      setOpen(false);
    } catch (err) {
      console.error("Rating failed:", err);
    }
  };

  return (
    <div className="rating-component">
      <div className="rating-preview" onClick={() => setOpen(!open)}>
        {[1, 2, 3, 4, 5].map(i => (
          <Star
            key={i}
            size={18}
            color={i <= rating ? "gold" : "var(--text-secondary)"}
            fill={i <= rating ? "gold" : "none"}
          />
        ))}
        <span className="rating-avg">{Number.isInteger(avgRating) ? avgRating : avgRating.toFixed(1)}</span>
        <span className="rating-count">({ratingsCount})</span>
      </div>

      {open && (
        <div className="rating-popup">
          <p className="rating-popup__title">Գնահատիր այս գիրքը</p>
          <div className="rating-popup__stars">
            {[1, 2, 3, 4, 5].map(i => (
              <Star
                key={i}
                size={30}
                className="rating-popup__star"
                color={i <= (hovered || rating) ? "gold" : "var(--text-secondary)"}
                fill={i <= (hovered || rating) ? "gold" : "none"}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(0)}
                onClick={() => handleRate(i)}
              />
            ))}
          </div>

          {rating > 0 && (
            <button
              className="rating-popup__remove"
              onClick={() => handleRate(rating)}
            >
              Հեռացնել գնահատականը
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default Rating;
