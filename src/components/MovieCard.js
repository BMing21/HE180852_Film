import React from "react";
import { Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function MovieCard({ movie }) {
  const navigate = useNavigate();
  const placeholderImage = "/movie_thumbnail.png";

  return (
    <Card className="mb-4 h-100 shadow-sm border-0 overflow-hidden">
      <Card.Img 
        variant="top" 
        src={placeholderImage} 
        alt={movie.title}
        style={{ height: "220px", objectFit: "cover" }}
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title className="fw-bold mb-2 text-dark">{movie.title}</Card.Title>
        <Card.Text className="text-muted mb-1 small">
          <strong>Thể loại:</strong> {movie.genre ? movie.genre.join(", ") : ""}
        </Card.Text>
        <Card.Text className="text-muted mb-3 small">
          <strong>Thời lượng:</strong> {movie.duration} phút
        </Card.Text>
        <Card.Text className="text-secondary small mb-4 flex-grow-1">
          {movie.description}
        </Card.Text>
        <Button 
          variant="primary" 
          className="mt-auto w-100 fw-semibold"
          onClick={() => navigate(`/tickets/create?movie_id=${movie.id}`)}
        >
          Create Ticket
        </Button>
      </Card.Body>
    </Card>
  );
}

export default MovieCard;
