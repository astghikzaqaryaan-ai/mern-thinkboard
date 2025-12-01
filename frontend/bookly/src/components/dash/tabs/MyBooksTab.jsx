import { useNavigate } from "react-router-dom";
import { EllipsisVertical, LayoutGrid, LayoutList, Trash } from "lucide-react";
import {
  useGetCollectionsQuery,
  useGetAllCollectionsQuery,
  useCraeteCollectionMutation,
  useRemoveMultipleFavoritesMutation,
} from "../../../features/book/favApiSlice";
import { useState } from "react";
import Modal from "../../Modal";
import "../../../styles/Modal.css";
import "../../../styles/BookLayout.css"
import BookVertical from "../../BookLayout.jsx/BookVertical";
import BookHorizontal from "../../BookLayout.jsx/BookHorizontal";

const MyBooksTab = () => {
  const navigate = useNavigate();
  const [showRemove, setShowRemove] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [collectionName, setCollectionName] = useState("");
  const [layout, setLayout] = useState("grid");

  const { data, isLoading, refetch } = useGetAllCollectionsQuery();
  const collections = data?.collections || [];

  const [deleteBook] = useRemoveMultipleFavoritesMutation();
  const [createCollection] = useCraeteCollectionMutation();

  const handleDelete = async (bookId, e) => {
    e.preventDefault();
    try {
      await deleteBook([bookId]).unwrap();
      await refetch();
    } catch (error) {
      console.error(error);
    }
  };

  const handleOverlayClick = () => setIsModalOpen(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!collectionName.trim()) return;

    try {
      await createCollection(collectionName).unwrap();
      setCollectionName("");
      setIsModalOpen(false);
      await refetch();
    } catch (err) {
      console.error(err);
    }
  };

  if (isLoading) return <p>Loading collections...</p>;
  if (collections.length === 0) return <p>No collections yet</p>;

  const toggleLayout = () => {
    setLayout((prev) => (prev === "grid" ? "list" : "grid"));
  };

  const BookComponent = layout === "grid" ? BookVertical : BookHorizontal;

  return (
    <div className="main-wrapper">
      <div className="collection-wrapper">
        <div className="col-header-right">
          <button className="btn" onClick={() => setIsModalOpen(true)}>+ New Collection</button>
          <button onClick={toggleLayout}>
            {layout === "grid" ? <LayoutList size={20} /> : <LayoutGrid size={20} />}
          </button>
        </div>
      </div>

            <div style={{marginLeft: "16px"}} className="book-swiper__header">
        <h2>
          <a href="">
            <span>Favorites</span>
            <div className='ab173d38'>All</div>
          </a>
        </h2>
      </div>
      <div className={layout === "grid" ? "library-grid" : "library-list"}>
        {collections.flatMap((collection) => collection.books).map((book) => (
          <BookComponent
            key={book._id}
            book={book}
            onClick={() => navigate(`/books/${book.slug}`)}
          >
            <div className="book-actions" style={{ position: "absolute", top: 5, right: 5 }}>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowRemove(showRemove === book._id ? null : book._id);
                }}
                className="fav-book-remove flex-center"
                style={{ border: "none" }}
              >
                <EllipsisVertical size={24} />
              </button>

              {showRemove === book._id && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(book._id, e);
                    setShowRemove(null);
                  }}
                  className="small-remove-button flex-center"
                >
                  <Trash size={20} /> Remove
                </button>
              )}
            </div>
          </BookComponent>
        ))}
      </div>

      {isModalOpen && (
        <div className="modal-overlay" onClick={handleOverlayClick}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Create New Collection</h2>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Collection name"
                value={collectionName}
                onChange={(e) => setCollectionName(e.target.value)}
                autoFocus
              />
              <div className="modal-buttons">
                <button type="submit">Create</button>
                <button type="button" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyBooksTab;
