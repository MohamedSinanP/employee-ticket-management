const Employee = require("../models/Employee");
const jwt = require("jsonwebtoken");

// =========================
// Signup
// =========================
const signup = async (req, res) => {

  try {

    const {
      name,
      email,
      department
    } = req.body;

    if (!name || !email || !department) {

      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });

    }

    const existingUser = await Employee.findOne({ email });

    if (existingUser) {

      return res.status(409).json({
        success: false,
        message: "Email already exists"
      });

    }

    const employee = await Employee.create({
      name,
      email,
      role: "User",
      department
    });

    const accessToken = jwt.sign(
      {
        userId: employee._id,
        email: employee.email,
        role: employee.role
      },
      process.env.ACCESS_TOKEN_SECRET,
      {
        expiresIn: "15m"
      }
    );

    const refreshToken = jwt.sign(
      {
        userId: employee._id,
      },
      process.env.REFRESH_TOKEN_SECRET,
      {
        expiresIn: "7d",
      }
    );

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(201).json({
      success: true,
      message: "Signup successful",
      accessToken,
      user: {
        id: employee._id,
        name: employee.name,
        email: employee.email,
        role: employee.role,
        department: employee.department
      }
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }

};

// =========================
// Login
// =========================
const login = async (req, res) => {

  try {

    const { email } = req.body;

    if (!email) {

      return res.status(400).json({
        success: false,
        message: "Email is required"
      });

    }

    const employee = await Employee.findOne({ email });

    if (!employee) {

      return res.status(401).json({
        success: false,
        message: "Invalid credentials"
      });

    }

    const accessToken = jwt.sign(
      {
        userId: employee._id,
        email: employee.email,
        role: employee.role
      },
      process.env.ACCESS_TOKEN_SECRET,
      {
        expiresIn: "15m"
      }
    );

    const refreshToken = jwt.sign(
      {
        userId: employee._id
      },
      process.env.REFRESH_TOKEN_SECRET,
      {
        expiresIn: "7d"
      }
    );

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      success: true,
      accessToken,
      user: {
        id: employee._id,
        name: employee.name,
        email: employee.email,
        role: employee.role,
        department: employee.department
      }
    });

  } catch (error) {
    console.log("error", error);
    return res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }

};

// =========================
// Refresh Access Token
// =========================
const refreshAccessToken = async (req, res) => {

  try {

    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {

      return res.status(401).json({
        success: false,
        message: "Refresh token is required"
      });

    }

    jwt.verify(
      refreshToken,
      process.env.REFRESH_TOKEN_SECRET,
      async (err, decoded) => {

        if (err) {

          return res.status(403).json({
            success: false,
            message: "Invalid or expired refresh token"
          });

        }

        const employee = await Employee.findById(decoded.userId);

        if (!employee) {

          return res.status(404).json({
            success: false,
            message: "User not found"
          });

        }

        const accessToken = jwt.sign(
          {
            userId: employee._id,
            email: employee.email,
            role: employee.role
          },
          process.env.ACCESS_TOKEN_SECRET,
          {
            expiresIn: "15m"
          }
        );

        return res.status(200).json({
          success: true,
          accessToken
        });

      }
    );

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }

};

// =========================
// Get All Users
// =========================
const getAllUsers = async (req, res) => {
  try {
    const users = await Employee.find(
      {},
      { _id: 1, name: 1 }
    );

    return res.status(200).json({
      success: true,
      users: users.map((user) => ({
        id: user._id,
        name: user.name,
      })),
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = {
  signup,
  login,
  refreshAccessToken,
  getAllUsers
};
