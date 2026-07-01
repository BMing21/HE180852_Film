import React from "react";
import { Form, Card } from "react-bootstrap";

function GenreSidebar({ genres, selectedGenres, onGenreChange }) {
  return (
    <Card className="p-3 border-0 shadow-sm mb-4">
      <h5 className="fw-bold mb-3 text-primary">Genres</h5>
      <Form>
        {genres.length === 0 ? (
          <p className="text-muted small">No genres found</p>
        ) : (
          genres.map((genre) => (
            <Form.Check
              key={genre}
              type="checkbox"
              id={`genre-${genre}`}
              label={genre.charAt(0).toUpperCase() + genre.slice(1)}
              checked={selectedGenres.includes(genre)}
              onChange={() => onGenreChange(genre)}
              className="mb-2 text-capitalize"
              style={{ cursor: "pointer" }}
            />
          ))
        )}
      </Form>
    </Card>
  );
}

export default GenreSidebar;
