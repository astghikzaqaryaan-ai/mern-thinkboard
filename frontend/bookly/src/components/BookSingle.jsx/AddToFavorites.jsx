import { useState, useEffect } from "react";
import { Heart } from "lucide-react";
import { useSelector } from "react-redux";
import { useGetAllCollectionsQuery, useAddToCollectionMutation, useCraeteCollectionMutation } from "../../features/book/favApiSlice";
import { selectCurrentUser } from "../../features/auth/authSlice";

const AddToFavorites = ({ book, t }) => {
    const user = useSelector(selectCurrentUser);
    const { data: allCollections } = useGetAllCollectionsQuery();
    const [addToCollection] = useAddToCollectionMutation();

    const favoriteCollection = allCollections?.collections?.find(col => col.name === "Favorites");
    const initiallyFavorite = favoriteCollection?.books?.some(b => b._id === book?._id);

    const [localFavorite, setLocalFavorite] = useState(initiallyFavorite);

    const [modalOpen, setModalOpen] = useState(false)
    const [collectionName, setCollectionName] = useState("");
    const [createCollection, { isLoading }] = useCraeteCollectionMutation();

    useEffect(() => {
        setLocalFavorite(initiallyFavorite);
    }, [initiallyFavorite]);

    const handleFavoriteClick = async () => {
        if (!book) return;
        setLocalFavorite(prev => !prev);
        try {
            await addToCollection({ bookId: book._id, name: "Favorites" }).unwrap();
        } catch (err) {
            console.error("Failed to update favorites:", err);
            setLocalFavorite(prev => !prev);
        }
    };

    const handleOverlayClick = () => setModalOpen(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!collectionName.trim()) return;

        try {
            await createCollection(collectionName).unwrap();
            setCollectionName("");
            setModalOpen(false);
            await refetch();
        } catch (err) {
            console.error(err);
        }
    };

    const handleToggle = (e) => {
        setModalOpen((prev) => !prev)
    }
    return (
        <div onClick={(e) => handleToggle()} className="book-details-button">
            <div className="btn-book btn-book-secondary">
                {t("add_to_my_books")}
            </div>
            {modalOpen && (
                <div className="modal-dropdown" onClick={handleOverlayClick} >
                    <div className="modal-down-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-body" onClick={handleFavoriteClick}>
                            <div className="modal-element">
                                <div className="modal-element-single favorites">
                                    <div className="modal-icon">
                                        <Heart
                                            size={17}
                                            color={localFavorite ? "red" : "var(--text-primary)"}
                                            fill={localFavorite ? "#F45B69" : "none"}
                                            style={{ marginRight: "10px" }}
                                        />
                                    </div>
                                    <div className="modal-text">
                                        {localFavorite ? t("in favorites") : t("add_to_my_books")}
                                    </div>
                                </div>
                                <div className="modal-element-single">
                                    <div className="modal-icon">
                                        <Heart
                                            size={17}
                                            color={localFavorite ? "red" : "var(--text-primary)"}
                                            fill={localFavorite ? "#F45B69" : "none"}
                                            style={{ marginRight: "10px" }}
                                        />
                                    </div>
                                    <div className="modal-text">
                                        {localFavorite ? t("in favorites") : t("add_to_my_books")}
                                    </div>
                                </div>
                                <div className="modal-element-single">
                                    <div className="modal-icon">
                                        <Heart
                                            size={17}
                                            color={localFavorite ? "red" : "var(--text-primary)"}
                                            fill={localFavorite ? "#F45B69" : "none"}
                                            style={{ marginRight: "10px" }}
                                        />
                                    </div>
                                    <div className="modal-text">
                                        {localFavorite ? t("in favorites") : t("add_to_my_books")}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            )}
        </div>
    );
};

export default AddToFavorites;
