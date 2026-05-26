import { Router } from 'express';
import auth from '../middleware/auth.js';
import {
  compareText,
  compareDocuments,
  getReports,
  getReport,
} from '../controllers/compare.controller.js';

const router = Router();

// Optional auth middleware — allows unauthenticated comparisons but saves reports if logged in
const optionalAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const jwt = await import('jsonwebtoken');
      const User = (await import('../models/User.js')).default;
      const token = authHeader.split(' ')[1];
      const decoded = jwt.default.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.id).select('-password');
      if (user) req.user = user;
    }
  } catch {
    // Silently continue — user just won't have reports saved
  }
  next();
};

// Compare text can be used without auth (results won't be saved)
router.post('/text', optionalAuth, compareText);

// These require auth
router.post('/', auth, compareDocuments);
router.get('/reports', auth, getReports);
router.get('/reports/:id', auth, getReport);

export default router;
