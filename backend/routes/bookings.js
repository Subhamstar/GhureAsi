import express from 'express';
import { verifyUser, verifyAdmin } from '../utils/verifyToken.js';
import { createBooking, getAllBooking, getBooking } from '../controllers/bookingController.js';

const router = express.Router();



router.post('/', createBooking)
router.get('/:id', verifyUser, getBooking); // also use here or keep verifyUser if id param is required
router.get('/', verifyAdmin, getAllBooking);

export default router;