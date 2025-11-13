// src/components/SeatSelection.jsx
import { useState, useEffect } from 'react';

const SeatSelection = ({ showtime, onSeatSelect }) => {
  const [seatType, setSeatType] = useState('standard');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    calculateTotal(seatType, quantity);
  }, []);

  const handleSeatTypeChange = (type) => {
    setSeatType(type);
    calculateTotal(type, quantity);
  };

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity < 1 || newQuantity > 10) return;
    if (newQuantity > showtime.available_seats) return;
    
    setQuantity(newQuantity);
    calculateTotal(seatType, newQuantity);
  };

  const calculateTotal = (type, qty) => {
    const pricePerSeat = type === 'premium' ? showtime.price_premium : showtime.price_standard;
    const total = pricePerSeat * qty;
    
    onSeatSelect({
      seat_type: type,
      quantity: qty,
      price_per_seat: pricePerSeat,
      total_price: total
    });
  };

  const pricePerSeat = seatType === 'premium' ? showtime.price_premium : showtime.price_standard;
  const totalPrice = pricePerSeat * quantity;

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-3">Select Seat Type</h3>
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => handleSeatTypeChange('standard')}
            className={`p-4 rounded-lg border-2 transition-colors ${
              seatType === 'standard'
                ? 'border-blue-600 bg-blue-50'
                : 'border-gray-200 hover:border-blue-300'
            }`}
          >
            <div className="text-lg font-semibold">Standard</div>
            <div className="text-2xl font-bold text-blue-600 mt-2">
              ${showtime.price_standard}
            </div>
            <div className="text-sm text-gray-600 mt-1">per seat</div>
          </button>

          <button
            onClick={() => handleSeatTypeChange('premium')}
            className={`p-4 rounded-lg border-2 transition-colors ${
              seatType === 'premium'
                ? 'border-blue-600 bg-blue-50'
                : 'border-gray-200 hover:border-blue-300'
            }`}
          >
            <div className="text-lg font-semibold">Premium</div>
            <div className="text-2xl font-bold text-blue-600 mt-2">
              ${showtime.price_premium}
            </div>
            <div className="text-sm text-gray-600 mt-1">per seat</div>
          </button>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-3">Number of Seats</h3>
        <div className="flex items-center space-x-4">
          <button
            onClick={() => handleQuantityChange(quantity - 1)}
            disabled={quantity <= 1}
            className="w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center font-bold"
          >
            -
          </button>
          
          <span className="text-2xl font-bold w-12 text-center">{quantity}</span>
          
          <button
            onClick={() => handleQuantityChange(quantity + 1)}
            disabled={quantity >= 10 || quantity >= showtime.available_seats}
            className="w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center font-bold"
          >
            +
          </button>

          <span className="text-sm text-gray-600 ml-4">
            (Max: {Math.min(10, showtime.available_seats)} seats)
          </span>
        </div>
      </div>

      <div className="bg-gray-50 p-4 rounded-lg">
        <div className="flex justify-between items-center">
          <span className="text-lg font-semibold">Total Amount:</span>
          <span className="text-3xl font-bold text-blue-600">
            ${totalPrice.toFixed(2)}
          </span>
        </div>
        <div className="text-sm text-gray-600 mt-2">
          {quantity} × ${pricePerSeat} ({seatType})
        </div>
      </div>
    </div>
  );
};

export default SeatSelection;
