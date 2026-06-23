package com.cineverse.movies.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;
import org.hibernate.annotations.UuidGenerator;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "movies", indexes = {
    @Index(name = "idx_movies_slug", columnList = "slug", unique = true),
    @Index(name = "idx_movies_rating", columnList = "rating")
})
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Movie {

    @Id
    @UuidGenerator
    private UUID id;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false, unique = true)
    private String slug;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false)
    private String poster;

    private String banner;

    private String youtubeUrl;

    private String trailerUrl;

    private int releaseYear;

    private int duration; // in minutes

    private float rating = 0.0f;

    @Enumerated(EnumType.STRING)
    private AgeRating ageRating = AgeRating.PG13;

    private String country;

    private String language;

    @Enumerated(EnumType.STRING)
    private ContentStatus status = ContentStatus.DRAFT;

    // pgvector column — represented as double/float array, queried using native SQL
    @Column(columnDefinition = "vector(1536)")
    private float[] embedding;

    @CreationTimestamp
    @Column(updatable = false)
    private Instant createdAt;

    @UpdateTimestamp
    private Instant updatedAt;

    private Instant deletedAt;
}
