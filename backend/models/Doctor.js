const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    specialty: {
      type: String,
      required: true
    },
    experience: {
      type: String,
      required: true
    },
    availability: {
      type: String,
      default: "Available"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Doctor", doctorSchema);