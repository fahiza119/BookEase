
import { useContext, useState } from "react";
import { BookingContext } from "../context/BookingContext";
import ReviewForm from "./ReviewForm";
import toast from "react-hot-toast";

function BookingList() {

  const {
    bookings,
    handleCancelBooking,
    handleUpdateBooking,
    handleCompleteBooking
  } = useContext(BookingContext);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [selectedBooking, setSelectedBooking] = useState(null);

  // Store edit form details
  const [editFormData, setEditFormData] = useState({
    customerName: "",
    email: "",
    phone: "",
    date: "",
    time: ""
  });

  // Filter appointments
  const filteredBookings = bookings.filter((booking) => {

    const search = searchTerm.toLowerCase();

    const matchesSearch =
      booking.customerName.toLowerCase().includes(search) ||
      booking.service.name.toLowerCase().includes(search) ||
      booking.email.toLowerCase().includes(search) ||
      booking.phone.includes(search);

    const matchesDate =
      selectedDate === "" || booking.date === selectedDate;

    return matchesSearch && matchesDate;
  });

  // Sort appointments by status
  const sortedBookings = [...filteredBookings].sort((a, b) => {

    const order = {
      Confirmed: 1,
      Completed: 2,
      Pending: 3,
      Cancelled: 4
    };

    return (order[a.status] || 5) - (order[b.status] || 5);

  });

  // Clear filters
  function clearFilters() {
    setSearchTerm("");
    setSelectedDate("");
  }

  // Edit booking
  function handleEditClick(booking) {

    setEditingId(booking.id);

    setEditFormData({
      customerName: booking.customerName,
      email: booking.email,
      phone: booking.phone,
      date: booking.date,
      time: booking.time
    });
  }

  // Handle edit input changes
  function handleEditChange(event) {

    const { name, value } = event.target;

    setEditFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  }

  // Save updated appointment
  function handleEditSubmit(event, booking) {

    event.preventDefault();

    const updatedBooking = {
      ...booking,
      ...editFormData
    };

    handleUpdateBooking(updatedBooking);
    setEditingId(null);

    toast.success("Appointment updated successfully!");
  }

  // Cancel editing
  function handleEditCancel() {
    setEditingId(null);
  }

  // Mark appointment as completed
  function handleCompleteClick(id) {

    handleCompleteBooking(id);

    toast.success("Appointment marked as completed!");
  }

  // Open review form
  function handleReviewClick(booking) {

    setSelectedBooking(booking);
  }

  // Submit review
  function handleReviewSubmit(newReview) {

    const savedReviews = JSON.parse(
      localStorage.getItem("bookease-reviews") || "[]"
    );

    // Check duplicate reviews
    const alreadyReviewed = savedReviews.some(
      (review) => review.bookingId === newReview.bookingId
    );

    if (alreadyReviewed) {

      toast.error("You have already reviewed this appointment!");

      setSelectedBooking(null);
      return;
    }

    // Save new review
    const updatedReviews = [
      ...savedReviews,
      newReview
    ];

    localStorage.setItem(
      "bookease-reviews",
      JSON.stringify(updatedReviews)
    );

    window.dispatchEvent(new Event("reviewsUpdated"));

    toast.success("Thank you for your review!");

    setSelectedBooking(null);
  }

  // Check whether appointment has already been reviewed
  function hasReviewed(bookingId) {

    const savedReviews = JSON.parse(
      localStorage.getItem("bookease-reviews") || "[]"
    );

    return savedReviews.some(
      (review) => review.bookingId === bookingId
    );
  }

  return (

    <section className="appointments-section" id="appointments">

      <div className="section-heading">

        <p>APPOINTMENT DASHBOARD</p>

        <h2>Manage Your Bookings</h2>

        <span>
          View and manage all your appointments.
        </span>

      </div>

      {/* Booking Summary */}

      <div className="booking-summary">

        <div className="summary-card">

          <span>Total Appointments</span>

          <h3>{bookings.length}</h3>

        </div>

        <div className="summary-card">

          <span>Total Booking Value</span>

          <h3>
            ₹
            {bookings.reduce(
              (total, booking) =>
                total + Number(booking.service.price),
              0
            )}
          </h3>

        </div>

      </div>

      {/* Search and Date Filter */}

      <div className="service-controls">

        <div className="controls-inner">

          <input
            type="text"
            placeholder="Search by customer, service, email or phone..."
            value={searchTerm}
            onChange={(event) =>
              setSearchTerm(event.target.value)
            }
          />

          <input
            type="date"
            value={selectedDate}
            onChange={(event) =>
              setSelectedDate(event.target.value)
            }
          />

          <button
            type="button"
            onClick={clearFilters}
            className="clear-filter-button"
          >
            Clear Filters
          </button>

        </div>

      </div>

      {/* Booking Details */}

      <div className="booking-list">

        {sortedBookings.length === 0 ? (

          <div className="empty-bookings">

            <h3>No Appointments Yet</h3>

            <p>
              No bookings match your current search or filter.
            </p>

          </div>

        ) : (

          sortedBookings.map((booking) => (

            <div className="booking-card" key={booking.id}>

              <span className="booking-label">
                BOOKING DETAILS
              </span>

              <h3>{booking.service.name}</h3>

              {/* Booking Status */}

              <p>
                Status:

                <strong
                  className={`booking-status ${booking.status?.toLowerCase() || "confirmed"}`}
                >
                  {" "}{booking.status || "Confirmed"}
                </strong>

              </p>

              {editingId === booking.id ? (

                // Edit Form

                <form
                  className="booking-form"
                  onSubmit={(event) =>
                    handleEditSubmit(event, booking)
                  }
                >

                  <div className="form-group">

                    <label>Customer Name</label>

                    <input
                      type="text"
                      name="customerName"
                      value={editFormData.customerName}
                      onChange={handleEditChange}
                      required
                    />

                  </div>

                  <div className="form-group">

                    <label>Email</label>

                    <input
                      type="email"
                      name="email"
                      value={editFormData.email}
                      onChange={handleEditChange}
                      required
                    />

                  </div>

                  <div className="form-group">

                    <label>Phone</label>

                    <input
                      type="tel"
                      name="phone"
                      value={editFormData.phone}
                      onChange={handleEditChange}
                      required
                    />

                  </div>

                  <div className="form-row">

                    <div className="form-group">

                      <label>Appointment Date</label>

                      <input
                        type="date"
                        name="date"
                        value={editFormData.date}
                        onChange={handleEditChange}
                        required
                      />

                    </div>

                    <div className="form-group">

                      <label>Appointment Time</label>

                      <input
                        type="time"
                        name="time"
                        value={editFormData.time}
                        onChange={handleEditChange}
                        required
                      />

                    </div>

                  </div>

                  <button
                    type="submit"
                    className="book-button"
                  >
                    Save Changes
                  </button>

                  <button
                    type="button"
                    className="cancel-button"
                    onClick={handleEditCancel}
                  >
                    Cancel Editing
                  </button>

                </form>

              ) : (

                // Booking Details

                <>

                  <p>Customer: {booking.customerName}</p>

                  <p>Email: {booking.email}</p>

                  <p>Phone: {booking.phone}</p>

                  <p>Date: {booking.date}</p>

                  <p>Time: {booking.time}</p>

                  <strong>
                    ₹{booking.service.price}
                  </strong>

                  {/* Booking Actions */}

                  <div className="booking-actions">

                    {booking.status === "Confirmed" && (

                      <button
                        className="book-button"
                        onClick={() =>
                          handleCompleteClick(booking.id)
                        }
                      >
                        Mark as Completed
                      </button>

                    )}

                    {booking.status === "Completed" && (

                      hasReviewed(booking.id) ? (

                        <span className="review-submitted">
                          ✓ Review Submitted
                        </span>

                      ) : (

                        <button
                          className="book-button"
                          onClick={() =>
                            handleReviewClick(booking)
                          }
                        >
                          Write a Review
                        </button>

                      )

                    )}

                    {booking.status !== "Completed" &&
                      booking.status !== "Cancelled" && (

                        <button
                          className="cancel-button"
                          onClick={() =>
                            handleEditClick(booking)
                          }
                        >
                          Edit Appointment
                        </button>

                    )}

                    {booking.status !== "Completed" &&
                      booking.status !== "Cancelled" && (

                        <button
                          className="cancel-button"
                          onClick={() =>
                            handleCancelBooking(booking.id)
                          }
                        >
                          Cancel Booking
                        </button>

                    )}

                  </div>

                  {/* Review Form */}

                  {selectedBooking?.id === booking.id && (

                    <ReviewForm
                      booking={booking}
                      onSubmit={handleReviewSubmit}
                      onCancel={() =>
                        setSelectedBooking(null)
                      }
                    />

                  )}

                </>

              )}

            </div>

          ))

        )}

      </div>

    </section>

  );

}

export default BookingList;
