package com.cineverse.series.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import org.hibernate.annotations.UuidGenerator;

import java.util.UUID;

@Entity
@Table(name = "seasons", uniqueConstraints = {
    @UniqueConstraint(columnNames = {"series_id", "seasonNumber"})
}, indexes = {
    @Index(name = "idx_season_series", columnList = "series_id")
})
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Season {

    @Id
    @UuidGenerator
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "series_id", nullable = false)
    private Series series;

    @Column(nullable = false)
    private int seasonNumber;

    private String title;
}
