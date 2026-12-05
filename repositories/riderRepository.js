
const Rider = require("../models/Rider");

const createRider = async (riderData) => {
  const rider = new Rider(riderData);
  return await rider.save();
};

const findByEmail = async (email, includePassword = false) => {
  const query = Rider.findOne({ email: email.toLowerCase() });
  if (includePassword) {
    query.select("+password");
  }
  return await query;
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

const updateRiderProfile = async (id, updateData) => {
  const allowedFields = ["name", "phone", "vehicleType", "licenseNumber"];
  const cleanData = {};

  for (const field of allowedFields) {
    if (updateData[field] !== undefined) {
      cleanData[field] = updateData[field];
    }
  }

  if (Object.keys(cleanData).length === 0) {
    return await Rider.findById(id);
  }

  return await Rider.findByIdAndUpdate(id, cleanData, { new: true });
};

module.exports = {
  createRider,
  findByEmail,
  findById,
  emailExists,
  licenseNumberExists,
  findAll,
  updateRider,
  deleteRider,
  updateRiderProfile
};
