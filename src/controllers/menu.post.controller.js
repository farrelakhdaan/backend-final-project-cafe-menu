const Menu = require("../models/menu.model");

// POST /menus
const createMenu = async (req, res) => {
  try {
    const menu = await Menu.create(req.body);
    res.status(201).json({ success: true, message: "Menu berhasil ditambahkan", data: menu });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ success: false, message: error.message });
    }
    res.status(500).json({ success: false, message: "Gagal menambah menu", error: error.message });
  }
};

module.exports = { createMenu };