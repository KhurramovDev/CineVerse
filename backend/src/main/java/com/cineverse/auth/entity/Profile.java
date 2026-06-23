package com.cineverse.auth.entity;

import com.cineverse.movies.entity.AgeRating;
import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UuidGenerator;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "profiles", indexes = {
    @Index(name = "idx_profile_user", columnList = "user_id")
})
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Profile {

    @Id
    @UuidGenerator
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false)
    private String name;

    private String avatar;

    private boolean isKids = false;

    @Enumerated(EnumType.STRING)
    private AgeRating maxAgeRating = AgeRating.NC17;

    @CreationTimestamp
    @Column(updatable = false)
    private Instant createdAt;
}
