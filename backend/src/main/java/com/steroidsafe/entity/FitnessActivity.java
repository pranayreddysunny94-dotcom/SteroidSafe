package com.steroidsafe.entity;

import jakarta.persistence.*;

@Entity
@Table(
    name = "fitness_activities",
    indexes = @Index(name = "idx_fitness_activities_plan_id", columnList = "fitness_plan_id")
)
public class FitnessActivity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "fitness_plan_id", nullable = false, foreignKey = @ForeignKey(name = "fk_fitness_activities_plan"))
    private FitnessPlan fitnessPlan;

    @Column(name = "activity_day", nullable = false, length = 20)
    private String activityDay;

    @Column(name = "activity_name", nullable = false, length = 120)
    private String activityName;

    @Column(name = "category", nullable = false, length = 60)
    private String category;

    @Column(name = "duration_minutes", nullable = false)
    private Integer durationMinutes;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public FitnessPlan getFitnessPlan() { return fitnessPlan; }
    public void setFitnessPlan(FitnessPlan fitnessPlan) { this.fitnessPlan = fitnessPlan; }

    public String getActivityDay() { return activityDay; }
    public void setActivityDay(String activityDay) { this.activityDay = activityDay; }

    public String getActivityName() { return activityName; }
    public void setActivityName(String activityName) { this.activityName = activityName; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public Integer getDurationMinutes() { return durationMinutes; }
    public void setDurationMinutes(Integer durationMinutes) { this.durationMinutes = durationMinutes; }
}
