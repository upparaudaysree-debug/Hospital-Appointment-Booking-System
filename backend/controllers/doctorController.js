const Doctor = require("../models/Doctor");

const addDoctor = async (req, res) => {
  try {
    const { name, specialty, experience, availability } = req.body;

    const doctor = await Doctor.create({
      name,
      specialty,
      experience,
      availability
    });

    res.status(201).json({
      message: "Doctor added successfully",
      doctor
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find().sort({ createdAt: -1 });
    res.status(200).json(doctors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndDelete(req.params.id);

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    res.status(200).json({ message: "Doctor removed successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addDoctor,
  getDoctors,
  deleteDoctor
};