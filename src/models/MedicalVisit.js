// models/MedicalVisit.js
import mongoose from "mongoose"

const medicalVisitSchema = new mongoose.Schema(
  {
    pet: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Pet",
      required: true,
    },
    date: String,
    issue: String,
    treatment: String,
    revisit: String,
    clinic: String,
  },
  { timestamps: true }
)

export default mongoose.model("MedicalVisit", medicalVisitSchema)