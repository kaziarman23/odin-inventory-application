# 🌿 Nursery Inventory Management App

A full-stack **Node.js + Express + PostgreSQL** application to manage a plant nursery inventory.  
Users can view, create, edit, and delete **items, categories, and suppliers**. Admin-protected actions ensure only authorized changes.

---

## 📁 Project Structure

```

inventory-app/
│
├── app.js
├── package.json
├── db/
│   └── pool.js
├── controllers/
│   ├── categoryController.js
│   ├── itemController.js
│   └── supplierController.js
├── routes/
│   ├── categories.js
│   ├── items.js
│   └── suppliers.js
├── views/
│   ├── categories/
│   ├── items/
│   └── suppliers/
├── scripts/
│   └── seed.js
├── .env
└── README.md

```

---

## 🚀 Features

- List, view, and manage **categories, items, and suppliers**
- Create new items, categories, and suppliers
- Edit existing items
- Delete items and suppliers with **admin password protection**
- Detailed views for individual items
- Easy database seeding with dummy data

---

## 🧰 Technologies Used

- **Node.js** – Server runtime
- **Express.js** – Web framework
- **EJS** – Templating engine for dynamic HTML
- **PostgreSQL** – Relational database
- **dotenv** – Environment variable management

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/kaziarman23/odin-inventory-application.git
cd odin-inventory-application
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Configure Environment Variables

Create a `.env` file in the root:

```
DATABASE_URL=postgresql://localhost/nursery_inventory
ADMIN_PASSWORD=supersecret
```

- `DATABASE_URL` – your PostgreSQL database URL
- `ADMIN_PASSWORD` – password required for deleting/updating items or suppliers

### 4️⃣ Create the Database

```bash
createdb nursery_inventory
```

Run the SQL schema to create tables (or use a migration tool).

### 5️⃣ Seed Dummy Data

```bash
node scripts/seed.js
```

This populates your database with:

- 3 categories (Succulents, Ferns, Flowers)
- 2 suppliers (GreenGrow, PlantCo)
- 3 items (Aloe Vera, Boston Fern, Rose)

### 6️⃣ Run the App

```bash
node app.js
```

Visit: `http://localhost:3000`

---

## 🌐 Routes

| Route                | Method | Description                               |
| -------------------- | ------ | ----------------------------------------- |
| `/items`             | GET    | List all items                            |
| `/items/new`         | GET    | Form to create new item                   |
| `/items/new`         | POST   | Create item                               |
| `/items/:id`         | GET    | View item details                         |
| `/items/:id/edit`    | GET    | Edit item form                            |
| `/items/:id/edit`    | POST   | Update item                               |
| `/items/delete`      | POST   | Delete item (admin password required)     |
| `/categories`        | GET    | List all categories                       |
| `/categories/new`    | GET    | Create category form                      |
| `/categories/new`    | POST   | Create category                           |
| `/categories/:id`    | GET    | View category details (items in category) |
| `/categories/delete` | POST   | Delete category (blocked if items exist)  |
| `/suppliers`         | GET    | List all suppliers                        |
| `/suppliers/new`     | GET    | Create supplier form                      |
| `/suppliers/new`     | POST   | Create supplier                           |
| `/suppliers/delete`  | POST   | Delete supplier (admin password required) |

---

## 🧪 Testing Your App

1. Visit `/items` to see all items.
2. Click **Add New Item** to create an item.
3. Click an item to see its details.
4. Edit an item with `/items/:id/edit`.
5. Delete items or suppliers by entering the admin password.
6. Visit `/categories` and `/suppliers` to manage them.

---

## 💡 Future Improvements

- Add **user authentication** for multiple roles (admin vs staff)
- Implement **search and filters** for items
- Add **image uploads** for items
- Improve styling with **Bootstrap** or **Tailwind CSS**

---

## 🏁 License

This project is open-source and available under the [MIT License](LICENSE).

---

### ✨ Author

Created by **[kazi Arman]**
📧 [[kaziarman@proton.me](mailto:kaziarman@proton.me)]
🌐 [[https://github.com/kaziarman23](https://github.com/kaziarman23)]
