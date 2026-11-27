const mongoose = require("mongoose");
const Menu = require("../models/menu.model");

// PUT /menus/:id
const updateMenu = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Format ID tidak valid" });
    }

    const menu = await Menu.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!menu) {
      return res.status(404).json({ success: false, message: "Menu tidak ditemukan" });
    }

    res.status(200).json({ success: true, message: "Menu berhasil diubah", data: menu });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ success: false, message: error.message });
    }
    res.status(500).json({ success: false, message: "Gagal mengubah menu", error: error.message });
  }
};

module.exports = { updateMenu };