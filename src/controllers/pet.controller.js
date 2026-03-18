// controllers/pet.controller.js
import Pet from "../models/Pet.js"

export const createPet = async (req, res) => {
  try {
    const pet = await Pet.create({
      ...req.body,
      owner: req.user.id,
    })

    res.status(201).json(pet)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const getMyPets = async (req, res) => {
  try {
    const pets = await Pet.find({ owner: req.user.id })
    res.json(pets)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const updatePet = async (req, res) => {
  try {
    const pet = await Pet.findOneAndUpdate(
      { _id: req.params.id, owner: req.user.id },
      req.body,
      { returnDocument: "after" }
    )

    if (!pet) {
      return res.status(404).json({ message: "Không tìm thấy pet" })
    }

    res.json(pet)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const deletePet = async (req, res) => {
  try {
    const pet = await Pet.findOneAndDelete({
      _id: req.params.id,
      owner: req.user.id,
    })

    if (!pet) {
      return res.status(404).json({ message: "Không tìm thấy pet" })
    }

    res.json({ message: "Xóa pet thành công" })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}