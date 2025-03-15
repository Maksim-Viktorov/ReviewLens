import express from "express";

import {  //imported controllers
  getAllProducts, getProductById, addProduct, updateProduct, deleteProduct,
} from "../controllers/product.controller";
const router = express.Router();

//API Endpoints for each controller
router.get("/", getAllProducts);
router.get("/:id", getProductById);
router.post("/", addProduct);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct); 
export default router;