const Cases = require("../models/caseModels");

exports.createcase = async (req, res) => {
  try {
    const newCase = await Cases.create(req.body);
    res.status(201).json({ message: "Case created", data: newCase });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getcase = async (req, res) => {
  try {
    const allCases = await Cases.find();
    res.json(allCases);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.searchcase = async (req, res) => {
  try {
    const singleCase = await Cases.findById(req.params.id);
    if (!singleCase) return res.status(404).json({ message: "Case not found" });
    res.json(singleCase);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updatecase = async (req, res) => {
  try {
    const updatedCase = await Cases.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: "Case updated", data: updatedCase });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deletecase = async (req, res) => {
  try {
    await Cases.findByIdAndDelete(req.params.id);
    res.json({ message: "Case deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
