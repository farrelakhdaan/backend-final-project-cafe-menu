const mongoose = require("mongoose");
const Menu = require("../models/menu.model");

// GET /menus  (bisa ?search=latte&category=coffee&minPrice=10000&maxPrice=30000&isAvailable=true)
const getMenus = async (req, res) => {
  try {
    const { search, category, minPrice, maxPrice, isAvailable } = req.query;
    const filter = {};

    if (search) {
      const safe = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.name = { $regex: safe, $options: "i" };
    }
    if (category) filter.category = category;
    if (isAvailable !== undefined) filter.isAvailable = isAvailable === "true";
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    const menus = await Menu.find(filter).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: menus.length, data: menus });
  } catch (error) {
    res.status(500).json({ success: false, message: "Gagal mengambil data menu", error: error.message });
  }
};

// GET /menus/:id
const getMenuById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Format ID tidak valid" });
    }

    const menu = await Menu.findById(id);
    if (!menu) {
      return res.status(404).json({ success: false, message: "Menu tidak ditemukan" });
    }

    res.status(200).json({ success: true, data: menu });
  } catch (error) {
    res.status(500).json({ success: false, message: "Gagal mengambil data menu", error: error.message });
  }
};

module.exports = { getMenus, getMenuById };