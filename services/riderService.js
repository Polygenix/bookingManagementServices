
const riderRepository = require("../repositories/riderRepository");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const generateToken = (rider) => {
  return jwt.sign(
    {
      riderId: rider._id,
      role: "rider"
    },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};

const createRider = async (data, adminId) => {
  const { name, email, phone, password, vehicleType, licenseNumber } = data;

  if (!name || !email || !phone || !password || !vehicleType || !licenseNumber) {
    throw new Error("Name, email, phone, password, vehicle type and license number are required");
  }

  if (!["bike", "auto", "car"].includes(vehicleType)) {
    throw new Error("Vehicle type must be either bike, auto, or car");
  }

  if (password.length < 8) {
    throw new Error("Password must contain at least 8 characters");
  }

  const normalizedEmail = email.trim().toLowerCase();
  const normalizedLicense = licenseNumber.trim();

  const existingEmail = await riderRepository.emailExists(normalizedEmail);
  if (existingEmail) {
    const error = new Error("Email already registered");
    error.statusCode = 409;
    throw error;
  }

  const existingLicense = await riderRepository.licenseNumberExists(normalizedLicense);
  if (existingLicense) {
    const error = new Error("License number already registered");
    error.statusCode = 409;
    throw error;
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const rider = await riderRepository.createRider({
    name: name.trim(),
    email: normalizedEmail,
    phone: phone.trim(),
    password: hashedPassword,
    vehicleType,
    licenseNumber: normalizedLicense,
    createdBy: adminId
  });

  const token = generateToken(rider);

  return {
    rider: {
      id: rider._id,
      name: rider.name,
      email: rider.email,
      phone: rider.phone,
      vehicleType: rider.vehicleType,
      licenseNumber: rider.licenseNumber,
      status: rider.status,
      isVerified: rider.isVerified
    },
    token
  };
};

const riderLogin = async (data) => {
  const { email, password } = data;

  if (!email || !password) {
    throw new Error("Email and password are required");
  }

  const rider = await riderRepository.findByEmail(email.trim().toLowerCase(), true);

  if (!rider) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  if (rider.status !== "active") {
    const error = new Error("Your account has been deactivated. Please contact support.");
    error.statusCode = 403;
    throw error;
  }

  const isMatch = await bcrypt.compare(password, rider.password);

  if (!isMatch) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  const token = generateToken(rider);

  return {
    rider: {
      id: rider._id,
      name: rider.name,
      email: rider.email,
      phone: rider.phone,
      vehicleType: rider.vehicleType,
      status: rider.status,
      isVerified: rider.isVerified
    },
    token
  };
};

const getRiderById = async (id) => {
  const rider = await riderRepository.findById(id);

  if (!rider) {
    const error = new Error("Rider not found");
    error.statusCode = 404;
    throw error;
  }

  return rider;
};

const getAllRiders = async (filters = {}) => {
  return await riderRepository.findAll(filters);
};

const updateRiderStatus = async (id, status) => {
  if (!["active", "inactive", "suspended"].includes(status)) {
    throw new Error("Status must be either active, inactive, or suspended");
  }

  const rider = await riderRepository.updateRider(id, { status });

  if (!rider) {
    const error = new Error("Rider not found");
    error.statusCode = 404;
    throw error;
  }

  return rider;
};

const verifyRider = async (id) => {
  const rider = await riderRepository.updateRider(id, { isVerified: true });

  if (!rider) {
    const error = new Error("Rider not found");
    error.statusCode = 404;
    throw error;
  }

  return rider;
};

const deleteRider = async (id) => {
  const rider = await riderRepository.deleteRider(id);

  if (!rider) {
    const error = new Error("Rider not found");
    error.statusCode = 404;
    throw error;
  }

  return rider;
};

const updateRiderProfile = async (id, data) => {
  const { name, phone, vehicleType, licenseNumber } = data;

  if (vehicleType && !["bike", "auto", "car"].includes(vehicleType)) {
    throw new Error("Vehicle type must be either bike, auto, or car");
  }

  if (licenseNumber) {
    const normalizedLicense = licenseNumber.trim();
    const existingLicense = await riderRepository.findById(id);

    if (existingLicense && existingLicense.licenseNumber !== normalizedLicense) {
      const licenseExists = await riderRepository.licenseNumberExists(normalizedLicense);
      if (licenseExists) {
        const error = new Error("License number already registered");
        error.statusCode = 409;
        throw error;
      }
    }
  }

  const updateData = {};
  if (name) updateData.name = name.trim();
  if (phone) updateData.phone = phone.trim();
  if (vehicleType) updateData.vehicleType = vehicleType;
  if (licenseNumber) updateData.licenseNumber = licenseNumber.trim();

  const rider = await riderRepository.updateRiderProfile(id, updateData);

  if (!rider) {
    const error = new Error("Rider not found");
    error.statusCode = 404;
    throw error;
  }

  return rider;
};

module.exports = {
  createRider,
  riderLogin,
  getRiderById,
  getAllRiders,
  updateRiderStatus,
  updateRiderProfile,
  verifyRider,
  deleteRider
};
