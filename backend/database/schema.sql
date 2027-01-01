-- SteroidSafe MySQL 8 Database Schema
-- Run manually if you prefer explicit DDL over Hibernate ddl-auto=update.

CREATE DATABASE IF NOT EXISTS steroidsafe
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE steroidsafe;

-- 1. Users (normal USER and ADMIN accounts; BCrypt password hashes only)
CREATE TABLE IF NOT EXISTS users (
  id                  BIGINT AUTO_INCREMENT PRIMARY KEY,
  full_name           VARCHAR(100) NOT NULL,
  email               VARCHAR(160) NOT NULL,
  password_hash       VARCHAR(255) NOT NULL,
  age_group           VARCHAR(40)  NOT NULL,
  occupation          VARCHAR(60)  NOT NULL,
  city                VARCHAR(80)  NOT NULL,
  role                VARCHAR(20)  NOT NULL DEFAULT 'USER',
  verification_status VARCHAR(20)  NOT NULL DEFAULT 'PENDING',
  created_at          DATETIME(6)  NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  updated_at          DATETIME(6)  NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  CONSTRAINT uk_users_email UNIQUE (email),
  INDEX idx_users_role (role),
  INDEX idx_users_verification_status (verification_status),
  INDEX idx_users_full_name (full_name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 2. Verification History (immutable audit log of admin decisions)
CREATE TABLE IF NOT EXISTS verification_history (
  id              BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id         BIGINT       NOT NULL,
  admin_id        BIGINT       NOT NULL,
  previous_status VARCHAR(20)  NOT NULL,
  new_status      VARCHAR(20)  NOT NULL,
  review_note     VARCHAR(600),
  reviewed_at     DATETIME(6)  NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  CONSTRAINT fk_vh_user  FOREIGN KEY (user_id)  REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_vh_admin FOREIGN KEY (admin_id) REFERENCES users (id) ON DELETE RESTRICT,
  INDEX idx_vh_user_id (user_id),
  INDEX idx_vh_reviewed_at (reviewed_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 3. Feedback (user_id nullable to support anonymous feedback)
CREATE TABLE IF NOT EXISTS feedback (
  id         BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id    BIGINT       NULL,
  rating     INT          NOT NULL,
  category   VARCHAR(80)  NOT NULL,
  message    VARCHAR(1000) NOT NULL,
  created_at DATETIME(6)  NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  CONSTRAINT chk_feedback_rating CHECK (rating BETWEEN 1 AND 5),
  CONSTRAINT fk_feedback_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE SET NULL,
  INDEX idx_feedback_user_id (user_id),
  INDEX idx_feedback_category (category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 4. Quiz Questions (correct_option is never exposed to clients before submission)
CREATE TABLE IF NOT EXISTS quiz_questions (
  id             BIGINT AUTO_INCREMENT PRIMARY KEY,
  category       VARCHAR(80)   NOT NULL,
  question       VARCHAR(500)  NOT NULL,
  option_a       VARCHAR(300)  NOT NULL,
  option_b       VARCHAR(300)  NOT NULL,
  option_c       VARCHAR(300)  NOT NULL,
  option_d       VARCHAR(300)  NOT NULL,
  correct_option CHAR(1)       NOT NULL,
  explanation    VARCHAR(800)  NOT NULL,
  difficulty     VARCHAR(20)   NOT NULL,
  CONSTRAINT chk_quiz_correct_option CHECK (correct_option IN ('A', 'B', 'C', 'D')),
  INDEX idx_quiz_questions_difficulty (difficulty),
  INDEX idx_quiz_questions_category (category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 5. Quiz Results (evaluated server-side and linked to authenticated users)
CREATE TABLE IF NOT EXISTS quiz_results (
  id               BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id          BIGINT        NOT NULL,
  quiz_level       VARCHAR(20)   NOT NULL,
  total_questions  INT           NOT NULL,
  correct_answers  INT           NOT NULL,
  score_percentage INT           NOT NULL,
  completed_at     DATETIME(6)   NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  CONSTRAINT fk_quiz_results_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  INDEX idx_quiz_results_user_id (user_id),
  INDEX idx_quiz_results_completed_at (completed_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 6. Fitness Plans
CREATE TABLE IF NOT EXISTS fitness_plans (
  id         BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id    BIGINT       NOT NULL,
  plan_name  VARCHAR(120) NOT NULL,
  created_at DATETIME(6)  NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  updated_at DATETIME(6)  NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  CONSTRAINT fk_fitness_plans_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  INDEX idx_fitness_plans_user_id (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 7. Fitness Activities
CREATE TABLE IF NOT EXISTS fitness_activities (
  id               BIGINT AUTO_INCREMENT PRIMARY KEY,
  fitness_plan_id  BIGINT       NOT NULL,
  activity_day     VARCHAR(20)  NOT NULL,
  activity_name    VARCHAR(120) NOT NULL,
  category         VARCHAR(60)  NOT NULL,
  duration_minutes INT          NOT NULL,
  CONSTRAINT fk_fitness_activities_plan FOREIGN KEY (fitness_plan_id) REFERENCES fitness_plans (id) ON DELETE CASCADE,
  INDEX idx_fitness_activities_plan_id (fitness_plan_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
