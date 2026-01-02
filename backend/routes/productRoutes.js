const express = require('express');
const router = express.Router();
const {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct
} = require('../controllers/productController');
const { validateProduct, handleValidationErrors } = require('../middleware/validator');

router.route('/')
  .get(getProducts)
  .post(validateProduct, handleValidationErrors, createProduct);

router.route('/:id')
  .get(getProduct)
  .put(validateProduct, handleValidationErrors, updateProduct)
  .delete(deleteProduct);

module.exports = router;
