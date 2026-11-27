require("dotenv").config();
const mongoose = require("mongoose");
const Menu = require("../models/menu.model");
const menus = require("../data/menus");

const categoryMap = {
  kopi: "coffee",
  nonKopi: "non-coffee",
};

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const data = menus.map((item) => ({
      name: item.nama,
      category: categoryMap[item.kategori],
      price: item.harga,
    }));

    await Menu.deleteMany();
    await Menu.insertMany(data);
    console.log(`${data.length} menu berhasil dimasukkan`);
  } catch (error) {
    console.error("Seed gagal:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

seed();