package com.cineverse.series.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import org.hibernate.annotations.UuidGenerator;

import java.util.UUID;

@Entity
@Table(name = "episodes", uniqueConstraints = {
    @UniqueConstraint(columnNames = {"season_id", "episodeNumber"})
}, indexes = {
    @Index(name = "idx_episode_season", columnList = "season_id")
})
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Episode {

    @Id
    @UuidGenerator
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "season_id", nullable = false)
    private Season season;

    @Column(nullable = false)
    private int episodeNumber;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false)
    private String youtubeUrl;

    private int duration; // in minutes
}
