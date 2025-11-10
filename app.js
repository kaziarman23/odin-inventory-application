const express = require('express');
const path = require('path');
const categoriesRouter = require('./routes/categories');
const itemsRouter = require('./routes/items');
const suppliersRouter = require('./routes/suppliers');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => res.redirect('/items'));

app.use('/categories', categoriesRouter);
app.use('/items', itemsRouter);
app.use('/suppliers', suppliersRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
