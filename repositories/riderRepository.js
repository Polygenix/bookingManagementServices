
const Rider = require("../models/Rider");

const createRider = async (riderData) => {
  const rider = new Rider(riderData);
  return await rider.save();
};

const findByEmail = async (email) => {
  return await Rider.findOne({ email: email.toLowerCase() });
};

const findById = async (id) => {
  return await Rider.findById(id);
};

const emailExists = async (email) => {
  return await Rider.findOne({ email: email.toLowerCase() });
};

const licenseNumberExists = async (licenseNumber) => {
  return await Rider.findOne({ licenseNumber });
};

const findAll = async (filters = {}) => {
  return await Rider.find(filters);
};

const updateRider = async (id, updateData) => {
  return await Rider.findByIdAndUpdate(id, updateData, { new: true });
};

const deleteRider = async (id) => {
  return await Rider.findByIdAndDelete(id);
};

module.exports = {
  createRider,
  findByEmail,
  findById,
  emailExists,
  licenseNumberExists,
  findAll,
  updateRider,
  deleteRider
};
