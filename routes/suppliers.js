const express = require("express");
const router = express.Router();
const supplierController = require("../controllers/supplierController");

router.get("/", supplierController.supplier_list);
router.get("/new", supplierController.supplier_create_get);
router.post("/new", supplierController.supplier_create_post);
router.post("/delete", supplierController.supplier_delete_post);

module.exports = router;
