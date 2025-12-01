import User from "../model/userModel.js";
import Note from "../model/Note.js";
import asyncHandler from "express-async-handler"
import bcrypt from "bcrypt";
import mongoose from "mongoose";

export const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select('-password').sort({ createdAt: -1 }).lean()
  if (!users?.length) {
    return res.status(400).json({ message: "No users found" })
  }
  res.json(users)
})

export const createNewUser = asyncHandler(async (req, res) => {
  const { name, email, password, roles } = req.body

  if (!name || !email || !password || !Array.isArray(roles) || !roles.length) {
    return res.status(400).json({ message: `All fields are required` })
  }

  const duplicate = await User.findOne({ email }).lean().exec()

  if (duplicate) {
    return res.status(409).json({ message: "Duplicate Email" })
  }

  const hashedPwd = await bcrypt.hash(password, 10)

  const userObject = { name, email, "password": hashedPwd, roles, isVerified: true }

  const user = await User.create(userObject)

  if (user) {
    res.status(201).json({ message: `New user ${name} created` })
  } else {
    res.status(400).json({ message: `Invalid user data received` })
  }

})

export const updateUserForUser = asyncHandler(async (req, res) => {
  const userId = req.user._id
  const { name } = req.body

  if (!name || name.trim() === "") {
    return res.status(400).json({ message: "name_required" })
  }

  const user = await User.findById(userId)

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  user.name = name.trim();
  await user.save()

  res.status(200).json({ success: true, user: { _id: user._id, name: user.name } });
})


export const updatedUser = asyncHandler(async (req, res) => {
  const { id, name, email, roles, active, password } = req.body

  if (!id || !name || !email || !Array.isArray(roles) || typeof active !== 'boolean') {
    return res.status(400).json({ message: `All fields are required` })
  }

  const user = await User.findById(id).exec()

  if (!user) {
    return res.status(400).json({ message: `User Not found` })
  }

  const duplicate = await User.findOne({ email }).lean().exec()

  if (duplicate && duplicate?._id.toString() !== id) {
    return res.status(409).json({ message: `Duplicate name` })
  }

  user.name = name
  user.email = email
  user.roles = roles
  user.active = active

  if (password) {
    user.password = await bcrypt.hash(password, 10)
  }

  const updatedUser = await user.save()

  res.json({ message: `${updatedUser.name} updated` })
})

export const deleteUser = asyncHandler(async (req, res) => {
  const { ObjectId } = mongoose.Types;
  const { id } = req.body

  if (!id) {
    return res.status(400).json({ message: `User ID required` })
  }

  if (!id || !ObjectId.isValid(id)) {
    return res.status(400).json({ message: "ID is not valid" });
  }

  const user = await User.findById(id).exec()

  if (!user) {
    return res.status(400).json({ message: `User not found` })
  }

  const result = await user.deleteOne()

  const reply = `name ${user.name} with ID ${user._id} deleted`

  res.json(reply)
})




