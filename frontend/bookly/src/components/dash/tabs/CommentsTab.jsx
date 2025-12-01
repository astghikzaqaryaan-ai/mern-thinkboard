import { Link } from "react-router-dom";
import { Book, Trash, Heart } from "lucide-react";
import {
  useGetNotesByUserQuery,
  useDeleteNoteMutation,
  useToggleNoteLikeMutation,
} from "../../../features/notes/notesApiSlice";
import { useSelector } from "react-redux";
import { selectCurrentUser } from "../../../features/auth/authSlice";
import "../../../styles/Book.css"

const CommentsTab = () => {
  const user = useSelector(selectCurrentUser);
  const { data: notesData, isLoading, isError, refetch } = useGetNotesByUserQuery();
  const [deleteNote] = useDeleteNoteMutation();
  const [toggleNoteLike] = useToggleNoteLikeMutation();
  const notesArray = Array.isArray(notesData) ? notesData : [];

  const handleDeleteNote = async (noteId) => {
    try {
      await deleteNote(noteId).unwrap();
      refetch();
    } catch (error) {
      console.error("Failed to delete note:", error);
    }
  };

  const handleToggleLike = async (noteId) => {
    try {
      await toggleNoteLike(noteId).unwrap();
    } catch (error) {
      console.error(error);
    }
  };

  const isLikedByUser = (note) => {
    if (!user || !note?.likes) return false;
    const userId = String(user._id ?? user.id);
    return note.likes.some((likeId) => String(likeId) === userId);
  };

  if (isLoading) return <p>Loading comments...</p>;
  if (isError) return <p>Error loading comments</p>;
  if (notesArray.length === 0) return <p>No comments yet</p>;

  return (
    <div className="main-wrapper">
      <h3 className="section-title">My Comments</h3>
      <ul className="my-notes">
        {notesArray.map((note) => (
          <li key={note._id} className="comment-input" style={{ margin: "0 0 12px 0" }}>
            <div className="flex-between">
              <div className="flex-center">
                <Book size={18} />
                {note.book ? (
                  <Link className="book-title-link" to={`/books/${note.book.slug}`}>
                    {note.book.title}
                  </Link>
                ) : (
                  <span>Book unavailable</span>
                )}
              </div>
              <div className="comment-actions">
                <span className="action button" onClick={() => handleDeleteNote(note._id)}>
                  <Trash size={17} />
                </span>
              </div>
            </div>

            <div style={{ marginTop: "6px" }}>
              <img src={user.image} alt="" />
              <span className="comment-title">{user.name}</span>
            </div>

            <div className="bottom" style={{ marginTop: "0", justifyContent: "space-between" }}>
              <div className="comment-text">{note.content}</div>
            </div>

            <div style={{ display: "flex", alignItems: "center", marginTop: "12px" }}>
              <span
                onClick={() => handleToggleLike(note._id)}
                className="flex-center comment-heart"
                style={{ gap: "3px" }}
              >
                <Heart
                  size={22}
                  color={isLikedByUser(note) ? "red" : "var(--gray)"}
                  fill={isLikedByUser(note) ? "red" : "none"}
                />
                {note.likes?.length || ""}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CommentsTab
