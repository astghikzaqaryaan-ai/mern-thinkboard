import React from 'react'
import "../../styles/Slider.css"
import "../../styles/BookLayout.css"
import { Star } from 'lucide-react'

const BookVertical = ({ book, onClick, children }) => {
    return (
        <div className="book-swiper__slide">
            <div className="book-slider">
                <div style={{ position: "relative", display: "flex" }}>
                    <a style={{ height: "220px", width: "138px" }} href={`/books/${book.slug}`}>
                        <div className="book-slider__picture">
                            <picture>
                                <source />
                                <img className="book-slider__picture-img" src={book.image} alt={book.title} />
                            </picture>
                        </div>
                    </a>
                </div>
                <div className="book-slider__info">
                    <div className="book-slider__main">
                        <a href={`/books/${book.slug}`} className='book-slider__main-title'>{book.title}</a>
                        <a href={`/books/${book.slug}`} className='book-slider__main-author'>{book.author}</a>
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
                                            {book.avgRating ? book.avgRating.toFixed(1) : 0} ({book.totalRatings || 0})
                                        </div>
                                    </span>
                                </div>
                            </span>
                        </div>
                    </div>
                </div>
                {children && <div className="book-extra">{children}</div>}
            </div>
        </div>
    )
}

export default BookVertical
