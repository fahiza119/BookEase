
import { createContext, useEffect, useState } from "react";

// Create Context
export const BookingContext = createContext();

// Create Provider
export function BookingProvider({ children }) {

  const [bookings, setBookings] = useState(() => {
    // Load previously saved bookings
    const savedBookings = localStorage.getItem("bookease-bookings");

    if (savedBookings) {
      try {
        const parsedBookings = JSON.parse(savedBookings);

        // Add default status to existing bookings
        return parsedBookings.map((booking) => ({
          ...booking,
          status: booking.status || "Confirmed"
        }));

      } catch (error) {
        console.error("Unable to load saved bookings:", error);
      }
    }

    return [];
  });

  const [selectedService, setSelectedService] = useState(null);

  // Save bookings to Local Storage
  useEffect(() => {
    localStorage.setItem(
      "bookease-bookings",
      JSON.stringify(bookings)
    );
  }, [bookings]);

  // Select a service
  function handleBook(service) {
    setSelectedService(service);
  }

  // Add a new booking
  function handleConfirmBooking(booking) {
    const newBooking = {
      ...booking,
      status: "Confirmed"
    };

    setBookings((prevBookings) => [
      ...prevBookings,
      newBooking
    ]);

    setSelectedService(null);
  }

  // Cancel a booking
  function handleCancelBooking(id) {
    setBookings((prevBookings) =>
      prevBookings.filter((booking) => booking.id !== id)
    );
  }

  // Update an existing booking
  function handleUpdateBooking(updatedBooking) {
    setBookings((prevBookings) =>
      prevBookings.map((booking) =>
        booking.id === updatedBooking.id
          ? updatedBooking
          : booking
      )
    );
  }

  // Mark booking as completed
  function handleCompleteBooking(id) {
    setBookings((prevBookings) =>
      prevBookings.map((booking) =>
        booking.id === id
          ? { ...booking, status: "Completed" }
          : booking
      )
    );
  }

  return (
    <BookingContext.Provider
      value={{
        selectedService,
        bookings,
        handleBook,
        handleConfirmBooking,
        handleCancelBooking,
        handleUpdateBooking,
        handleCompleteBooking
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}
