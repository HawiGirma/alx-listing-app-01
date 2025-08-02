import { useState } from "react";

const BookingSection: React.FC<{ price: number }> = ({ price }) => {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  const nights =
    checkIn && checkOut
      ? Math.ceil(
          (new Date(checkOut).getTime() - new Date(checkIn).getTime()) /
            (1000 * 60 * 60 * 24)
        )
      : 0;

  return (
    <div className="bg-white p-6 shadow-md rounded-lg sticky top-6">
      <h3 className="text-xl font-semibold">${price}/night</h3>

      {/* Check-in */}
      <div className="mt-4">
        <label className="block text-sm font-medium">Check-in</label>
        <input
          type="date"
          value={checkIn}
          onChange={(e) => setCheckIn(e.target.value)}
          className="border p-2 w-full rounded mt-1"
        />
      </div>

      {/* Check-out */}
      <div className="mt-4">
        <label className="block text-sm font-medium">Check-out</label>
        <input
          type="date"
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
          className="border p-2 w-full rounded mt-1"
        />
      </div>

      {/* Total */}
      <div className="mt-4 text-lg">
        Total payment: <strong>${nights > 0 ? price * nights : 0}</strong>
      </div>

      {/* Reserve */}
      <button className="mt-4 bg-green-500 text-white py-2 px-4 rounded-md w-full hover:bg-green-600">
        Reserve now
      </button>
    </div>
  );
};

export default BookingSection;
