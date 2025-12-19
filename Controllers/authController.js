const jwt = require("jsonwebtoken");
const User = require("../Models/UserModel");

/* Sign JWT */
const signToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRETKEY,
    {
      expiresIn: process.env.JWT_EXPIRES,
    }
  );
};

exports.signup = async (req, res) => {
  try {
    const { name, email, password, passwordConfirm, role } = req.body;

    if (!name || !email || !password || !passwordConfirm) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required fields"
      });
    }

    if (password !== passwordConfirm) {
      return res.status(400).json({
        success: false,
        message: "Passwords do not match"
      });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already registered"
      });
    }

    const newUser = await User.create({
      name,
      email,
      password,
      passwordConfirm,
      role: role || "user"
    });

    const token = signToken(newUser._id);

    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 24 * 60 * 60 * 1000
    });

    res.status(201).json({
      success: true,
      message: `Welcome ${newUser.name}! Account created successfully.`,
      token,
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role
      }
    });
  } catch (err) {
    console.error('Signup error:', err);
    res.status(400).json({
      success: false,
      message: err.message || "Account creation failed"
    });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please enter both email and password"
      });
    }

    const user = await User.findOne({ email }).select("+password");

    if (!user || !(await user.correctPassword(password, user.password))) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    const token = signToken(user._id);

    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 24 * 60 * 60 * 1000
    });

    res.json({
      success: true,
      message: `Welcome back, ${user.name}!`,
      token,
      redirectUrl: process.env.FRONTEND_URL || 'http://localhost:3000/dashboard',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({
      success: false,
      message: "Login failed. Please try again."
    });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');

    res.json({
      success: true,
      message: `Found ${users.length} registered users`,
      count: users.length,
      users
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Unable to retrieve users. Please try again."
    });
  }
};
