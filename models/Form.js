const mongoose = require("mongoose");

const fieldSchema = new mongoose.Schema({
  label: String,
  type: {
    type: String,
    enum: ["text", "dropdown", "checkbox", "radio"]
  },
  options: [String],
  required: Boolean
});

const formSchema = new mongoose.Schema({
  title: String,
  description: String,
  fields: [fieldSchema],
  styles: {
    themeColor: String,
    fontSize: String
  }
}, { timestamps: true });

module.exports = mongoose.model("Form", formSchema);
