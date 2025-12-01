import { useTranslation } from 'react-i18next';
import '../styles/Book.css';
import "../styles/Tabs.css";
import { useParams, useNavigate } from 'react-router-dom';
import { useGetBookBySlugQuery } from '../features/book/bookApiSlice';
import { useGetCategoriesQuery } from '../features/category/categoryApiSlice';
import {
  useGetNotesByBookQuery, useCreateNoteMutation, useToggleNoteLikeMutation
} from '../features/notes/notesApiSlice';
import { useState, useEffect } from 'react';
import { BookOpen, Heart, Download, Play, Send, MessageCircleMore, SendHorizontal } from 'lucide-react';
import { pdfjs } from 'react-pdf';
import { useSelector } from 'react-redux';
import Rating from '../components/Rating';
import { selectCurrentToken, selectCurrentUser } from '../features/auth/authSlice';
import useDayjsLocaleSync from "../features/language/useDayjsLocaleSync";
import dayjs from "../lib/dayjsConfig";
import AddToFavorites from '../components/BookSingle.jsx/AddToFavorites';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString();

const BookSingle = () => {
  const { t } = useTranslation(["book"]);
  const { slug } = useParams();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("favorites");
  const token = useSelector(selectCurrentToken);
  const user = useSelector(selectCurrentUser);
  const lang = useSelector(state => state.language.lang);

  const { data: book, isLoading, isError } = useGetBookBySlugQuery(slug);
  const bookId = book?._id;

  const { data: category } = useGetCategoriesQuery({ page: 1, limit: 100 });
  const categories = category?.ids.map(id => category.entities[id]) || [];

  const { data: bookNotes } = useGetNotesByBookQuery(bookId, { skip: !bookId });
  const [createNote, { isLoading: commentCreateLoading }] = useCreateNoteMutation();
  const [noteContent, setNoteContent] = useState("");
  const [localNotes, setLocalNotes] = useState([]);

  useEffect(() => {
    if (bookNotes) setLocalNotes(bookNotes);
  }, [bookNotes]);

  useDayjsLocaleSync();

  const handleAddNote = async () => {
    if (!noteContent.trim() || !bookId) return;
    try {
      const newNote = await createNote({
        book: bookId,
        content: noteContent,
      }).unwrap();


      const noteToAdd = {
        _id: newNote._id,
        content: noteContent,
        user: {
          name: user?.name,
          email: user?.email,
        },
        createdAt: new Date().toISOString(),
      };

      setLocalNotes(prev => [noteToAdd, ...prev]);
      setNoteContent("");
    } catch (err) {
      console.error("Error creating note:", err);
    }
  };

  const [toggleNoteLike] = useToggleNoteLikeMutation();

  const handleToggleLike = async (noteId) => {
    try {
      await toggleNoteLike(noteId).unwrap()
    } catch (error) {
      console.error(error)
    }
  }

  const isLikedByUser = (n, user) => {
    if (!user || !n?.likes) return false;
    const userId = String(user._id ?? user.id);
    return n.likes.some(likeId => String(likeId) === userId);
  };

  if (isLoading)
    return (
      <div className="book-single-main">
        <div className="top-container"></div>
        <div className="bottom-container">
          <div className="book-intersection">
            <div className="skeleton skeleton-img"></div>
            <div className="book-single-info">
              <div className="skeleton skeleton-title" style={{ marginBottom: "8px" }}></div>
              <div className="skeleton skeleton-subtitle"></div>
            </div>
          </div>
          <div className="tabs-container">
            <div className="tabs-header">
              <div className="skeleton skeleton-tab"></div>
              <div className="skeleton skeleton-tab"></div>
            </div>
            <div className="tabs-content">
              <div className="skeleton skeleton-paragraph"></div>
              <div className="skeleton skeleton-paragraph"></div>
              <div className="skeleton skeleton-paragraph short"></div>
            </div>
          </div>
        </div>
      </div>
    );

  if (isError || !book) return <p>Book not found</p>;

  return (
    <div className="book-single-main">
      <div className="top-container"></div>
      <div className="bottom-container">
        <div className="book-intersection">
          <img src={book.image} alt={book.title} className="book-photo" />
          <div className="book-single-info">
            <h1>{book.title}</h1>
            <p>{book.author}</p>
            <div>
              <button className='book-intersection-read'>
                <Play />
              </button>
            </div>
          </div>
        </div>

        <div className='book-rating'>
          <Rating
            bookId={book._id}
            initialRating={book.userRating || 0}
            totalRatings={book.totalRatings || 0}
            avgRating={book.avgRating || 0}
            onRate={(value) => console.log("Rated", value, "for", book.title)}
          />
        </div>

        {/* Tabs */}
        <div className="tabs-container">
          <div className="tabs-header">
            <button
              className={`tab ${activeTab === "favorites" ? "active" : ""}`}
              onClick={() => setActiveTab("favorites")}
            >
              Details
            </button>
            <button
              className={`tab ${activeTab === "created" ? "active" : ""}`}
              onClick={() => setActiveTab("created")}
            >
              Description
            </button>
          </div>

          <div className="tabs-content">
            <div className={`tab-panel ${activeTab === "favorites" ? "show" : ""}`}>
              <div className="book-details">
                <div className='book-property'>
                  <div className="property-label">{t("categories")}:</div>
                  <div className="property-value">
                    {categories.map(cat => {
                      const label = lang === "en" ? cat.name : cat.translations?.[lang] || cat.name;
                      return (
                        <li
                          key={cat._id}
                          onClick={() => navigate(`/categories/${cat.slug}`)}
                          style={{ cursor: "pointer" }}
                        >
                          {label}
                        </li>
                      );
                    })}
                  </div>
                </div>
                <div className='book-property'>
                  <div className="property-label">{t("language")}:</div>
                  <div className="property-value"><li>{book.language}</li></div>
                </div>
                <div className='book-property'>
                  <div className="property-label">{t("pages")}:</div>
                  <div className="property-value"><li>{book.pages}</li></div>
                </div>
                <div className='book-property'>
                  <div className="property-label">{t("year")}:</div>
                  <div className="property-value"><li>{book.year}</li></div>
                </div>
              </div>
            </div>

            <div className={`tab-panel ${activeTab === "created" ? "show" : ""}`}>
              <div className="created-wrapper">
                <div className='book-description'>
                  {book.description || "No description available."}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="book-actions-container">
          <div className="details-buttons-container">
            <div className="book-details-button">
              <div
                onClick={() => navigate(`/books/${slug}/read`)}
                className="btn-book btn-book-primary"
              >
                <BookOpen size={17} color="var(--white)" style={{ marginRight: "10px" }} />
                {t("read_online")}
              </div>
            </div>
            <AddToFavorites book={book} t={t} />
            <div className="book-details-button">
              <div className="btn-book btn-book-default">
                <Download size={17} color="var(--black-color)" style={{ marginRight: "10px" }} />
                <a href={book.pdf} target="_blank" rel="noopener noreferrer">{t("download")}</a>
              </div>
            </div>
          </div>
        </div>

        {/* Comments */}
        <div className="comments-container">
          <h3 className="section-title">Մեկնաբանություններ</h3>
          <ul className="comment-list">
            {localNotes.map((n) => (
              <li key={n._id} className="comment-input">
                <div className='top'>
                  <img className='avatar' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaDcWINhPeAMFcQ5yD2-ft-VPhNhHzLqWppA&s" alt="" />
                  <span className="comment-title">{n.user?.name}</span>
                  <span style={{ marginLeft: "8px" }} className="comment-date">{dayjs(n.createdAt).fromNow()}</span>
                </div>
                <span className="comment-text">{n.content}</span>
                <div className='bottom'>
                  <span className='action comment-reply'><MessageCircleMore size={20} /></span>
                  <span onClick={() => handleToggleLike(n._id)} className='action comment-heart'>
                    <Heart className="icon" size={22}
                      color={isLikedByUser(n, user) ? "red" : "var(--gray)"}
                      fill={isLikedByUser(n, user) ? "red" : "none"}
                    />
                    {n.likes?.length || 0}</span>
                </div>
              </li>
            ))}
          </ul>

          <div style={{
            position: "relative",
            width: "100%",
            margin: "0 auto"
          }}>
            <textarea
              className="comment-input-user"
              placeholder="Գրեք ձեր միտքը գրքի մասին..."
              value={noteContent}
              onChange={(e) => setNoteContent(e.target.value)}
            />
            <button className={`save-btn ${commentCreateLoading ? "disabled" : ""}`}
              onClick={handleAddNote}
              disabled={commentCreateLoading || !noteContent.trim()}
            >
              <SendHorizontal className='send-btn' />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookSingle;
