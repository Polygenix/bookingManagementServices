const swaggerSpec = {
  openapi: "3.0.3",

  info: {
    title: "Booking Management API",
    version: "1.0.0",
    description: "Booking Management API Documentation",
  },

  servers: [
    // {
    //   url: "http://localhost:5002",
    //   description: "Local Server",
    // },
    // {
    //   url: "https://bookingmanagementservices.onrender.com",
    //   description: "Production Server",
    // },
    {
      url: "https://api.devankit.co.in",
      description: "Production Server",
    },
  ],
  


  tags: [
    { name: "Authentication" },
    { name: "Rider Management" },
    { name: "Customer Booking" },
    { name: "Admin Booking" },
    { name: "Admin Test Management" },
    { name: "Common APIs" },
  ],

  components: {
    securitySchemes: {
      BearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
      },
    },

    schemas: {
      RegisterRequest: {
        type: "object",
        required: ["name", "email", "password", "role"],
        properties: {
          name: { type: "string", example: "Ankit" },
          email: { type: "string", example: "ankit@example.com" },
          password: { type: "string", example: "123456" },
          role: {
            type: "string",
            enum: ["admin", "customer"],
            example: "customer",
          },
        },
      },

      LoginRequest: {
        type: "object",
        required: ["email", "password"],
        properties: {
          email: { type: "string", example: "ankit@example.com" },
          password: { type: "string", example: "123456" },
        },
      },

      RiderRegistrationRequest: {
        type: "object",
        required: ["name", "email", "phone", "password", "vehicleType", "licenseNumber"],
        properties: {
          name: { type: "string", example: "John Rider" },
          email: { type: "string", example: "rider@example.com" },
          phone: { type: "string", example: "9876543210" },
          password: { type: "string", example: "SecurePass123" },
          vehicleType: {
            type: "string",
            enum: ["bike", "auto", "car"],
            example: "bike"
          },
          licenseNumber: { type: "string", example: "DL-1234567" }
        }
      },

      RiderLoginRequest: {
        type: "object",
        required: ["email", "password"],
        properties: {
          email: { type: "string", example: "rider@example.com" },
          password: { type: "string", example: "SecurePass123" }
        }
      },

      // UPDATED BOOKING REQUEST
      BookingRequest: {
        type: "object",
        anyOf: [{ required: ["testId"] }, { required: ["testName"] }],
        required: [
          "patientId",
          "bookingDate",
          "timeSlotId",
          "addressId",
        ],
        properties: {
          patientId: {
            type: "string",
            example: "672abc123456789012345679",
            description: "Saved Patient MongoDB ID",
          },
          testName: { type: "string", example: "Blood Test" },
          testId: {
            type: "string",
            example: "6af1a0ea1db09f05854d81ed",
            description: "Selected active test catalog MongoDB ID",
          },
          amount: {
            type: "number",
            example: 500,
            readOnly: true,
            description: "Price copied from the active test catalog entry",
          },
          bookingDate: {
            type: "string",
            format: "date",
            example: "2026-11-10",
          },
          timeSlotId: {
            type: "string",
            example: "672abc123456789012345678",
            description: "Selected Time Slot MongoDB ID",
          },
          addressId: {
            type: "string",
            example: "672def123456789012345678",
            description: "Selected Customer Address MongoDB ID",
          },
          notes: { type: "string", example: "Fasting required" },
        },
      },

      // CUSTOMER BOOKING UPDATE REQUEST
      BookingUpdateRequest: {
        type: "object",
        properties: {
          patientName: {
            type: "string",
            example: "Rahul Sharma",
          },
          testName: {
            type: "string",
            example: "Blood Test",
          },
          age: {
            type: "integer",
            example: 25,
          },
          gender: {
            type: "string",
            enum: ["Male", "Female", "Other"],
            example: "Male",
          },
          phone: {
            type: "string",
            example: "9876543210",
          },
          email: {
            type: "string",
            example: "rahul@example.com",
          },
          notes: {
            type: "string",
            example: "Fasting required",
          },
        },
      },

      ContactUsRequest: {
        type: "object",
        required: ["name", "email", "phone", "subject", "message"],
        properties: {
          name: {
            type: "string",
            minLength: 1,
            maxLength: 100,
            example: "Rahul Sharma",
          },
          email: {
            type: "string",
            format: "email",
            maxLength: 254,
            example: "rahul@example.com",
          },
          phone: {
            type: "string",
            minLength: 7,
            maxLength: 20,
            pattern: "^[+0-9()\\-\\s]{7,20}$",
            example: "9876543210",
          },
          subject: {
            type: "string",
            minLength: 1,
            maxLength: 150,
            example: "Booking enquiry",
          },
          message: {
            type: "string",
            minLength: 1,
            maxLength: 5000,
            example: "I need help with my booking.",
          },
        },
      },
    },
  },

  paths: {
    // =========================================
    // AUTHENTICATION APIs
    // =========================================

    "/api/auth/register": {
      post: {
        tags: ["Authentication"],
        summary: "Register Admin or Customer",

        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/RegisterRequest",
              },
            },
          },
        },

        responses: {
          201: { description: "User registered successfully" },
          400: { description: "Validation error" },
          409: { description: "User already exists" },
          500: { description: "Internal server error" },
        },
      },
    },

    "/api/auth/login": {
      post: {
        tags: ["Authentication"],
        summary: "Login Admin or Customer",

        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/LoginRequest",
              },
            },
          },
        },

        responses: {
          200: { description: "Login successful" },
          401: { description: "Invalid credentials" },
          500: { description: "Internal server error" },
        },
      },
    },

    "/api/auth/send-otp": {
      post: {
        tags: ["Authentication"],
        summary: "Send an OTP to an email address",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["email"],
                properties: {
                  email: {
                    type: "string",
                    format: "email",
                    example: "user@example.com",
                  },
                },
              },
            },
          },
        },
        responses: {
          200: { description: "OTP sent successfully" },
          400: { description: "A valid email is required" },
          429: { description: "Please wait before requesting another OTP" },
          500: { description: "Email service is not configured" },
          502: { description: "Unable to send OTP email" },
        },
      },
    },

    "/api/auth/verify-otp": {
      post: {
        tags: ["Authentication"],
        summary: "Verify an emailed OTP",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["email", "otp"],
                properties: {
                  email: {
                    type: "string",
                    format: "email",
                    example: "user@example.com",
                  },
                  otp: {
                    type: "string",
                    pattern: "^\\d{6}$",
                    example: "123456",
                  },
                },
              },
            },
          },
        },
        responses: {
          200: { description: "OTP verified successfully" },
          400: { description: "Invalid or expired OTP" },
          429: { description: "OTP request or verification limit exceeded" },
        },
      },
    },

    // =========================================
    // RIDER MANAGEMENT APIs
    // =========================================

    "/api/riders/login": {
      post: {
        tags: ["Rider Management"],
        summary: "Rider Login",
        description: "Public endpoint for riders to login",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/RiderLoginRequest",
              },
            },
          },
        },
        responses: {
          200: { description: "Rider login successful" },
          401: { description: "Invalid credentials" },
          400: { description: "Email and password are required" },
        },
      },
    },

    "/api/riders/create": {
      post: {
        tags: ["Rider Management"],
        summary: "Create Rider (Admin Only)",
        description: "Admin can register a new rider",
        security: [{ BearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/RiderRegistrationRequest",
              },
            },
          },
        },
        responses: {
          201: { description: "Rider registered successfully by admin" },
          400: { description: "Validation error" },
          401: { description: "Unauthorized" },
          403: { description: "Admin access required" },
          409: { description: "Email or license number already registered" },
        },
      },
    },

    "/api/riders": {
      get: {
        tags: ["Rider Management"],
        summary: "Get All Riders (Admin Only)",
        description: "Admin can fetch all riders with optional filters",
        security: [{ BearerAuth: [] }],
        parameters: [
          {
            in: "query",
            name: "status",
            schema: {
              type: "string",
              enum: ["active", "inactive", "suspended"],
            },
            description: "Filter by rider status",
          },
          {
            in: "query",
            name: "isVerified",
            schema: {
              type: "string",
              enum: ["true", "false"],
            },
            description: "Filter by verification status",
          },
        ],
        responses: {
          200: { description: "Riders fetched successfully" },
          401: { description: "Unauthorized" },
          403: { description: "Admin access required" },
        },
      },
    },

    "/api/riders/{id}": {
      get: {
        tags: ["Rider Management"],
        summary: "Get Rider By ID (Admin Only)",
        security: [{ BearerAuth: [] }],
        parameters: [
          {
            in: "path",
            name: "id",
            required: true,
            schema: { type: "string" },
            description: "Rider ID",
          },
        ],
        responses: {
          200: { description: "Rider fetched successfully" },
          401: { description: "Unauthorized" },
          403: { description: "Admin access required" },
          404: { description: "Rider not found" },
        },
      },
      put: {
        tags: ["Rider Management"],
        summary: "Update Rider Profile (Admin Only)",
        description: "Admin can update rider's name, phone, vehicle type, or license number",
        security: [{ BearerAuth: [] }],
        parameters: [
          {
            in: "path",
            name: "id",
            required: true,
            schema: { type: "string" },
            description: "Rider ID",
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  name: { type: "string", example: "John Rider Updated" },
                  phone: { type: "string", example: "9876543211" },
                  vehicleType: {
                    type: "string",
                    enum: ["bike", "auto", "car"],
                    example: "auto",
                  },
                  licenseNumber: { type: "string", example: "DL-9876543" },
                },
              },
            },
          },
        },
        responses: {
          200: { description: "Rider profile updated successfully" },
          400: { description: "Invalid rider ID or update data" },
          401: { description: "Unauthorized" },
          403: { description: "Admin access required" },
          404: { description: "Rider not found" },
          409: { description: "License number already registered" },
        },
      },
      delete: {
        tags: ["Rider Management"],
        summary: "Delete Rider (Admin Only)",
        security: [{ BearerAuth: [] }],
        parameters: [
          {
            in: "path",
            name: "id",
            required: true,
            schema: { type: "string" },
            description: "Rider ID",
          },
        ],
        responses: {
          200: { description: "Rider deleted successfully" },
          401: { description: "Unauthorized" },
          403: { description: "Admin access required" },
          404: { description: "Rider not found" },
        },
      },
    },

    "/api/riders/{id}/status": {
      patch: {
        tags: ["Rider Management"],
        summary: "Update Rider Status (Admin Only)",
        description: "Admin can update rider status to active, inactive, or suspended",
        security: [{ BearerAuth: [] }],
        parameters: [
          {
            in: "path",
            name: "id",
            required: true,
            schema: { type: "string" },
            description: "Rider ID",
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["status"],
                properties: {
                  status: {
                    type: "string",
                    enum: ["active", "inactive", "suspended"],
                    example: "suspended",
                  },
                },
              },
            },
          },
        },
        responses: {
          200: { description: "Rider status updated successfully" },
          400: { description: "Invalid status or rider ID" },
          401: { description: "Unauthorized" },
          403: { description: "Admin access required" },
          404: { description: "Rider not found" },
        },
      },
    },

    "/api/riders/{id}/verify": {
      patch: {
        tags: ["Rider Management"],
        summary: "Verify Rider (Admin Only)",
        description: "Admin can mark a rider as verified",
        security: [{ BearerAuth: [] }],
        parameters: [
          {
            in: "path",
            name: "id",
            required: true,
            schema: { type: "string" },
            description: "Rider ID",
          },
        ],
        responses: {
          200: { description: "Rider verified successfully" },
          401: { description: "Unauthorized" },
          403: { description: "Admin access required" },
          404: { description: "Rider not found" },
        },
      },
    },

    // =========================================
    // CUSTOMER BOOKING APIs
    // =========================================

    "/api/customer/bookings": {
      post: {
        tags: ["Customer Booking"],
        summary: "Create Booking",
        security: [{ BearerAuth: [] }],

        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/BookingRequest",
              },
            },
          },
        },

        responses: {
          201: {
            description: "Booking created successfully",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  example: {
                    success: true,
                    message: "Booking created successfully",
                    data: {
                      _id: "673abc123456789012345678",
                      customer: "672abc123456789012345670",
                      patientId: {
                        _id: "672abc123456789012345679",
                        customer: "672abc123456789012345670",
                        patientName: "Rahul Sharma",
                        age: 25,
                        gender: "Male",
                        phone: "9876543210",
                        email: "rahul@example.com",
                        relationship: "Self",
                      },
                      patientName: "Rahul Sharma",
                      testName: "Blood Test",
                      testId: "6af1a0ea1db09f05854d81ed",
                      amount: 500,
                      age: 25,
                      gender: "Male",
                      phone: "9876543210",
                      email: "rahul@example.com",
                      bookingDate: "2026-11-20T00:00:00.000Z",
                      timeSlotId: {
                        _id: "672abc123456789012345678",
                        date: "2026-11-20",
                        startTime: "09:00",
                        endTime: "10:00",
                        capacity: 10,
                        bookedCount: 1,
                        isActive: true,
                      },
                      timeSlot: "09:00-10:00",
                      addressId: {
                        _id: "672def123456789012345678",
                        addressType: "Home",
                        fullName: "Rahul Sharma",
                        phone: "9876543210",
                        houseNo: "12",
                        street: "MG Road",
                        landmark: "",
                        city: "Mumbai",
                        state: "Maharashtra",
                        pincode: "400001",
                        latitude: null,
                        longitude: null,
                        isDefault: true,
                      },
                      notes: "",
                      status: "pending",
                      createdAt: "2026-11-17T10:00:00.000Z",
                      updatedAt: "2026-11-17T10:00:00.000Z",
                    },
                  },
                },
              },
            },
          },
          400: { description: "Validation error" },
          401: { description: "Unauthorized" },
          404: { description: "Address not found" },
          409: { description: "Time slot unavailable or fully booked" },
          500: { description: "Internal server error" },
        },
      },

      get: {
        tags: ["Customer Booking"],
        summary: "Get Customer Bookings",
        security: [{ BearerAuth: [] }],

        responses: {
          200: { description: "Bookings fetched successfully" },
          401: { description: "Unauthorized" },
          500: { description: "Internal server error" },
        },
      },
    },

    "/api/customer/bookings/{id}": {
      get: {
        tags: ["Customer Booking"],
        summary: "Get Booking By ID",
        security: [{ BearerAuth: [] }],

        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string" },
          },
        ],

        responses: {
          200: { description: "Booking fetched successfully" },
          404: { description: "Booking not found" },
          401: { description: "Unauthorized" },
        },
      },

      put: {
        tags: ["Customer Booking"],
        summary: "Update Booking",
        security: [{ BearerAuth: [] }],

        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string" },
          },
        ],

        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/BookingUpdateRequest",
              },
            },
          },
        },

        responses: {
          200: { description: "Booking updated successfully" },
          404: { description: "Booking not found" },
          401: { description: "Unauthorized" },
        },
      },

      delete: {
        tags: ["Customer Booking"],
        summary: "Delete Booking",
        security: [{ BearerAuth: [] }],

        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string" },
          },
        ],

        responses: {
          200: { description: "Booking deleted successfully" },
          404: { description: "Booking not found" },
          401: { description: "Unauthorized" },
        },
      },
    },

    // =========================================
    // ADMIN BOOKING APIs
    // =========================================

    "/api/admin/bookings": {
      get: {
        tags: ["Admin Booking"],
        summary: "Get All Customer Bookings",
        description: "Admin can view all customer bookings",
        security: [{ BearerAuth: [] }],

        responses: {
          200: { description: "All bookings fetched successfully" },
          401: { description: "Unauthorized - Token required" },
          403: { description: "Admin access required" },
          500: { description: "Internal server error" },
        },
      },
    },

    "/api/admin/bookings/{id}": {
      get: {
        tags: ["Admin Booking"],
        summary: "Get Single Booking Details",
        description: "Admin can view any customer's booking details",
        security: [{ BearerAuth: [] }],

        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "string",
              example: "672a12345678901234567890",
            },
          },
        ],

        responses: {
          200: { description: "Booking fetched successfully" },
          400: { description: "Invalid booking ID" },
          401: { description: "Token required" },
          403: { description: "Admin access required" },
          404: { description: "Booking not found" },
          500: { description: "Internal server error" },
        },
      },

      put: {
        tags: ["Admin Booking"],
        summary: "Update Booking Details",
        description: "Admin can update existing customer booking details",
        security: [{ BearerAuth: [] }],

        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "string",
              example: "672a12345678901234567890",
            },
            description: "Booking ID",
          },
        ],

        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  patientName: {
                    type: "string",
                    example: "Rahul Sharma",
                  },
                  testName: {
                    type: "string",
                    example: "Blood Test",
                  },
                  age: {
                    type: "number",
                    example: 25,
                  },
                  gender: {
                    type: "string",
                    example: "Male",
                  },
                  phone: {
                    type: "string",
                    example: "9876543210",
                  },
                  email: {
                    type: "string",
                    example: "rahul@example.com",
                  },
                  bookingDate: {
                    type: "string",
                    format: "date",
                    example: "2026-11-10",
                  },
                  timeSlot: {
                    type: "string",
                    example: "10:00 AM - 11:00 AM",
                  },
                  notes: {
                    type: "string",
                    example: "Fasting required",
                  },
                },
              },
            },
          },
        },

        responses: {
          200: { description: "Booking updated successfully" },
          400: { description: "Invalid booking ID or update data" },
          401: { description: "Unauthorized" },
          403: { description: "Admin access required" },
          404: { description: "Booking not found" },
          500: { description: "Internal server error" },
        },
      },

      delete: {
        tags: ["Admin Booking"],
        summary: "Delete Booking",
        description: "Admin can delete any customer's booking",
        security: [{ BearerAuth: [] }],

        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "string",
              example: "672a12345678901234567890",
            },
            description: "Booking ID",
          },
        ],

        responses: {
          200: { description: "Booking deleted successfully" },
          400: { description: "Invalid booking ID" },
          401: { description: "Token required" },
          403: { description: "Admin access required" },
          404: { description: "Booking not found" },
          500: { description: "Internal server error" },
        },
      },
    },

    "/api/admin/bookings/{id}/status": {
      put: {
        tags: ["Admin Booking"],
        summary: "Update Booking Status",
        security: [{ BearerAuth: [] }],

        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string" },
          },
        ],

        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["status"],
                properties: {
                  status: {
                    type: "string",
                    enum: ["pending", "confirmed", "completed", "cancelled"],
                    example: "confirmed",
                  },
                },
              },
            },
          },
        },

        responses: {
          200: { description: "Booking status updated successfully" },
          400: { description: "Invalid ID or status" },
          401: { description: "Unauthorized" },
          403: { description: "Admin access required" },
          404: { description: "Booking not found" },
          500: { description: "Internal server error" },
        },
      },
    },

    // =========================================
    // ADMIN TEST MANAGEMENT APIs
    // =========================================

    "/api/admin/tests": {
      // CREATE TEST
      post: {
        tags: ["Admin Test Management"],
        summary: "Create Test",
        description: "Admin can create a new medical test",
        security: [{ BearerAuth: [] }],

        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["testName", "price", "duration"],
                properties: {
                  testName: {
                    type: "string",
                    example: "Complete Blood Count (CBC)",
                  },
                  description: {
                    type: "string",
                    example: "Blood test to check overall health",
                  },
                  imageUrl: {
                    type: "string",
                    example: "https://example.com/images/cbc-test.png",
                    description: "Medical test image URL",
                  },
                  price: {
                    type: "number",
                    example: 500,
                  },
                  preparationInstructions: {
                    type: "string",
                    example: "No fasting required",
                  },
                  duration: {
                    type: "string",
                    example: "24 hours",
                  },
                  isActive: {
                    type: "boolean",
                    example: true,
                  },
                },
              },
            },
          },
        },

        responses: {
          201: { description: "Test created successfully" },
          400: { description: "Validation error" },
          401: { description: "Unauthorized" },
          403: { description: "Admin access required" },
        },
      },

      // GET ALL TESTS
      get: {
        tags: ["Admin Test Management"],
        summary: "Get All Tests",
        description:
          "Admin can view all medical tests including active and inactive tests",
        security: [{ BearerAuth: [] }],

        responses: {
          200: {
            description: "All tests fetched successfully",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: {
                      type: "boolean",
                      example: true,
                    },
                    total: {
                      type: "number",
                      example: 2,
                    },
                    data: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          _id: {
                            type: "string",
                            example: "672a12345678901234567890",
                          },
                          testName: {
                            type: "string",
                            example: "Complete Blood Count (CBC)",
                          },
                          description: {
                            type: "string",
                            example: "Blood test to check overall health",
                          },
                          imageUrl: {
                            type: "string",
                            example: "https://example.com/images/cbc-test.png",
                          },
                          price: {
                            type: "number",
                            example: 500,
                          },
                          preparationInstructions: {
                            type: "string",
                            example: "No fasting required",
                          },
                          duration: {
                            type: "string",
                            example: "24 hours",
                          },
                          isActive: {
                            type: "boolean",
                            example: true,
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
          401: { description: "Token required" },
          403: { description: "Admin access required" },
          500: { description: "Internal server error" },
        },
      },
    },

    "/api/admin/tests/{id}": {
      // GET SINGLE TEST
      get: {
        tags: ["Admin Test Management"],
        summary: "Get Single Test",
        description: "Admin can view test details by ID",
        security: [{ BearerAuth: [] }],

        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "string",
              example: "672a12345678901234567890",
            },
            description: "Test ID",
          },
        ],

        responses: {
          200: { description: "Test fetched successfully" },
          400: { description: "Invalid test ID" },
          401: { description: "Token required" },
          403: { description: "Admin access required" },
          404: { description: "Test not found" },
          500: { description: "Internal server error" },
        },
      },

      // UPDATE TEST
      put: {
        tags: ["Admin Test Management"],
        summary: "Update Test",
        description: "Admin can update existing test details",
        security: [{ BearerAuth: [] }],

        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "string",
              example: "672a12345678901234567890",
            },
            description: "Test ID",
          },
        ],

        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  testName: {
                    type: "string",
                    example: "Complete Blood Count",
                  },
                  description: {
                    type: "string",
                    example: "Updated blood test description",
                  },
                  imageUrl: {
                    type: "string",
                    example: "https://example.com/images/updated-cbc.png",
                    description: "Updated medical test image URL",
                  },
                  price: {
                    type: "number",
                    example: 600,
                  },
                  preparationInstructions: {
                    type: "string",
                    example: "Fasting required for 8 hours",
                  },
                  duration: {
                    type: "string",
                    example: "12 hours",
                  },
                  isActive: {
                    type: "boolean",
                    example: true,
                  },
                },
              },
            },
          },
        },

        responses: {
          200: { description: "Test updated successfully" },
          400: { description: "Invalid test ID or update data" },
          401: { description: "Token required" },
          403: { description: "Admin access required" },
          404: { description: "Test not found" },
          500: { description: "Internal server error" },
        },
      },

      // DELETE TEST
      delete: {
        tags: ["Admin Test Management"],
        summary: "Delete Test",
        description: "Admin can delete a medical test",
        security: [{ BearerAuth: [] }],

        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "string",
              example: "672a12345678901234567890",
            },
            description: "Test ID",
          },
        ],

        responses: {
          200: { description: "Test deleted successfully" },
          400: { description: "Invalid test ID" },
          401: { description: "Token required" },
          403: { description: "Admin access required" },
          404: { description: "Test not found" },
          500: { description: "Internal server error" },
        },
      },
    },

    // =========================================
    // CUSTOMER TEST MANAGEMENT APIs
    // =========================================

    "/api/customer/tests": {
      get: {
        tags: ["Customer Test"],
        summary: "Get All Active Tests",
        operationId: "getCustomerTests",
        description: "Get all active tests for logged-in customer",

        // security: [{ BearerAuth: [] }],

        responses: {
          200: {
            description: "Active tests fetched successfully",
          },
          401: {
            description: "Unauthorized - Token required",
          },
          403: {
            description: "Forbidden - Customer access required",
          },
          500: {
            description: "Internal server error",
          },
        },
      },
    },

    "/api/customer/tests/{id}": {
      get: {
        tags: ["Customer Test"],
        summary: "Get Test Details",
        operationId: "getCustomerTestById",
        description: "Get single active test details by ID",

        security: [{ BearerAuth: [] }],

        parameters: [
          {
            in: "path",
            name: "id",
            required: true,
            schema: {
              type: "string",
            },
            description: "Test MongoDB ID",
          },
        ],

        responses: {
          200: {
            description: "Test details fetched successfully",
          },
          400: {
            description: "Invalid test ID",
          },
          401: {
            description: "Unauthorized - Token required",
          },
          403: {
            description: "Forbidden - Customer access required",
          },
          404: {
            description: "Test not found or inactive",
          },
          500: {
            description: "Internal server error",
          },
        },
      },
    },

    // =========================================

    // COMMON FILE UPLOAD API
    // =========================================

    "/api/common/upload": {
      post: {
        tags: ["Common APIs"],
        summary: "Upload Image or PDF",
        description:
          "Common API to upload images and PDF files for Admin and Customer",

        requestBody: {
          required: true,
          content: {
            "multipart/form-data": {
              schema: {
                type: "object",
                required: ["file"],
                properties: {
                  file: {
                    type: "string",
                    format: "binary",
                    description:
                      "Upload JPG, JPEG, PNG, WEBP or PDF (Maximum 5 MB)",
                  },
                },
              },
            },
          },
        },

        responses: {
          201: {
            description: "File uploaded successfully",
          },

          400: {
            description: "Invalid file or file size exceeded",
          },
          401: {
            description: "Token required",
          },
          500: {
            description: "Internal server error",
          },
        },
      },
    },

    // =========================================
    // PAYMENT APIs
    // =========================================

    "/api/customer/payments/create-order": {
      post: {
        tags: ["Customer Payment"],
        summary: "Create Razorpay Order",
        operationId: "createPaymentOrder",
        description: "Create a Razorpay order for a customer booking. The returned order amount is in paise, as required by Razorpay.",
        security: [{ BearerAuth: [] }],

        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["bookingId"],
                properties: {
                  bookingId: {
                    type: "string",
                    example: "672abc123456789012345678",
                  },
                },
              },
            },
          },
        },

        responses: {
          201: {
            description: "Razorpay order created successfully",
          },
          400: {
            description: "Invalid booking ID or booking amount",
          },
          401: {
            description: "Unauthorized - Token required",
          },
          403: {
            description: "Customer access required",
          },
          404: {
            description: "Booking not found",
          },
          409: {
            description: "Booking already paid",
          },
          500: {
            description: "Internal server error",
          },
        },
      },
    },

    "/api/customer/payments/verify": {
      post: {
        tags: ["Customer Payment"],
        summary: "Verify Payment",
        operationId: "verifyPayment",
        description: "Verify Razorpay payment signature and captured payment. Payment response amounts are in rupees.",
        security: [{ BearerAuth: [] }],

        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: [
                  "razorpay_order_id",
                  "razorpay_payment_id",
                  "razorpay_signature",
                ],
                properties: {
                  razorpay_order_id: {
                    type: "string",
                    example: "order_example123",
                  },
                  razorpay_payment_id: {
                    type: "string",
                    example: "pay_example123",
                  },
                  razorpay_signature: {
                    type: "string",
                    example: "signature_example123",
                  },
                },
              },
            },
          },
        },

        responses: {
          200: {
            description: "Payment verified successfully",
          },
          400: {
            description: "Invalid signature or payment not captured",
          },
          401: {
            description: "Unauthorized - Token required",
          },
          403: {
            description: "Customer access required",
          },
          404: {
            description: "Payment order not found",
          },
          500: {
            description: "Internal server error",
          },
        },
      },
    },

    "/api/customer/payments/{id}": {
      get: {
        tags: ["Customer Payment"],
        summary: "Get Payment Details",
        operationId: "getPaymentDetails",
        description: "Get payment details by payment ID. The payment amount is in rupees.",
        security: [{ BearerAuth: [] }],

        parameters: [
          {
            in: "path",
            name: "id",
            required: true,
            schema: {
              type: "string",
            },
            description: "MongoDB Payment ID",
            example: "672abc123456789012345678",
          },
        ],

        responses: {
          200: {
            description: "Payment details fetched successfully",
          },
          400: {
            description: "Invalid payment ID",
          },
          401: {
            description: "Unauthorized - Token required",
          },
          403: {
            description: "Customer access required",
          },
          404: {
            description: "Payment not found",
          },
          500: {
            description: "Internal server error",
          },
        },
      },
    },

    // =========================================
    // TIME SLOT APIs
    // =========================================

    "/api/admin/time-slots": {
      post: {
        tags: ["Admin Time Slot"],
        summary: "Create Time Slot",
        operationId: "createTimeSlot",
        security: [{ BearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["date", "startTime", "endTime", "capacity"],
                properties: {
                  date: { type: "string", example: "2026-11-15" },
                  startTime: { type: "string", example: "10:00" },
                  endTime: { type: "string", example: "10:30" },
                  capacity: { type: "integer", example: 5 },
                  isActive: { type: "boolean", example: true },
                },
              },
            },
          },
        },
        responses: {
          201: { description: "Time slot created successfully" },
          400: { description: "Invalid input" },
          401: { description: "Unauthorized" },
          403: { description: "Admin access required" },
          409: { description: "Time slot already exists" },
        },
      },
      get: {
        tags: ["Admin Time Slot"],
        summary: "Get All Time Slots",
        operationId: "getAllTimeSlots",
        security: [{ BearerAuth: [] }],
        parameters: [
          {
            in: "query",
            name: "date",
            required: false,
            schema: { type: "string", example: "2026-11-15" },
          },
        ],
        responses: {
          200: { description: "Time slots fetched successfully" },
          401: { description: "Unauthorized" },
          403: { description: "Admin access required" },
        },
      },
    },

    "/api/admin/time-slots/{id}": {
      get: {
        tags: ["Admin Time Slot"],
        summary: "Get Time Slot By ID",
        operationId: "getTimeSlotById",
        security: [{ BearerAuth: [] }],
        parameters: [
          {
            in: "path",
            name: "id",
            required: true,
            schema: { type: "string" },
          },
        ],
        responses: {
          200: { description: "Time slot details fetched successfully" },
          400: { description: "Invalid time slot ID" },
          404: { description: "Time slot not found" },
        },
      },
      put: {
        tags: ["Admin Time Slot"],
        summary: "Update Time Slot",
        operationId: "updateTimeSlot",
        security: [{ BearerAuth: [] }],
        parameters: [
          {
            in: "path",
            name: "id",
            required: true,
            schema: { type: "string" },
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  date: { type: "string", example: "2026-11-15" },
                  startTime: { type: "string", example: "10:30" },
                  endTime: { type: "string", example: "11:00" },
                  capacity: { type: "integer", example: 6 },
                  isActive: { type: "boolean", example: true },
                },
              },
            },
          },
        },
        responses: {
          200: { description: "Time slot updated successfully" },
          400: { description: "Invalid input or capacity" },
          404: { description: "Time slot not found" },
        },
      },
      delete: {
        tags: ["Admin Time Slot"],
        summary: "Delete Time Slot",
        operationId: "deleteTimeSlot",
        security: [{ BearerAuth: [] }],
        parameters: [
          {
            in: "path",
            name: "id",
            required: true,
            schema: { type: "string" },
          },
        ],
        responses: {
          200: { description: "Time slot deleted successfully" },
          400: { description: "Slot already has bookings" },
          404: { description: "Time slot not found" },
        },
      },
    },

    // ================= CUSTOMER TIME SLOT APIs =================

    "/api/customer/time-slots": {
      get: {
        tags: ["Customer Time Slot"],
        summary: "Get Available Time Slots",
        operationId: "getAvailableTimeSlots",
        description:
          "Get all active time slots with available seats for a selected date.",
        security: [{ BearerAuth: [] }],

        parameters: [
          {
            in: "query",
            name: "date",
            required: true,
            description: "Booking date in YYYY-MM-DD format",
            schema: {
              type: "string",
              example: "2026-11-15",
            },
          },
        ],

        responses: {
          200: {
            description: "Available time slots fetched successfully",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: {
                      type: "boolean",
                      example: true,
                    },
                    total: {
                      type: "integer",
                      example: 2,
                    },
                    data: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          _id: {
                            type: "string",
                            example: "672abc123456789012345678",
                          },
                          date: {
                            type: "string",
                            example: "2026-11-15",
                          },
                          startTime: {
                            type: "string",
                            example: "10:00",
                          },
                          endTime: {
                            type: "string",
                            example: "10:30",
                          },
                          capacity: {
                            type: "integer",
                            example: 5,
                          },
                          bookedCount: {
                            type: "integer",
                            example: 2,
                          },
                          availableSeats: {
                            type: "integer",
                            example: 3,
                          },
                          isActive: {
                            type: "boolean",
                            example: true,
                          },
                          isAvailable: {
                            type: "boolean",
                            example: true,
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
          },

          400: {
            description: "Invalid or missing date",
          },
          401: {
            description: "Unauthorized",
          },
          403: {
            description: "Forbidden - Customer access only",
          },
        },
      },
    },

    "/api/customer/time-slots/{id}": {
      get: {
        tags: ["Customer Time Slot"],
        summary: "Get Available Time Slot By ID",
        operationId: "getAvailableTimeSlotById",
        description: "Get details of a particular available time slot.",
        security: [{ BearerAuth: [] }],

        parameters: [
          {
            in: "path",
            name: "id",
            required: true,
            description: "MongoDB Time Slot ID",
            schema: {
              type: "string",
              example: "672abc123456789012345678",
            },
          },
        ],

        responses: {
          200: {
            description: "Time slot fetched successfully",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: {
                      type: "boolean",
                      example: true,
                    },
                    data: {
                      type: "object",
                      properties: {
                        _id: {
                          type: "string",
                        },
                        date: {
                          type: "string",
                          example: "2026-11-15",
                        },
                        startTime: {
                          type: "string",
                          example: "10:00",
                        },
                        endTime: {
                          type: "string",
                          example: "10:30",
                        },
                        capacity: {
                          type: "integer",
                          example: 5,
                        },
                        bookedCount: {
                          type: "integer",
                          example: 2,
                        },
                        availableSeats: {
                          type: "integer",
                          example: 3,
                        },
                        isActive: {
                          type: "boolean",
                          example: true,
                        },
                        isAvailable: {
                          type: "boolean",
                          example: true,
                        },
                      },
                    },
                  },
                },
              },
            },
          },

          400: {
            description: "Invalid time slot ID",
          },
          401: {
            description: "Unauthorized",
          },
          403: {
            description: "Forbidden - Customer access only",
          },
          404: {
            description: "Time slot not found or unavailable",
          },
        },
      },
    },

    // =========================================
    //address APIs
    // =========================================

    "/api/customer/addresses": {
      post: {
        tags: ["Customer Address"],
        summary: "Add Customer Address",
        description: "Customer can save a new address",
        security: [{ BearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: [
                  "fullName",
                  "phone",
                  "houseNo",
                  "street",
                  "city",
                  "state",
                  "pincode",
                ],
                properties: {
                  addressType: {
                    type: "string",
                    enum: ["Home", "Office", "Other"],
                    example: "Home",
                  },
                  fullName: {
                    type: "string",
                    example: "Ankit Kumar",
                  },
                  phone: {
                    type: "string",
                    example: "9876543210",
                  },
                  houseNo: {
                    type: "string",
                    example: "H-22",
                  },
                  street: {
                    type: "string",
                    example: "Sector 15",
                  },
                  landmark: {
                    type: "string",
                    example: "Near Metro Station",
                  },
                  city: {
                    type: "string",
                    example: "Faridabad",
                  },
                  state: {
                    type: "string",
                    example: "Haryana",
                  },
                  pincode: {
                    type: "string",
                    example: "121001",
                  },
                  latitude: {
                    type: "number",
                    example: 28.4089,
                  },
                  longitude: {
                    type: "number",
                    example: 77.3178,
                  },
                  isDefault: {
                    type: "boolean",
                    example: true,
                  },
                },
              },
            },
          },
        },
        responses: {
          201: { description: "Address added successfully" },
          400: { description: "Validation error" },
          401: { description: "Unauthorized" },
          403: { description: "Customer access required" },
        },
      },

      get: {
        tags: ["Customer Address"],
        summary: "Get All Saved Addresses",
        security: [{ BearerAuth: [] }],
        responses: {
          200: { description: "Addresses fetched successfully" },
          401: { description: "Unauthorized" },
        },
      },
    },

    "/api/customer/addresses/{id}": {
      get: {
        tags: ["Customer Address"],
        summary: "Get Address By ID",
        security: [{ BearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "string",
              example: "672a12345678901234567890",
            },
          },
        ],
        responses: {
          200: { description: "Address fetched successfully" },
          400: { description: "Invalid address ID" },
          404: { description: "Address not found" },
        },
      },

      put: {
        tags: ["Customer Address"],
        summary: "Update Address",
        security: [{ BearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string" },
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  addressType: {
                    type: "string",
                    enum: ["Home", "Office", "Other"],
                  },
                  fullName: { type: "string" },
                  phone: { type: "string" },
                  houseNo: { type: "string" },
                  street: { type: "string" },
                  landmark: { type: "string" },
                  city: { type: "string" },
                  state: { type: "string" },
                  pincode: { type: "string" },
                  latitude: { type: "number" },
                  longitude: { type: "number" },
                },
              },
            },
          },
        },
        responses: {
          200: { description: "Address updated successfully" },
          400: { description: "Invalid address ID or data" },
          404: { description: "Address not found" },
        },
      },

      delete: {
        tags: ["Customer Address"],
        summary: "Delete Address",
        security: [{ BearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string" },
          },
        ],
        responses: {
          200: { description: "Address deleted successfully" },
          400: { description: "Invalid address ID" },
          404: { description: "Address not found" },
        },
      },
    },

    "/api/customer/addresses/{id}/default": {
      put: {
        tags: ["Customer Address"],
        summary: "Set Default Address",
        description: "Set a saved address as the customer's default address",
        security: [{ BearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string" },
          },
        ],
        responses: {
          200: { description: "Default address updated successfully" },
          400: { description: "Invalid address ID" },
          404: { description: "Address not found" },
        },
      },
    },

    // =========================================
    // REPORT APIs
    // =========================================

    "/api/admin/reports/upload": {
    post: {
    tags: ["Admin Reports"],
    summary: "Add report URL to booking",
    description: "Admin adds a report URL against a booking ID.",
    security: [{ BearerAuth: [] }],
    requestBody: {
      required: true,
      content: {
        "application/json": {
          schema: {
            type: "object",
            required: ["bookingId", "fileUrl"],
            properties: {
              bookingId: {
                type: "string",
                example: "673a12345678901234567891",
              },
              fileUrl: {
                type: "string",
                format: "uri",
                example: "https://example.com/reports/blood-test-report.pdf",
              },
            },
          },
        },
      },
    },
    responses: {
      201: {
        description: "Report URL added successfully",
      },
      400: {
        description: "Invalid booking ID or file URL",
      },
      401: {
        description: "Unauthorized",
      },
      403: {
        description: "Admin access required",
      },
      404: {
        description: "Booking not found",
      },
    },
  },
    },

    "/api/admin/fetchAllReports": {
    get: {
    tags: ["Admin Reports"],
    summary: "Fetch all reports",
    description: "Admin can fetch all uploaded reports",
    security: [{ BearerAuth: [] }],
    responses: {
      200: {
        description: "All reports fetched successfully",
      },
      401: {
        description: "Unauthorized",
      },
      403: {
        description: "Admin access required",
      },
    },
  },
    },

    "/api/admin/fetchAllPayment": {
      get: {
        tags: ["Admin Payments"],
        summary: "Fetch all payments",
        description: "Admin can fetch all payments with their booking and customer details. Payment amounts are in rupees.",
        security: [{ BearerAuth: [] }],
        responses: {
          200: {
            description: "All payments fetched successfully",
          },
          401: {
            description: "Unauthorized",
          },
          403: {
            description: "Admin access required",
          },
          500: {
            description: "Internal server error",
          },
        },
      },
    },

    "/api/customer/reports": {
        get: {
          tags: ["Customer Reports"],
          summary: "Fetch reports for the authenticated customer",
          description: "Returns reports linked only to the authenticated customer's bookings.",
          security: [{ BearerAuth: [] }],
          responses: {
            200: {
              description: "Customer reports fetched successfully",
            },
            401: {
              description: "Unauthorized",
            },
            403: {
              description: "Customer access required",
            },
          },
        },
      },
    
    "/api/admin/deleteReports/{reportId}": {
    delete: {
    tags: ["Admin Reports"],
    summary: "Delete report",
    security: [
      {
        bearerAuth: [],
      },
    ],
    parameters: [
      {
        in: "path",
        name: "reportId",
        required: true,
        schema: {
          type: "string",
        },
      },
    ],
    responses: {
      200: {
        description: "Report deleted successfully",
      },
      400: {
        description: "Invalid report ID",
      },
      401: {
        description: "Unauthorized",
      },
      403: {
        description: "Admin access required",
      },
      404: {
        description: "Report not found",
      },
    },
  },
    },

    //========================================= 
    //admin customer APIs
    //=========================================

    "/api/admin/fetchAllCustomers": {
    get: {
    tags: ["Admin Customer"],
    summary: "Fetch All Customers",
    description: "Admin can fetch all registered customers with pagination and search.",
    security: [
      {
        BearerAuth: [],
      },
    ],
    parameters: [
      {
        in: "query",
        name: "page",
        schema: {
          type: "integer",
          default: 1,
          minimum: 1,
        },
        description: "Page number",
      },
      {
        in: "query",
        name: "limit",
        schema: {
          type: "integer",
          default: 10,
          minimum: 1,
          maximum: 100,
        },
        description: "Number of customers per page",
      },
      {
        in: "query",
        name: "search",
        schema: {
          type: "string",
        },
        description: "Search customer by name, email or phone",
      },
    ],
    responses: {
      200: {
        description: "Customers fetched successfully",
        content: {
          "application/json": {
            schema: {
              type: "object",
              properties: {
                success: {
                  type: "boolean",
                  example: true,
                },
                message: {
                  type: "string",
                  example: "Customers fetched successfully",
                },
                data: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      _id: {
                        type: "string",
                        example: "673abc123456789012345678",
                      },
                      name: {
                        type: "string",
                        example: "Ankit",
                      },
                      email: {
                        type: "string",
                        example: "ankit@example.com",
                      },
                      phone: {
                        type: "string",
                        example: "9876543210",
                      },
                      role: {
                        type: "string",
                        example: "customer",
                      },
                    },
                  },
                },
                pagination: {
                  type: "object",
                  properties: {
                    totalCustomers: {
                      type: "integer",
                      example: 25,
                    },
                    currentPage: {
                      type: "integer",
                      example: 1,
                    },
                    totalPages: {
                      type: "integer",
                      example: 3,
                    },
                    limit: {
                      type: "integer",
                      example: 10,
                    },
                  },
                },
              },
            },
          },
        },
      },
      500: {
        description: "Internal server error",
      },
    },
  },
    },

    "/api/admin/fetchCustomerById/{customerId}": {
    get: {
    tags: ["Admin Customer"],
    summary: "Fetch Customer By ID",
    description: "Fetch customer details using customer ID",
    security: [
      {
        BearerAuth: [],
      },
    ],
    parameters: [
      {
        in: "path",
        name: "customerId",
        required: true,
        schema: {
          type: "string",
        },
        description: "Customer MongoDB ID",
      },
    ],
    responses: {
      200: {
        description: "Customer fetched successfully",
      },
      400: {
        description: "Invalid customer ID",
      },
      404: {
        description: "Customer not found",
      },
      500: {
        description: "Internal server error",
      },
    },
  },
    },

    "/api/admin/updateCustomer/{customerId}": {
    put: {
    tags: ["Admin Customer"],
    summary: "Update Customer",
    description: "Admin can update customer profile details",
    security: [
      {
        BearerAuth: [],
      },
    ],
    parameters: [
      {
        in: "path",
        name: "customerId",
        required: true,
        schema: {
          type: "string",
        },
        description: "Customer MongoDB ID",
      },
    ],
    requestBody: {
      required: true,
      content: {
        "application/json": {
          schema: {
            type: "object",
            properties: {
              name: {
                type: "string",
                example: "Ankit Sharma",
              },
              email: {
                type: "string",
                example: "ankit@gmail.com",
              },
              phone: {
                type: "string",
                example: "9876543210",
              },
            },
          },
        },
      },
    },
    responses: {
      200: {
        description: "Customer updated successfully",
      },
      400: {
        description: "Invalid customer ID",
      },
      404: {
        description: "Customer not found",
      },
      409: {
        description: "Email or phone already exists",
      },
      500: {
        description: "Internal server error",
      },
    },
  },
    },

    "/api/admin/updateCustomerStatus/{customerId}": {
    patch: {
    tags: ["Admin Customer"],
    summary: "Update Customer Status",
    description: "Admin can activate or deactivate a customer account",
    security: [
      {
        BearerAuth: [],
      },
    ],
    parameters: [
      {
        in: "path",
        name: "customerId",
        required: true,
        schema: {
          type: "string",
        },
        description: "Customer MongoDB ID",
      },
    ],
    requestBody: {
      required: true,
      content: {
        "application/json": {
          schema: {
            type: "object",
            required: ["isActive"],
            properties: {
              isActive: {
                type: "boolean",
                example: false,
              },
            },
          },
        },
      },
    },
    responses: {
      200: {
        description: "Customer status updated successfully",
      },
      400: {
        description: "Invalid customer ID or status",
      },
      404: {
        description: "Customer not found",
      },
      500: {
        description: "Internal server error",
      },
    },
  },
  },

  // =========================================
  // patient APIs
  // =========================================

    // =========================================
    // CUSTOMER PATIENT APIs
    // =========================================

    "/api/customer/patients": {
      post: {
        tags: ["Customer Patient"],
        summary: "Add Patient",
        description: "Customer can add a patient profile",
        security: [{ BearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: [
                  "patientName",
                  "age",
                  "gender",
                  "phone"
                ],
                properties: {
                  patientName: {
                    type: "string",
                    example: "Rahul Kumar"
                  },
                  age: {
                    type: "integer",
                    example: 25
                  },
                  gender: {
                    type: "string",
                    enum: ["Male", "Female", "Other"],
                    example: "Male"
                  },
                  phone: {
                    type: "string",
                    example: "9876543210"
                  },
                  email: {
                    type: "string",
                    example: "rahul@gmail.com"
                  },
                  relationship: {
                    type: "string",
                    enum: [
                      "Self",
                      "Father",
                      "Mother",
                      "Spouse",
                      "Child",
                      "Other"
                    ],
                    example: "Self"
                  }
                }
              }
            }
          }
        },
        responses: {
          201: {
            description: "Patient added successfully"
          },
          400: {
            description: "Validation error"
          },
          401: {
            description: "Unauthorized"
          },
          403: {
            description: "Customer access required"
          }
        }
      },

      get: {
        tags: ["Customer Patient"],
        summary: "Get All Patients",
        description: "Get all patients belonging to logged-in customer",
        security: [{ BearerAuth: [] }],
        responses: {
          200: {
            description: "Patients fetched successfully"
          },
          401: {
            description: "Unauthorized"
          }
        }
      }
    },

    "/api/customer/patients/{id}": {
      get: {
        tags: ["Customer Patient"],
        summary: "Get Patient By ID",
        security: [{ BearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "string",
              example: "672a12345678901234567890"
            }
          }
        ],
        responses: {
          200: {
            description: "Patient fetched successfully"
          },
          400: {
            description: "Invalid patient ID"
          },
          401: {
            description: "Unauthorized"
          },
          404: {
            description: "Patient not found"
          }
        }
      },

      put: {
        tags: ["Customer Patient"],
        summary: "Update Patient",
        security: [{ BearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "string",
              example: "672a12345678901234567890"
            }
          }
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  patientName: {
                    type: "string",
                    example: "Rahul Kumar"
                  },
                  age: {
                    type: "integer",
                    example: 26
                  },
                  gender: {
                    type: "string",
                    enum: ["Male", "Female", "Other"]
                  },
                  phone: {
                    type: "string",
                    example: "9876543210"
                  },
                  email: {
                    type: "string",
                    example: "rahul@gmail.com"
                  },
                  relationship: {
                    type: "string",
                    enum: [
                      "Self",
                      "Father",
                      "Mother",
                      "Spouse",
                      "Child",
                      "Other"
                    ]
                  }
                }
              }
            }
          }
        },
        responses: {
          200: {
            description: "Patient updated successfully"
          },
          400: {
            description: "Invalid patient ID or data"
          },
          401: {
            description: "Unauthorized"
          },
          404: {
            description: "Patient not found"
          }
        }
      },

      delete: {
        tags: ["Customer Patient"],
        summary: "Delete Patient",
        security: [{ BearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "string",
              example: "672a12345678901234567890"
            }
          }
        ],
        responses: {
          200: {
            description: "Patient deleted successfully"
          },
          400: {
            description: "Invalid patient ID"
          },
          401: {
            description: "Unauthorized"
          },
          404: {
            description: "Patient not found"
          }
        }
      }
    },

    //=========================================
    // Contact Us APIs
    //=========================================
    
