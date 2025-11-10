const pool = require('../db/pool');

// READ - all categories
exports.category_list = async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM category ORDER BY name');
  res.render('categories/index', { title: 'All Categories', categories: rows });
};

// READ - single category
exports.category_detail = async (req, res) => {
  const categoryId = req.params.id;
  const category = await pool.query('SELECT * FROM category WHERE id = $1', [categoryId]);
  const items = await pool.query('SELECT * FROM item WHERE category_id = $1', [categoryId]);
  res.render('categories/detail', { category: category.rows[0], items: items.rows });
};

// CREATE - form
exports.category_create_get = (req, res) => {
  res.render('categories/form', { title: 'Create Category' });
};

// CREATE - POST
exports.category_create_post = async (req, res) => {
  const { name, description } = req.body;
  await pool.query('INSERT INTO category (name, description) VALUES ($1, $2)', [name, description]);
  res.redirect('/categories');
};

// DELETE - with safety
exports.category_delete_post = async (req, res) => {
  const { id } = req.body;
  const { rows } = await pool.query('SELECT * FROM item WHERE category_id = $1', [id]);
  if (rows.length > 0) {
    res.send('Cannot delete category with existing items.');
  } else {
    await pool.query('DELETE FROM category WHERE id = $1', [id]);
    res.redirect('/categories');
  }
};
