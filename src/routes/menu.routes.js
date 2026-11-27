const express = require("express");
const router = express.Router();

const { getMenus, getMenuById } = require("../controllers/menu.get.controller");
const { createMenu } = require("../controllers/menu.post.controller");
const { updateMenu } = require("../controllers/menu.put.controller");
const { deleteMenu } = require("../controllers/menu.delete.controller");

router.get("/", getMenus);
router.get("/:id", getMenuById);
router.post("/", createMenu);
router.put("/:id", updateMenu);
router.delete("/:id", deleteMenu);

module.exports = router;