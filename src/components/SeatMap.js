import React from "react";
import { Row, Col, Card } from "react-bootstrap";

function SeatMap({ 
  seats, 
  bookedSeatIds, 
  selectedSeats, 
  onSeatClick 
}) {
  return (
    <Card className="p-4 border-0 shadow-sm mb-4 bg-light">
      <div className="text-center mb-4">
        <div 
          className="bg-secondary text-white py-2 mb-4 mx-auto rounded fw-bold"
          style={{ maxWidth: "400px", fontSize: "14px", letterSpacing: "1px" }}
        >
          SCREEN
        </div>
      </div>

      <div className="d-flex justify-content-center gap-3 flex-wrap mb-4" style={{ maxWidth: "600px", margin: "0 auto" }}>
        {seats.map((seat) => {
          const isBooked = bookedSeatIds.includes(seat.id);
          const isSelected = selectedSeats.some((s) => s.id === seat.id);

          let seatColor = "#87CEEB";
          let textColor = "#000";
          
          if (isBooked) {
            seatColor = "#adb5bd";
            textColor = "#fff";
          } else if (isSelected) {
            seatColor = "#dc3545";
            textColor = "#fff";
          } else if (seat.type === "VIP") {
            seatColor = "#ffc107";
            textColor = "#000";
          }

          return (
            <button
              key={seat.id}
              type="button"
              disabled={isBooked}
              onClick={() => onSeatClick(seat)}
              className="btn-seat"
              style={{
                backgroundColor: seatColor,
                color: textColor,
                width: "55px",
                height: "55px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "8px",
                cursor: isBooked ? "not-allowed" : "pointer",
                fontWeight: "bold",
                fontSize: "15px",
                border: isSelected ? "2px solid #fff" : "1px solid rgba(0,0,0,0.1)",
                boxShadow: isSelected ? "0 0 10px rgba(220, 53, 69, 0.5)" : "0 2px 4px rgba(0,0,0,0.05)",
                transition: "all 0.15s ease-in-out"
              }}
              title={`${seat.id} (${seat.type})`}
            >
              {seat.id}
            </button>
          );
        })}
      </div>

      <hr />
      <Row className="text-center justify-content-center g-2 small fw-semibold">
        <Col xs={6} sm={3} className="d-flex align-items-center justify-content-center gap-2">
          <div style={{ width: "20px", height: "20px", backgroundColor: "#adb5bd", borderRadius: "4px" }}></div>
          <span>Booked / Paid</span>
        </Col>
        <Col xs={6} sm={3} className="d-flex align-items-center justify-content-center gap-2">
          <div style={{ width: "20px", height: "20px", backgroundColor: "#87CEEB", borderRadius: "4px" }}></div>
          <span>Normal Seat</span>
        </Col>
        <Col xs={6} sm={3} className="d-flex align-items-center justify-content-center gap-2">
          <div style={{ width: "20px", height: "20px", backgroundColor: "#ffc107", borderRadius: "4px" }}></div>
          <span>VIP Seat</span>
        </Col>
        <Col xs={6} sm={3} className="d-flex align-items-center justify-content-center gap-2">
          <div style={{ width: "20px", height: "20px", backgroundColor: "#dc3545", borderRadius: "4px" }}></div>
          <span>Selecting</span>
        </Col>
      </Row>
    </Card>
  );
}

export default SeatMap;
