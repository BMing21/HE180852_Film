import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import { Container, Row, Col, Form, InputGroup } from "react-bootstrap";
import MovieCard from "../components/MovieCard";
import GenreSidebar from "../components/GenreSidebar";

function MovieListPage() {
  const [searchParams] = useSearchParams();
  const statusParam = searchParams.get("status");

  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const allMoviesRes = await axios.get("http://localhost:9999/movies");
        const allGenres = allMoviesRes.data.flatMap((m) => m.genre || []);
        const uniqueGenres = [...new Set(allGenres)];
        setGenres(uniqueGenres);

        let apiStatus = "";
        if (statusParam === "now-showing") {
          apiStatus = "NOW_SHOWING";
        } else if (statusParam === "stopped") {
          apiStatus = "STOPPED";
        }

        const fetchUrl = apiStatus
          ? `http://localhost:9999/movies?status=${apiStatus}`
          : "http://localhost:9999/movies";

        const moviesRes = await axios.get(fetchUrl);
        setMovies(moviesRes.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [statusParam]);

  const handleGenreChange = (genre) => {
    if (selectedGenres.includes(genre)) {
      setSelectedGenres(selectedGenres.filter((g) => g !== genre));
    } else {
      setSelectedGenres([...selectedGenres, genre]);
    }
  };

  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title
      .toLowerCase()
      .trim()
      .startsWith(searchTerm.toLowerCase().trim());

    const matchesGenre =
      selectedGenres.length === 0 ||
      (movie.genre && movie.genre.some((g) => selectedGenres.includes(g)));

    return matchesSearch && matchesGenre;
  });

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <div className="bg-white p-4 rounded shadow-sm">
            <h4 className="fw-bold mb-3 text-primary">🎬 Search Movie</h4>
            <InputGroup>
              <Form.Control
                placeholder="Enter movie name to search (e.g. Avengers...)"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="py-2 border-primary"
              />
            </InputGroup>
          </div>
        </Col>
      </Row>

      <Row>
        <Col md={3} className="mb-4">
          <GenreSidebar
            genres={genres}
            selectedGenres={selectedGenres}
            onGenreChange={handleGenreChange}
          />
        </Col>

        <Col md={9}>
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-2 text-muted">Loading movie list...</p>
            </div>
          ) : (
            <>
              <h3 className="fw-bold mb-4 text-dark">
                Movie List{" "}
                {statusParam === "now-showing"
                  ? "(Now Showing)"
                  : statusParam === "stopped"
                  ? "(Stopped)"
                  : ""}
              </h3>
              {filteredMovies.length === 0 ? (
                <div className="bg-light p-5 rounded text-center text-muted">
                  <h5>No movies found matching criteria</h5>
                  <p className="small mb-0">Please try typing a different keyword or unchecking genres.</p>
                </div>
              ) : (
                <Row>
                  {filteredMovies.map((movie) => (
                    <Col key={movie.id} sm={6} lg={4} className="mb-4">
                      <MovieCard movie={movie} />
                    </Col>
                  ))}
                </Row>
              )}
            </>
          )}
        </Col>
      </Row>
    </Container>
  );
}

export default MovieListPage;
