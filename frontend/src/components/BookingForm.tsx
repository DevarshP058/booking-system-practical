import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createBooking } from '../redux/bookingSlice';
import { AppDispatch, RootState } from '../redux/store';

const BookingForm: React.FC = () => {
  const [form, setForm] = useState({
    customerName: '',
    customerEmail: '',
    bookingDate: '',
    bookingType: 'Full Day',
    bookingSlot: '',
    startTime: '',
    endTime: '',
  });
  const [validationErrors, setValidationErrors] = useState<{ [key: string]: string }>({});
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error } = useSelector((state: RootState) => state.booking);

  const validateForm = () => {
    const errors: { [key: string]: string } = {};
    
    if (!form.customerName.trim()) errors.customerName = 'Customer name is required';
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.customerEmail.trim()) errors.customerEmail = 'Customer email is required';
    else if (!emailRegex.test(form.customerEmail)) errors.customerEmail = 'Please enter a valid email address';
    
    if (!form.bookingDate) errors.bookingDate = 'Booking date is required';
    
    if (form.bookingType === 'Half Day' && !form.bookingSlot) errors.bookingSlot = 'Please select a slot';
    
    if (form.bookingType === 'Custom') {
      if (!form.startTime) errors.startTime = 'Start time is required';
      if (!form.endTime) errors.endTime = 'End time is required';
      if (form.startTime && form.endTime && form.startTime >= form.endTime) {
        errors.endTime = 'End time must be after start time';
      }
    }
    
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMessage(null);
    
    if (!validateForm()) return;
    
    const result = await dispatch(createBooking(form));
    if (createBooking.fulfilled.match(result)) {
      setSuccessMessage('Booking created successfully!');
      setForm({
        customerName: '',
        customerEmail: '',
        bookingDate: '',
        bookingType: 'Full Day',
        bookingSlot: '',
        startTime: '',
        endTime: '',
      });
      // Optionally refetch bookings
    }
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-lg">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Create New Booking</h2>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Customer Name</label>
          <input
            type="text"
            placeholder="Enter customer name"
            value={form.customerName}
            onChange={(e) => setForm({ ...form, customerName: e.target.value })}
            required
            className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ${
              validationErrors.customerName ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {validationErrors.customerName && <p className="text-red-500 text-sm mt-1">{validationErrors.customerName}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Customer Email</label>
          <input
            type="email"
            placeholder="Enter customer email"
            value={form.customerEmail}
            onChange={(e) => setForm({ ...form, customerEmail: e.target.value })}
            required
            className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ${
              validationErrors.customerEmail ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {validationErrors.customerEmail && <p className="text-red-500 text-sm mt-1">{validationErrors.customerEmail}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Booking Date</label>
          <input
            type="date"
            value={form.bookingDate}
            onChange={(e) => setForm({ ...form, bookingDate: e.target.value })}
            required
            className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ${
              validationErrors.bookingDate ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {validationErrors.bookingDate && <p className="text-red-500 text-sm mt-1">{validationErrors.bookingDate}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Booking Type</label>
          <select
            value={form.bookingType}
            onChange={(e) => setForm({ ...form, bookingType: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
          >
            <option value="Full Day">Full Day</option>
            <option value="Half Day">Half Day</option>
            <option value="Custom">Custom</option>
          </select>
        </div>
        {form.bookingType === 'Half Day' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Select Slot</label>
            <select
              value={form.bookingSlot}
              onChange={(e) => setForm({ ...form, bookingSlot: e.target.value })}
              required
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ${
                validationErrors.bookingSlot ? 'border-red-500' : 'border-gray-300'
              }`}
            >
              <option value="">Choose a slot</option>
              <option value="First Half">First Half</option>
              <option value="Second Half">Second Half</option>
            </select>
            {validationErrors.bookingSlot && <p className="text-red-500 text-sm mt-1">{validationErrors.bookingSlot}</p>}
          </div>
        )}
        {form.bookingType === 'Custom' && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Start Time</label>
              <input
                type="time"
                value={form.startTime}
                onChange={(e) => setForm({ ...form, startTime: e.target.value })}
                required
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ${
                  validationErrors.startTime ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {validationErrors.startTime && <p className="text-red-500 text-sm mt-1">{validationErrors.startTime}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">End Time</label>
              <input
                type="time"
                value={form.endTime}
                onChange={(e) => setForm({ ...form, endTime: e.target.value })}
                required
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ${
                  validationErrors.endTime ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {validationErrors.endTime && <p className="text-red-500 text-sm mt-1">{validationErrors.endTime}</p>}
            </div>
          </>
        )}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 px-4 rounded-lg hover:from-blue-600 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition duration-200 font-semibold"
        >
          {loading ? 'Creating Booking...' : 'Create Booking'}
        </button>
      </form>
      {successMessage && <p className="text-green-600 mt-4 text-center font-medium">{successMessage}</p>}
      {error && <p className="text-red-500 mt-4 text-center">{error}</p>}
    </div>
  );
};

export default BookingForm;