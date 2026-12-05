
const express = require("express");
const router = express.Router();

const riderController = require("../controllers/riderController");
const { authenticate, authorize } = require("../middleware/auth");

// Public rider login
router.post("/login", riderController.riderLogin);

// Admin only - create rider
router.post(
  "/create",
  authenticate,
  authorize("admin"),
  riderController.createRider
);

// Admin only - get all riders
router.get(
  "/",
  authenticate,
  authorize("admin"),
  riderController.getAllRiders
);

// Admin only - get rider by ID
router.get(
  "/:id",
  authenticate,
  authorize("admin"),
  riderController.getRiderById
);

// Admin only - update rider profile
router.put(
  "/:id",
  authenticate,
  authorize("admin"),
  riderController.updateRiderProfile
);

// Admin only - update rider status
router.patch(
  "/:id/status",
  authenticate,
  authorize("admin"),
  riderController.updateRiderStatus
);

// Admin only - verify rider
router.patch(
  "/:id/verify",
  authenticate,
  authorize("admin"),
  riderController.verifyRider
);

// Admin only - delete rider
router.delete(
  "/:id",
  authenticate,
  authorize("admin"),
  riderController.deleteRider
);

module.exports = router;
