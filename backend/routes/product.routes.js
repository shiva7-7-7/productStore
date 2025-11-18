import { Router } from "express";
import { createProduct,deleteProduct,getProduct,updateProduct,getProducts } from "../controller/product.controller.js";
export const productRouter=Router();

productRouter.get('/',getProducts);
productRouter.get('/:id',getProduct);
productRouter.post('/',createProduct);
productRouter.put('/:id',updateProduct);
productRouter.delete('/:id',deleteProduct);
