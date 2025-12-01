import express from "express"
const router = express.Router();
import { addToCollection, getCollections, removeMultipleFavorites, craeteCollection, getAllCollections } from "../controllers/favControllers.js";
import { verifyJWT } from "../middleware/verifyJWT.js";

router.use(verifyJWT);

router.get("/collection/:colId", getCollections);
router.post("/collection/toggle", addToCollection);
router.post("/collection", craeteCollection);
router.post("/remove-multiple", removeMultipleFavorites);
router.get("/collections", getAllCollections); 



export default router