
const riderService = require("../services/riderService");

const createRider = async (req, res) => {
  try {
    const result = await riderService.createRider(req.body, req.user._id);

    res.status(201).json({
      success: true,
      message: "Rider registered successfully by admin",
      data: result
    });
  } catch (error) {
    res.status(error.statusCode || 400).json({
      success: false,
      message: error.message
    });
  }
};

const riderLogin = async (req, res) => {
  try {
    const result = await riderService.riderLogin(req.body);

    res.status(200).json({
      success: true,
      message: "Rider login successful",
      data: result
    });
  } catch (error) {
    res.status(error.statusCode || 400).json({
      success: false,
      message: error.message
    });
  }
};

const getRiderById = async (req, res) => {
  try {
    const rider = await riderService.getRiderById(req.params.id);

    res.status(200).json({
      success: true,
      message: "Rider fetched successfully",
      data: rider
    });
  } catch (error) {
    res.status(error.statusCode || 400).json({
      success: false,
      message: error.message
    });
  }
};

const getAllRiders = async (req, res) => {
  try {
    const filters = {};
    if (req.query.status) filters.status = req.query.status;
    if (req.query.isVerified) filters.isVerified = req.query.isVerified === "true";

    const riders = await riderService.getAllRiders(filters);

    res.status(200).json({
      success: true,
      message: "Riders fetched successfully",
      data: riders,
      count: riders.length
    });
  } catch (error) {
    res.status(error.statusCode || 400).json({
      success: false,
      message: error.message
    });
  }
};

const updateRiderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({
        success: false,
        message: "Status is required"
      });
    }

    const rider = await riderService.updateRiderStatus(req.params.id, status);

    res.status(200).json({
      success: true,
      message: "Rider status updated successfully",
      data: rider
    });
  } catch (error) {
    res.status(error.statusCode || 400).json({
      success: false,
      message: error.message
    });
  }
};

const verifyRider = async (req, res) => {
  try {
    const rider = await riderService.verifyRider(req.params.id);

    res.status(200).json({
      success: true,
      message: "Rider verified successfully",
      data: rider
    });
  } catch (error) {
    res.status(error.statusCode || 400).json({
      success: false,
      message: error.message
    });
  }
};

const deleteRider = async (req, res) => {
  try {
    const rider = await riderService.deleteRider(req.params.id);

    res.status(200).json({
      success: true,
      message: "Rider deleted successfully",
      data: rider
    });
  } catch (error) {
    res.status(error.statusCode || 400).json({
      success: false,
      message: error.message
    });
  }
};

const updateRiderProfile = async (req, res) => {
  try {
    const rider = await riderService.updateRiderProfile(req.params.id, req.body);

    res.status(200).json({
      success: true,
      message: "Rider profile updated successfully",
      data: rider
    });
  } catch (error) {
    res.status(error.statusCode || 400).json({
      success: false,
      message: error.message
    });
  }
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
