const Response = require("../models/Response");

// Submit Response
exports.submitResponse = async (req, res) => {
  const response = await Response.create(req.body);
  res.status(201).json(response);
};

// Get Responses of a Form
exports.getResponses = async (req, res) => {
  const responses = await Response.find({ formId: req.params.formId });
  res.json(responses);
};