"/api/contact-us": {
  post: {
    tags: ["Contact Us"],
    summary: "Submit Contact Us Enquiry",
    description:
      "Submit an enquiry. The enquiry is saved in MongoDB and an email is sent to the configured contact email.",
    requestBody: {
      required: true,
      content: {
        "application/json": {
          schema: {
            $ref: "#/components/schemas/ContactUsRequest"
          },
          example: {
            name: "Rahul Sharma",
            email: "rahul@example.com",
            phone: "9876543210",
            subject: "Booking enquiry",
            message: "I need help with my booking."
          }
        }
      }
    },
    responses: {
      201: {
        description: "Enquiry submitted and email sent successfully",
        content: {
          "application/json": {
            example: {
              success: true,
              message: "Your enquiry has been submitted successfully",
              data: {
                enquiryId: "673abc123456789012345678",
                emailSent: true
              }
            }
          }
        }
      },
      202: {
        description: "Enquiry saved but email delivery failed",
        content: {
          "application/json": {
            example: {
              success: true,
              message:
                "Enquiry saved, but email delivery failed. Please try again later.",
              data: {
                enquiryId: "673abc123456789012345678",
                emailSent: false
              }
            }
          }
        }
      },
      400: {
        description: "Invalid request or missing required fields"
      },
      500: {
        description: "Internal server error"
      }
    }
  }
},


  },
  
};


module.exports = swaggerSpec;
