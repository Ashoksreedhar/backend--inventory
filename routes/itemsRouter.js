import express from "express"
import { getAllItems, getItem, addItem, updateItem, deleteItem, filterItems } from "../controllers/inventoryControllers.js"
import validateItem from "../middleware/validation.js";

const router = express.Router();

router.get("/", getAllItems)
router.get("/filter", filterItems)
router.get('/:id', getItem);
router.post('/', validateItem, addItem);
router.put("/:id", updateItem);
router.delete("/:id", deleteItem);

export default router;
