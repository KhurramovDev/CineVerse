package com.cineverse.movies.repository;

import com.cineverse.movies.entity.Movie;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface MovieRepository extends JpaRepository<Movie, UUID> {

    Optional<Movie> findBySlug(String slug);

    List<Movie> findByReleaseYear(int releaseYear);

    // Full-Text Search using Postgres GIN index / native query tsquery
    @Query(value = "SELECT * FROM movies WHERE deleted_at IS NULL AND " +
            "(to_tsvector('english', title || ' ' || description) @@ to_tsquery('english', :query))", 
            nativeQuery = true)
    List<Movie> fullTextSearch(@Param("query") String query);

    // pgvector Cosine Similarity query
    // <=> operator calculates cosine distance in pgvector
    @Query(value = "SELECT * FROM movies WHERE deleted_at IS NULL " +
            "ORDER BY embedding <=> cast(:embedding as vector) ASC " +
            "LIMIT :limit", nativeQuery = true)
    List<Movie> findSimilarMovies(@Param("embedding") float[] embedding, @Param("limit") int limit);
}
