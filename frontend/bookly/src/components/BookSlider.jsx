import { ChevronRight, Heart, Star } from 'lucide-react';
import "../styles/Slider.css";

const BookSwiper = ({ title = "New Releases", books = [] }) => {

  return (
    <div className="book-swiper">
      <div className="book-swiper__header">
        <h2>
          <a href="">
            <span>{title}</span>
            <div className='ab173d38'>All</div>
          </a>
        </h2>
      </div>

      <div className="book-swiper__container">
        <button className="book-swiper__scroll-button flex-center">
          <ChevronRight color='var(--tabs-color)' />
        </button>

        <div className="book-swiper__slides">
          {books.map((book) => (
            <div className="book-swiper__slide" key={book._id}>
              <div className="book-slider">
                <div style={{ position: "relative", display: "flex" }}>
                  <a style={{ height: "220px", width: "138px" }} href={`/books/${book.slug}`}>
                    <div className="book-slider__picture">
                      <picture>
                        <source />
                        <img className="book-slider__picture-img" src={book.image} alt="" />
                      </picture>
                    </div>
                  </a>
                </div>

                <div className="book-slider__heart">
                  <button><Heart /></button>
                </div>

                <div className="book-slider__info">
                  <div className="book-slider__main">
                    <a href="" className='book-slider__main-title'>{book.title}</a>
                    <a href="" className='book-slider__main-author'>{book.author}</a>
                  </div>
                  <div className="book-slider__bottom">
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

              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default BookSwiper;
