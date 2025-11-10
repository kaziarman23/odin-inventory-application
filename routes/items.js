const pool = require("../db/pool");

// READ - all items
exports.item_list = async (req, res) => {
  const { rows } = await pool.query(`
    SELECT item.*, category.name AS category_name, supplier.name AS supplier_name
    FROM item
    LEFT JOIN category ON item.category_id = category.id
    LEFT JOIN supplier ON item.supplier_id = supplier.id
    ORDER BY item.name
  `);
  res.render("items/index", { title: "All Items", items: rows });
};

// READ - single item
exports.item_detail = async (req, res) => {
  const id = req.params.id;
  const { rows } = await pool.query(
    `
    SELECT item.*, category.name AS category_name, supplier.name AS supplier_name
    FROM item
    LEFT JOIN category ON item.category_id = category.id
    LEFT JOIN supplier ON item.supplier_id = supplier.id
    WHERE item.id = $1
  `,
    [id]
  );
  if (!rows[0]) return res.status(404).send("Item not found");
  res.render("items/detail", { item: rows[0], title: "Item Details" });
};

// CREATE - form
exports.item_create_get = async (req, res) => {
  const categories = (await pool.query("SELECT * FROM category")).rows;
  const suppliers = (await pool.query("SELECT * FROM supplier")).rows;
  res.render("items/form", { title: "Add Item", categories, suppliers });
};

// CREATE - POST
exports.item_create_post = async (req, res) => {
  const { name, description, price, stock, category_id, supplier_id } =
    req.body;
  await pool.query(
    `INSERT INTO item (name, description, price, stock, category_id, supplier_id)
     VALUES ($1, $2, $3, $4, $5, $6)`,
    [name, description, price, stock, category_id || null, supplier_id || null]
  );
  res.redirect("/items");
};

// UPDATE - form
exports.item_update_get = async (req, res) => {
  const id = req.params.id;
  const item = (await pool.query("SELECT * FROM item WHERE id = $1", [id]))
    .rows[0];
  if (!item) return res.status(404).send("Item not found");
  const categories = (await pool.query("SELECT * FROM category")).rows;
  const suppliers = (await pool.query("SELECT * FROM supplier")).rows;
  res.render("items/form", { title: "Edit Item", item, categories, suppliers });
};

// UPDATE - POST
exports.item_update_post = async (req, res) => {
  const id = req.params.id;
  const { name, description, price, stock, category_id, supplier_id } =
    req.body;
  await pool.query(
    `UPDATE item SET name=$1, description=$2, price=$3, stock=$4, category_id=$5, supplier_id=$6 WHERE id=$7`,
    [
      name,
      description,
      price,
      stock,
      category_id || null,
      supplier_id || null,
      id,
    ]
  );
  res.redirect(`/items/${id}`);
};

// DELETE
exports.item_delete_post = async (req, res) => {
  const { id, adminPassword } = req.body;
  if (adminPassword !== process.env.ADMIN_PASSWORD) {
    return res.status(403).send("Invalid admin password");
  }
  await pool.query("DELETE FROM item WHERE id=$1", [id]);
  res.redirect("/items");
};
