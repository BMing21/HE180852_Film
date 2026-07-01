import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Container, Row, Col, Card, Form, Button, Alert } from "react-bootstrap";
import ShowtimeRadioGroup from "../components/ShowtimeRadioGroup";
import SeatMap from "../components/SeatMap";

function TicketBookingPage() {
  const [searchParams] = useSearchParams();
  const movieId = searchParams.get("movie_id");
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [showtimes, setShowtimes] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [users, setUsers] = useState([]);
  const [selectedShowtime, setSelectedShowtime] = useState(null);
  const [selectedUser, setSelectedUser] = useState("");
  const [selectedSeats, setSelectedSeats] = useState([]);
  
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);

  const loadData = async () => {
    try {
      const [showtimesRes, roomsRes, ticketsRes, usersRes, movieRes] = await Promise.all([
        axios.get(`http://localhost:9999/showtimes?movieId=${movieId}`),
        axios.get("http://localhost:9999/rooms"),
        axios.get("http://localhost:9999/tickets"),
        axios.get("http://localhost:9999/users"),
        axios.get(`http://localhost:9999/movies/${movieId}`)
      ]);

      const sortedShowtimes = showtimesRes.data.sort(
        (a, b) => new Date(a.startTime) - new Date(b.startTime)
      );

      setShowtimes(sortedShowtimes);
      setRooms(roomsRes.data);
      setTickets(ticketsRes.data);
      setUsers(usersRes.data);
      setMovie(movieRes.data);
      
      if (sortedShowtimes.length > 0) {
        setSelectedShowtime(sortedShowtimes[0]);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (movieId) {
      loadData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [movieId]);

  const refreshTickets = async () => {
    try {
      const ticketsRes = await axios.get("http://localhost:9999/tickets");
      setTickets(ticketsRes.data);
    } catch (error) {
      console.error(error);
    }
  };

  const activeRoom = selectedShowtime
    ? rooms.find((r) => r.id === selectedShowtime.roomId)
    : null;
  const seats = activeRoom ? activeRoom.seats : [];

  const bookedSeatIds = selectedShowtime
    ? tickets
        .filter((t) => t.showTimeId === selectedShowtime.id && (t.status === "booked" || t.status === "paid"))
        .map((t) => t.seatId)
    : [];

  const handleSeatClick = (seat) => {
    if (selectedSeats.some((s) => s.id === seat.id)) {
      setSelectedSeats(selectedSeats.filter((s) => s.id !== seat.id));
    } else {
      setSelectedSeats([...selectedSeats, seat]);
    }
  };

  const getSeatPrice = (seat) => {
    if (!selectedShowtime) return 0;
    const basePrice = Number(selectedShowtime.price) || 0;
    return seat.type === "VIP" ? basePrice * 1.2 : basePrice;
  };

  const totalAmount = selectedSeats.reduce((sum, seat) => sum + getSeatPrice(seat), 0);

  const handleBookingSubmit = async () => {
    if (!selectedUser) {
      return alert("Please select a user!");
    }
    if (!selectedShowtime) {
      return alert("Please select a showtime!");
    }
    if (selectedSeats.length === 0) {
      return alert("Please select at least one seat!");
    }

    setBookingLoading(true);
    try {
      const bookingPromises = selectedSeats.map((seat) => {
        return axios.post("http://localhost:9999/tickets", {
          showTimeId: selectedShowtime.id,
          seatId: seat.id,
          userId: selectedUser,
          price: getSeatPrice(seat),
          status: "booked",
          bookedAt: new Date().toISOString(),
          paymentMethod: "cash"
        });
      });

      await Promise.all(bookingPromises);
      alert("Booking successful!");
      setSelectedSeats([]);
      await refreshTickets();
    } catch (error) {
      console.error(error);
      alert("Booking failed! Please try again.");
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2 text-muted">Loading booking layout...</p>
      </Container>
    );
  }

  if (!movieId || !movie) {
    return (
      <Container className="py-5">
        <Alert variant="danger">
          <Alert.Heading>Movie Not Found!</Alert.Heading>
          <p>Invalid movie ID or the movie does not exist in the system.</p>
          <Button variant="outline-danger" onClick={() => navigate("/movies")}>
            Back to Movie List
          </Button>
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <div className="d-flex align-items-center justify-content-between mb-4 bg-white p-3 rounded shadow-sm">
        <h3 className="fw-bold text-dark mb-0">🎟 Book Tickets: {movie.title}</h3>
        <Button variant="outline-secondary" onClick={() => navigate("/movies")} className="fw-semibold">
          ← Back
        </Button>
      </div>

      <Card className="p-3 border-0 shadow-sm mb-4">
        <h5 className="fw-bold text-primary mb-3">Select User</h5>
        <Form.Group>
          <Form.Select
            value={selectedUser}
            onChange={(e) => setSelectedUser(e.target.value)}
            className="py-2 border-primary"
          >
            <option value="">-- Select a customer --</option>
            {users.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name} ({u.role})
              </option>
            ))}
          </Form.Select>
        </Form.Group>
      </Card>

      <Card className="p-3 border-0 shadow-sm mb-4">
        <h5 className="fw-bold text-primary mb-3">Select Showtime</h5>
        {showtimes.length === 0 ? (
          <p className="text-muted small mb-0">No showtimes available for this movie.</p>
        ) : (
          <ShowtimeRadioGroup
            showtimes={showtimes}
            rooms={rooms}
            selectedShowtime={selectedShowtime}
            onSelectShowtime={(st) => {
              setSelectedShowtime(st);
              setSelectedSeats([]);
            }}
          />
        )}
      </Card>

      {selectedShowtime ? (
        <>
          <h5 className="fw-bold text-primary mb-3">Select Seats</h5>
          <SeatMap
            seats={seats}
            bookedSeatIds={bookedSeatIds}
            selectedSeats={selectedSeats}
            onSeatClick={handleSeatClick}
          />
        </>
      ) : (
        <div className="bg-light p-5 rounded text-center text-muted shadow-sm mb-4">
          <h5>Please select a showtime to view the seat map</h5>
        </div>
      )}

      <Card className="p-4 border-0 shadow-sm mb-4">
        <h5 className="fw-bold text-primary mb-3">Booking Info</h5>
        <Row className="mb-4">
          <Col xs={6} className="text-muted fs-5">Total:</Col>
          <Col xs={6} className="fw-bold text-end text-primary fs-4">
            {totalAmount.toLocaleString()} VND
          </Col>
        </Row>
        <Button
          variant="primary"
          size="lg"
          className="w-100 fw-bold"
          onClick={handleBookingSubmit}
          disabled={bookingLoading}
        >
          {bookingLoading ? "Creating..." : "Create Ticket"}
        </Button>
      </Card>
    </Container>
  );
}

export default TicketBookingPage;
