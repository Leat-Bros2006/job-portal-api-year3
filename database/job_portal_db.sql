CREATE DATABASE IF NOT EXISTS `job_portal_db`;

USE `job_portal_db`;

SET time_zone = "+00:00";

-- --------------------------------------------------------
-- Table structure for table `users`
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `users` (
    `id` int(11) NOT NULL AUTO_INCREMENT,
    `name` varchar(100) NOT NULL,
    `email` varchar(100) NOT NULL,
    `password` varchar(255) NOT NULL,
    `role` enum('seeker', 'employer', 'admin') NOT NULL DEFAULT 'seeker',
    `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    UNIQUE KEY `email` (`email`)
) ENGINE = InnoDB AUTO_INCREMENT = 10 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

INSERT INTO
    `users` (
        `id`,
        `name`,
        `email`,
        `password`,
        `role`,
        `created_at`
    )
VALUES (
        7,
        'HI',
        'latbros2@gmail.com',
        '$2y$10$r1lYpBSy75pp.q19JX8fhuisXxUvgmNEy3LFBR52XmXMDS0GwfKGe',
        'employer',
        '2026-12-28 00:12:30'
    ),
    (
        9,
        'Leat Bros',
        'lat.bros.9102006@gmail.com',
        '$2y$10$eDil5tJWkHw9TANu7zuLoe8QfnWiXwKuvn7cWPcHSneWyLw5Oqfk6',
        'seeker',
        '2026-12-28 00:19:21'
    );

-- --------------------------------------------------------
-- Table structure for table `categories`
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `categories` (
    `id` int(11) NOT NULL AUTO_INCREMENT,
    `name` varchar(100) NOT NULL,
    PRIMARY KEY (`id`),
    UNIQUE KEY `name` (`name`)
) ENGINE = InnoDB AUTO_INCREMENT = 6 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

INSERT INTO
    `categories` (`id`, `name`)
VALUES (1, 'IT & Software'),
    (2, 'Marketing & Sales'),
    (3, 'Accounting & Finance'),
    (4, 'Design & Creative'),
    (5, 'Human Resources');

-- --------------------------------------------------------
-- Table structure for table `api_tokens`
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `api_tokens` (
    `id` int(11) NOT NULL AUTO_INCREMENT,
    `user_id` int(11) NOT NULL,
    `token_hash` char(64) NOT NULL,
    `expires_at` datetime NOT NULL,
    `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    UNIQUE KEY `token_hash` (`token_hash`),
    KEY `user_id` (`user_id`),
    CONSTRAINT `api_tokens_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table structure for table `jobs`
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `jobs` (
    `id` int(11) NOT NULL AUTO_INCREMENT,
    `employer_id` int(11) NOT NULL,
    `category_id` int(11) NOT NULL,
    `title` varchar(150) NOT NULL,
    `description` text NOT NULL,
    `salary_range` varchar(50) DEFAULT NULL,
    `location` varchar(100) NOT NULL,
    `job_type` enum(
        'Full-time',
        'Part-time',
        'Remote',
        'Internship'
    ) DEFAULT 'Full-time',
    `deadline` date DEFAULT NULL,
    `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    KEY `employer_id` (`employer_id`),
    KEY `category_id` (`category_id`),
    CONSTRAINT `jobs_ibfk_1` FOREIGN KEY (`employer_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
    CONSTRAINT `jobs_ibfk_2` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`)
) ENGINE = InnoDB AUTO_INCREMENT = 8 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

INSERT INTO
    `jobs` (
        `id`,
        `employer_id`,
        `category_id`,
        `title`,
        `description`,
        `salary_range`,
        `location`,
        `job_type`,
        `deadline`,
        `created_at`
    )
VALUES (
        5,
        7,
        1,
        'Backend Developer',
        'test',
        '1000 -1500',
        'PP',
        'Full-time',
        '2027-01-08',
        '2026-12-28 00:14:21'
    ),
    (
        6,
        7,
        1,
        'Frontend',
        'test',
        '200 - 300',
        'Siem Reap',
        'Part-time',
        '2027-01-01',
        '2026-12-28 00:15:22'
    ),
    (
        7,
        7,
        2,
        'Sale',
        'test',
        '500 - 600',
        'Phnom Penh',
        'Remote',
        '2026-12-31',
        '2026-12-28 01:03:47'
    );

-- --------------------------------------------------------
-- Table structure for table `applications`
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `applications` (
    `id` int(11) NOT NULL AUTO_INCREMENT,
    `job_id` int(11) NOT NULL,
    `seeker_id` int(11) NOT NULL,
    `cv_file_path` varchar(255) NOT NULL,
    `cover_letter` text DEFAULT NULL,
    `status` enum(
        'pending',
        'accepted',
        'rejected'
    ) DEFAULT 'pending',
    `applied_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    KEY `job_id` (`job_id`),
    KEY `seeker_id` (`seeker_id`),
    CONSTRAINT `applications_ibfk_1` FOREIGN KEY (`job_id`) REFERENCES `jobs` (`id`) ON DELETE CASCADE,
    CONSTRAINT `applications_ibfk_2` FOREIGN KEY (`seeker_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;