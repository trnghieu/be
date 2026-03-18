import MedicalVisit from "../models/MedicalVisit.js"

export const getMedical = async (req, res) => {
  const data = await MedicalVisit.find()
  res.json(data)
}

export const createMedical = async (req, res) => {
  const item = await MedicalVisit.create(req.body)
  res.json(item)
}