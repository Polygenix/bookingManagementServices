require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const riderRoutes = require("./routes/riderRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const adminRoutes = require("./routes/adminRoutes");

const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./docs/swagger");
const testRoutes = require("./routes/testRoutes");
const customerTestRoutes = require("./routes/customerTestRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const timeSlotRoutes = require("./routes/timeSlotRoutes");
const customerTimeSlotRoutes = require("./routes/customerTimeSlotRoutes");
const addressRoutes = require("./routes/addressRoutes");
const reportRoutes = require("./routes/reportRoutes");
const patientRoutes = require("./routes/patientRoutes");
const customerReportRoutes = require("./routes/customerReportRoutes");
const adminCustomerRoutes = require("./routes/adminCustomerRoutes");



const contactRoutes = require("./routes/contactRoutes");







const uploadRoutes = require("./routes/uploadRoutes");

const app = express();

app.set("trust proxy", 1);

app.use(cors());
app.use(express.json());
app.use("/api/common/upload", uploadRoutes);
app.use("/api/customer/payments", paymentRoutes);
app.use("/api/admin/time-slots", timeSlotRoutes);
app.use( "/api/customer/time-slots",customerTimeSlotRoutes);
app.use("/api/customer/addresses", addressRoutes);
app.use("/api/customer/reports", customerReportRoutes);
app.use("/api/admin/reports", reportRoutes);
app.use("/api/admin", adminCustomerRoutes);
app.use("/api/customer/patients", patientRoutes);


app.use("/api/contact-us", contactRoutes);


// Auth APIs
app.use("/api/auth", authRoutes);

// Rider APIs
app.use("/api/riders", riderRoutes);

app.use("/api/admin/tests", testRoutes);
app.use("/api/customer/tests", customerTestRoutes);
// Swagger
app.use(
 "/BookingManagementServices",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
);

// Customer Booking APIs
app.use("/api/customer/bookings", bookingRoutes);

// Admin APIs
app.use("/api/admin", adminRoutes);

// Default Route
// app.get("/", (req, res) => {
//   res.json({
//     success: true,
//     message: "Booking API is running"
//   });
// });

app.get("/", (req, res) => {
  res.redirect("/BookingManagementServices");
});

const PORT = process.env.PORT || 5002;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
      console.log(
        `Swagger: http://localhost:${PORT}/BookingManagementServices`
      );
    });
  } catch (error) {
    console.error("Server startup error:", error.message);
    process.exit(1);
  }
};

console.log("Booking API CI/CD Test");
startServer();