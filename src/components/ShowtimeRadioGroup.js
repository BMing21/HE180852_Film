import React from "react";
import { Form, ListGroup } from "react-bootstrap";

function ShowtimeRadioGroup({ showtimes, rooms, selectedShowtime, onSelectShowtime }) {
  const formatShowtimeLabel = (showtime) => {
    const date = new Date(showtime.startTime);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");

    const room = rooms.find((r) => r.id === showtime.roomId);
    const roomName = room ? room.roomName : "N/A";

    return `${day}/${month}/${year} - ${hours}:${minutes} | ${roomName} | ${showtime.price.toLocaleString()} VND`;
  };

  return (
    <ListGroup className="mb-4 shadow-sm">
      {showtimes.map((showtime) => {
        const isSelected = selectedShowtime && selectedShowtime.id === showtime.id;
        return (
          <ListGroup.Item
            key={showtime.id}
            className="d-flex align-items-center py-3"
            style={{
              backgroundColor: isSelected ? "#e7f1ff" : "#fff",
              borderColor: isSelected ? "#b6d4fe" : "#dee2e6",
              cursor: "pointer",
              transition: "background-color 0.2s"
            }}
            onClick={() => onSelectShowtime(showtime)}
          >
            <Form.Check
              type="radio"
              name="showtime-radio"
              id={`showtime-${showtime.id}`}
              checked={isSelected}
              onChange={() => onSelectShowtime(showtime)}
              className="me-3"
              style={{ cursor: "pointer" }}
            />
            <div className="flex-grow-1">
              <span className={`fw-semibold ${isSelected ? "text-primary" : "text-dark"}`}>
                {formatShowtimeLabel(showtime)}
              </span>
            </div>
          </ListGroup.Item>
        );
      })}
    </ListGroup>
  );
}

export default ShowtimeRadioGroup;
