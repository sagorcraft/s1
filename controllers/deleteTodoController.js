const Todo = require("../model/todoModel");

const deleteTodoController = async (req, res) => {
  let { id } = req.params;
  let { isImageDelete } = req.body;

  if (isImageDelete) {
    let data = await Todo.findOneAndUpdate(
      { _id: id },
      { image: "" },
      { returnDocument: "after" },
    );

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "Image Deleted",
      data: data,
    });
  } else {
    let data = await Todo.deleteOne({ _id: id });

    if (data.deletedCount === 0) {
      res.status(404).json({
        success: false,
        message: "Todo Not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Deleted",
    });
  }
};

module.exports = deleteTodoController;
