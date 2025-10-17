const jwt = require('jsonwebtoken');
const User = require('../models/Usermodel');

const Authuser = async (req, res, next) => {
  let token;

  // Check if authorization header exists and starts with 'Bearer'
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select('-password');

      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: 'user not found'
        });
      }

      next();
    } catch (error) {
      console.error(error);
      return res.status(401).json({
        success: false,
        message: 'user is not authorized,token failed'
      });
    }
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'user is not authorized, no token'
    });
  }
};

module.exports = Authuser;