const mongoose = require("mongoose");
const { Schema } = mongoose;

const todoSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    default: "",
  },
  priority: {
    type: String,
    enum: ["high", "medium", "low"],
    default: "medium",
  },
  date: {
    type: Date,
    default: Date.now,
  },
  checklist: [
    {
      subtitle: {
        type: String,
      },
      isCompleted: {
        type: Boolean,
        default: false,
      },
    },
  ],
  category: {
    type: Schema.Types.ObjectId,
    ref: "Category",
    default: true,
  },
  owner: {
    type: Schema.Types.ObjectId,
    ref: "User",
    default: true,
  },
  image: {
    type: String,
    default: "",
  },
});

module.exports = mongoose.model("Todo", todoSchema);
