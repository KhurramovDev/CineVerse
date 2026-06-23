package com.cineverse.movies.controller;

import com.cineverse.movies.entity.Movie;
import com.cineverse.movies.repository.MovieRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/movies")
public class MovieController {

    @Autowired
    private MovieRepository movieRepository;

    private ResponseEntity<Map<String, Object>> buildEnvelope(boolean success, Object data, String message) {
        Map<String, Object> envelope = new HashMap<>();
        envelope.put("success", success);
        envelope.put("data", data);
        envelope.put("message", message);
        return ResponseEntity.ok(envelope);
    }

    @GetMapping
    public ResponseEntity<Map<String, Object>> getAllMovies() {
        List<Movie> movies = movieRepository.findAll();
        return buildEnvelope(true, movies, "Movies retrieved successfully");
    }

    @GetMapping("/{slug}")
    public ResponseEntity<Map<String, Object>> getMovieBySlug(@PathVariable String slug) {
        return movieRepository.findBySlug(slug)
                .map(movie -> buildEnvelope(true, movie, "Movie retrieved successfully"))
                .orElseGet(() -> buildEnvelope(false, null, "Movie not found"));
    }

    @GetMapping("/trending")
    public ResponseEntity<Map<String, Object>> getTrendingMovies() {
        // Mock trending, returning top 10 movies
        List<Movie> movies = movieRepository.findAll().stream().limit(10).toList();
        return buildEnvelope(true, movies, "Trending movies retrieved");
    }

    @GetMapping("/top-rated")
    public ResponseEntity<Map<String, Object>> getTopRatedMovies() {
        List<Movie> movies = movieRepository.findAll().stream()
                .sorted((a, b) -> Float.compare(b.getRating(), a.getRating()))
                .limit(10).toList();
        return buildEnvelope(true, movies, "Top rated movies retrieved");
    }

    @GetMapping("/latest")
    public ResponseEntity<Map<String, Object>> getLatestMovies() {
        List<Movie> movies = movieRepository.findAll().stream()
                .sorted((a, b) -> Integer.compare(b.getReleaseYear(), a.getReleaseYear()))
                .limit(10).toList();
        return buildEnvelope(true, movies, "Latest movies retrieved");
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> createMovie(@RequestBody Movie movie) {
        Movie saved = movieRepository.save(movie);
        return buildEnvelope(true, saved, "Movie created successfully");
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> deleteMovie(@PathVariable UUID id) {
        if (movieRepository.existsById(id)) {
            movieRepository.deleteById(id);
            return buildEnvelope(true, null, "Movie deleted successfully");
        }
        return buildEnvelope(false, null, "Movie not found");
    }
}
