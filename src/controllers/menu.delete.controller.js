const mongoose = require("mongoose");
const Menu = require("../models/menu.model");

// DELETE /menus/:id
const deleteMenu = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Format ID tidak valid" });
    }

    const menu = await Menu.findByIdAndDelete(id);
    if (!menu) {
      return res.status(404).json({ success: false, message: "Menu tidak ditemukan" });
    }

    res.status(200).json({ success: true, message: "Menu berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Gagal menghapus menu", error: error.message });
  }
};

module.exports = { deleteMenu };