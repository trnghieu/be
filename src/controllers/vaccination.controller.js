import Vaccination from "../models/Vaccination.js"

export const getVaccinations = async (req, res) => {
  const data = await Vaccination.find()
  res.json(data)
}

export const createVaccination = async (req, res) => {
  const item = await Vaccination.create(req.body)
  res.json(item)
}

export const deleteVaccination = async (req, res) => {
  await Vaccination.findByIdAndDelete(req.params.id)
  res.json({ message: "Deleted" })
}