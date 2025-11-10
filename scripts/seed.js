const pool = require('../db/pool');

async function seed() {
  try {
    // Clear existing data
    await pool.query('DELETE FROM item');
    await pool.query('DELETE FROM supplier');
    await pool.query('DELETE FROM category');

    // Insert categories
    const categoryResult = await pool.query(`
      INSERT INTO category (name, description) VALUES
      ('Succulents', 'Low-maintenance plants'),
      ('Ferns', 'Lush green plants'),
      ('Flowers', 'Colorful flowering plants')
      RETURNING *;
    `);

    console.log('Categories added:', categoryResult.rows);

    // Insert suppliers
    const supplierResult = await pool.query(`
      INSERT INTO supplier (name, contact_email, phone_number) VALUES
      ('GreenGrow', 'contact@greengrow.com', '123-456-7890'),
      ('PlantCo', 'info@plantco.com', '987-654-3210')
      RETURNING *;
    `);

    console.log('Suppliers added:', supplierResult.rows);

    // Insert items
    const itemResult = await pool.query(`
      INSERT INTO item (name, description, price, stock, category_id, supplier_id) VALUES
      ('Aloe Vera', 'Healing succulent', 9.99, 50, 1, 1),
      ('Boston Fern', 'Indoor fern', 14.99, 30, 2, 2),
      ('Rose', 'Red flowering plant', 7.99, 20, 3, 1)
      RETURNING *;
    `);

    console.log('Items added:', itemResult.rows);

    console.log('Database seeding completed!');
  } catch (err) {
    console.error('Error seeding database:', err);
  } finally {
    pool.end();
  }
}

seed();
