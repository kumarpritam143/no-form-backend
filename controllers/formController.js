const Form = require("../models/Form");

// Create Form
exports.createForm = async (req, res) => {
  try {
    const form = await Form.create(req.body);
    res.status(201).json(form);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get All Forms
exports.getForms = async (req, res) => {
  const forms = await Form.find();
  res.json(forms);
};

// Get Single Form
exports.getFormById = async (req, res) => {
  const form = await Form.findById(req.params.id);
  res.json(form);
};

// Update Form
exports.updateForm = async (req, res) => {
  const form = await Form.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(form);
};

// Delete Form
exports.deleteForm = async (req, res) => {
  await Form.findByIdAndDelete(req.params.id);
  res.json({ message: "Form deleted" });
};
