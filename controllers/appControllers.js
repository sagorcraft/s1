const Category = require("../model/categoryModel");
const Todo = require("../model/todoModel");

// ========= Category ============

const categoryController = async (req, res) => {
  let { catName, color, description, owner } = req.body;

  if (!catName || !owner) {
    return res.status(400).json({
      success: false,
      message: "Category and Owner are required",
    });
  }

  let existCategory = await Category.findOne({ catName });

  if (existCategory) {
    return res.status(400).json({
      success: false,
      message: "This category is already exist",
    });
  }

  await Category.create({
    catName,
    color,
    description,
    owner,
  });
};

// ========= Create todo ============

const createTodoController = async (req, res) => {
  let { title, description, priority, date, checklist, category, owner } =
    req.body;

  let imagePath = req.file ? req.file.path : "";

  if (!title || !category || !owner) {
    return res.status(400).json({
      success: false,
      message: "Title, Category and Owner are required",
    });
  }

  await Todo.create({
    title,
    description,
    priority,
    date,
    checklist,
    category,
    owner,
    image: imagePath,
  });
};

module.exports = { categoryController, createTodoController };
