const pool = require("../db/pool");

// READ - all suppliers
exports.supplier_list = async (req, res) => {
  const { rows } = await pool.query("SELECT * FROM supplier ORDER BY name");
  res.render("suppliers/index", { title: "All Suppliers", suppliers: rows });
};

// CREATE - form
exports.supplier_create_get = (req, res) => {
  res.render("suppliers/form", { title: "Add Supplier" });
};

// CREATE - POST
exports.supplier_create_post = async (req, res) => {
  const { name, contact_email, phone_number } = req.body;
  await pool.query(
    "INSERT INTO supplier (name, contact_email, phone_number) VALUES ($1,$2,$3)",
    [name, contact_email, phone_number]
  );
  res.redirect("/suppliers");
};

// DELETE
exports.supplier_delete_post = async (req, res) => {
  const { id, adminPassword } = req.body;
  if (adminPassword !== process.env.ADMIN_PASSWORD) {
    return res.status(403).send("Invalid admin password");
  }
  await pool.query("DELETE FROM supplier WHERE id=$1", [id]);
  res.redirect("/suppliers");
};
