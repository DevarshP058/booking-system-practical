import { Request, Response, NextFunction } from 'express';
import { Booking } from '../models/Booking.js';
import { Op, Sequelize } from 'sequelize';

export const createBooking = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const {
      customerName,
      customerEmail,
      bookingDate,
      bookingType,
      bookingSlot,
      startTime,
      endTime
    } = req.body;

    const userId = (req as any).user.id;

    if (!customerName || !customerEmail || !bookingDate || !bookingType) {
      return res.status(400).json({ message: 'Required fields missing' });
    }
    let finalStartTime: string;
    let finalEndTime: string;

    if (bookingType === 'Full Day') {
      finalStartTime = '00:00:00';
      finalEndTime = '23:59:59';
    }

    else if (bookingType === 'Half Day') {
      if (!bookingSlot) {
        return res.status(400).json({ message: 'Booking slot required' });
      }

      if (bookingSlot === 'First Half') {
        finalStartTime = '00:00:00';
        finalEndTime = '12:00:00';
      } else {
        finalStartTime = '12:00:00';
        finalEndTime = '23:59:59';
      }
    }

    else if (bookingType === 'Custom') {
      if (!startTime || !endTime) {
        return res.status(400).json({
          message: 'Start and end time required for custom booking'
        });
      }

      if (startTime >= endTime) {
        return res.status(400).json({ message: 'Invalid time range' });
      }

      finalStartTime = startTime;
      finalEndTime = endTime;
    }

    else {
      return res.status(400).json({ message: 'Invalid booking type' });
    }
    const bookingDateOnly = Sequelize.fn(
      'DATE',
      Sequelize.col('bookingDate')
    );
    const overlappingBooking = await Booking.findOne({
      where: {
        userId,
        [Op.and]: [
          Sequelize.where(
            bookingDateOnly,
            Sequelize.fn('DATE', bookingDate)
          ),
          { startTime: { [Op.lt]: finalEndTime } },
          { endTime: { [Op.gt]: finalStartTime } }
        ]
      }
    });

    if (overlappingBooking) {
      return res.status(400).json({
        message: 'Booking overlaps with existing booking'
      });
    }
    const booking = await Booking.create({
      customerName,
      customerEmail,
      bookingDate,
      bookingType,
      bookingSlot: bookingType === 'Half Day' ? bookingSlot : null,
      startTime: finalStartTime,
      endTime: finalEndTime,
      userId
    });

    return res.status(201).json({
      message: 'Booking created successfully',
      booking
    });

  } catch (error) {
    next(error);
  }
};


export const getAllBookings = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).user.id;

    const bookings = await Booking.findAll({ where: { userId } });

    res.json({ bookings });
  } catch (error) {
    next(error);
  }
};