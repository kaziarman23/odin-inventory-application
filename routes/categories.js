const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');

router.get('/', categoryController.category_list);
router.get('/new', categoryController.category_create_get);
router.post('/new', categoryController.category_create_post);
router.get('/:id', categoryController.category_detail);
router.post('/delete', categoryController.category_delete_post);

module.exports = router;
