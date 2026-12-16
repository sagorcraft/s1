const mongoose = require("mongoose");
const { Schema } = mongoose;

const categorySchema = new Schema({
  catName: {
    type: String,
    required: true,
  },
  color: {
    type: String,
    default: "#3d3d3d",
  },
  description: {
    type: String,
    default: "",
  },
  owner: {
    type: Schema.Types.ObjectId,
    ref: "User",
    default: true,
  },
});

module.exports = mongoose.model("Category", categorySchema);
