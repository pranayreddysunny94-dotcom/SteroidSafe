# SteroidSafe REST API Documentation

Base URL (local): `http://localhost:9090/api`

Authentication uses a signed **JWT** stored in an **HttpOnly cookie** (`steroidsafe_token`) for browser security. API clients like Postman may also pass `Authorization: Bearer <token>`.

## Health
| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Backend health check |

## Authentication
| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Public | Register a new `USER` account (`PENDING` status, BCrypt password hash) |
| `POST` | `/api/auth/login` | Public | Authenticate user/admin and set HttpOnly JWT cookie |
| `POST` | `/api/auth/logout` | Public | Clear authentication cookie |
| `GET` | `/api/auth/me` | Authenticated | Return current user profile (never exposes password hash) |

## User Endpoints
| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api/users/profile` | Authenticated | Get logged-in user's profile |
| `PUT` | `/api/users/profile` | Authenticated | Update permitted profile fields (`fullName`, `ageGroup`, `occupation`, `city`) |
| `GET` | `/api/users/verification-status` | Authenticated | Get verification status + latest review note/date |

## Admin Endpoints (`ROLE_ADMIN` required)
| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api/admin/users?search=&status=` | `ADMIN` | List/search users and filter by `PENDING`, `APPROVED`, `REJECTED` |
| `GET` | `/api/admin/users/{id}` | `ADMIN` | Get a single user's registration details |
| `PUT` | `/api/admin/users/{id}/approve` | `ADMIN` | Approve registration and append audit entry |
| `PUT` | `/api/admin/users/{id}/reject` | `ADMIN` | Reject registration and append audit entry |
| `GET` | `/api/admin/verification-history` | `ADMIN` | Full audit trail of verification decisions |
| `GET` | `/api/admin/dashboard` | `ADMIN` | Live MySQL counts, average rating, category breakdown |
| `GET` | `/api/admin/feedback` | `ADMIN` | View all submitted feedback |
| `GET` | `/api/admin/quizzes/statistics` | `ADMIN` | Quiz attempt totals & average score by difficulty |

## Feedback Endpoints
| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/api/feedback` | Public or Auth | Submit feedback (links `user_id` if authenticated; nullable if anonymous) |
| `GET` | `/api/feedback/my` | Authenticated | Get current user's submitted feedback |

## Quiz Endpoints
| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api/quizzes/questions?difficulty=BEGINNER` | Public | Fetch questions **without** `correctOption` or `explanation` |
| `POST` | `/api/quizzes/submit` | Authenticated | Evaluate answers server-side, persist `quiz_results`, return breakdown |
| `GET` | `/api/quizzes/history` | Authenticated | Get current user's quiz attempt history |

## Fitness Planner Endpoints
| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api/fitness/plans` | Authenticated | List current user's fitness plans & activities |
| `POST` | `/api/fitness/plans` | Authenticated | Create a new fitness plan |
| `PUT` | `/api/fitness/plans/{id}` | Authenticated | Update own fitness plan and activities |
| `DELETE` | `/api/fitness/plans/{id}` | Authenticated | Delete own fitness plan |

## HTTP Status Codes
- `200 OK` / `201 Created` — Success
- `400 Bad Request` — Validation error or malformed input (returns `fieldErrors` map)
- `401 Unauthorized` — Missing, invalid, or expired JWT
- `403 Forbidden` — Insufficient role (`USER` calling `/api/admin/**`)
- `404 Not Found` — Missing resource or plan owned by another user
- `409 Conflict` — Duplicate email registration
