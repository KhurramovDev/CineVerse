# CINEVERSE PRO — MASTER SPECIFICATION v3.0

**Enterprise Movie & Series Streaming Platform**
*Full Architecture, Product, Legal & Business Blueprint*

> **Disclaimer:** §17 (Legal/Licensing) and §18 (Business/Cost) below contain general, factual frameworks for planning purposes only — not legal or financial advice. Content licensing, data-protection compliance, and payment-provider agreements should be reviewed with a qualified lawyer and accountant before launch, since real obligations depend on jurisdiction, contracts, and details outside this document's scope.

**v3 changes vs v2:** full Prisma schema for every table (not just representative ones), a complete API endpoint reference, a concrete recommendation/search algorithm design (not just a feature description), a new Legal & Licensing section, and a new Business & Project Plan section (team, timeline, cost framework, risk register).

---

## TABLE OF CONTENTS
1. Product Vision
2. Tech Stack
3. User Roles & Permission Matrix
4. System Architecture
5. Database Schema (Full)
6. API Specification (Full)
7. Frontend Architecture
8. Key Page Specs
9. Core Feature Specs & Algorithms
10. Security
11. Performance & SEO
12. Internationalization
13. DevOps & Infrastructure
14. Roadmap
15. Scalability Strategy
16. New Ideas vs Original v1
17. Legal, Licensing & Content Compliance
18. Business & Project Plan
19. Success Criteria

---

## 1. PRODUCT VISION

**Name:** CineVerse Pro
**Pitch:** A Netflix/Disney+-style browsing experience combined with IMDb-style metadata depth and community features (reviews, ratings, comments), built on externally hosted video (YouTube/trailer links) rather than self-hosted files — no video encoding, no DRM, no hosting cost for the actual films.
**Primary inspirations:** Netflix, Disney+/Apple TV+, IMDb, Letterboxd, Asilmedia.
**Target markets:** Uzbekistan-first (UZ/RU/EN, local payment rails), architecture generalizes to any region.

---

## 2. TECH STACK

| Layer | Choice |
|---|---|
| Frontend | Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion |
| Client state | Redux Toolkit (auth/UI) + TanStack Query (server cache) |
| Forms/validation | React Hook Form + Zod, schemas shared with backend |
| Backend | Node.js + Express.js (TypeScript) |
| ORM/DB | Prisma → PostgreSQL 16 |
| Cache/queues | Redis + BullMQ |
| Search (MVP) | PostgreSQL full-text search |
| Search (scale) | Meilisearch / Elasticsearch (swap-in) |
| Semantic search | pgvector + embeddings |
| Media hosting | Cloudinary / Bunny CDN (images only) |
| Auth | JWT access + rotating refresh token, bcrypt |
| Realtime | Socket.IO (notifications, watch parties) |
| DevOps | Docker, Docker Compose, Nginx, GitHub Actions |
| Observability | Sentry, Prometheus + Grafana, OpenTelemetry, pino |
| Bot | Telegram Bot API |
| Content metadata source | Licensed API (TMDB/OMDb) — see §17.1 |

---

## 3. USER ROLES & PERMISSION MATRIX

| Permission | Guest | User | Moderator | Admin | Super Admin |
|---|---|---|---|---|---|
| Browse / search / view details | ✅ | ✅ | ✅ | ✅ | ✅ |
| Rate, review, comment | ❌ | ✅ | ✅ | ✅ | ✅ |
| Favorites / Watchlist / Collections / History | ❌ | ✅ | ✅ | ✅ | ✅ |
| Edit own profile, manage sub-profiles | ❌ | ✅ | ✅ | ✅ | ✅ |
| Moderate reviews/comments, resolve reports | ❌ | ❌ | ✅ | ✅ | ✅ |
| Manage movies/series/episodes/people | ❌ | ❌ | ❌ | ✅ | ✅ |
| Manage users, view analytics | ❌ | ❌ | ❌ | ✅ | ✅ |
| Manage roles, feature flags, settings, security | ❌ | ❌ | ❌ | ❌ | ✅ |

RBAC middleware reads role from JWT; granular actions are additionally checked against the `Permission`/`RolePermission` tables so permission assignment doesn't require a redeploy.

---

## 4. SYSTEM ARCHITECTURE

```
CLIENT (Next.js web, future React Native app)
        │
        ▼
API GATEWAY (Express /api/v1)
        │
        ▼
DOMAIN MODULES (modular monolith)
  Auth · Movies · Series · Reviews · Comments
  Favorites · Watchlist · History · Collections
  Search · Notifications · Analytics · Admin
        │
        ├──► PostgreSQL (Prisma) — source of truth
        ├──► Redis — cache, sessions, rate limiting, BullMQ jobs
        └──► Internal Event Bus — drives Notifications, Telegram bot,
             Analytics, Audit Log as independent subscribers
```

Starts as a modular monolith; splits into services (Auth, Movie, Search, Recommendation, Notification) only when a specific module's load justifies the operational cost (§15).

---

## 5. DATABASE SCHEMA (FULL)

Conventions: UUID primary keys · 3NF · soft delete (`deletedAt`) on major entities · `createdAt`/`updatedAt` everywhere · every foreign key indexed · `AuditLog` is append-only (no update/delete at the application layer).

### 5.1 Auth & Identity

```prisma
model User {
  id            String         @id @default(uuid())
  name          String
  email         String         @unique
  password      String
  avatar        String?
  role          Role           @default(USER)
  isVerified    Boolean        @default(false)
  profiles      Profile[]
  sessions      Session[]
  refreshTokens RefreshToken[]
  twoFactorAuth TwoFactorAuth?
  reviews       Review[]
  comments      Comment[]
  collections   Collection[]
  notifications Notification[]
  notifSettings NotificationSetting?
  createdAt     DateTime       @default(now())
  updatedAt     DateTime       @updatedAt
  deletedAt     DateTime?
}

enum Role { USER MODERATOR ADMIN SUPER_ADMIN }

model Permission {
  id    String           @id @default(uuid())
  key   String           @unique   // e.g. "movie:create", "report:resolve"
  roles RolePermission[]
}

model RolePermission {
  id           String     @id @default(uuid())
  role         Role
  permissionId String
  permission   Permission @relation(fields: [permissionId], references: [id])

  @@unique([role, permissionId])
}

// One login identity can own multiple viewing profiles (Netflix-style)
model Profile {
  id           String      @id @default(uuid())
  userId       String
  name         String
  avatar       String?
  isKids       Boolean     @default(false)
  maxAgeRating AgeRating   @default(NC17)
  favorites    Favorite[]
  watchlist    Watchlist[]
  history      History[]
  ratings      Rating[]
  user         User        @relation(fields: [userId], references: [id])
  createdAt    DateTime    @default(now())

  @@index([userId])
}

model Session {
  id        String   @id @default(uuid())
  userId    String
  ip        String
  userAgent String
  createdAt DateTime @default(now())
  expiresAt DateTime
  user      User     @relation(fields: [userId], references: [id])

  @@index([userId])
}

model RefreshToken {
  id        String   @id @default(uuid())
  userId    String
  token     String   @unique
  expiresAt DateTime
  revoked   Boolean  @default(false)
  user      User     @relation(fields: [userId], references: [id])
}

model EmailVerification {
  id        String   @id @default(uuid())
  userId    String
  token     String   @unique
  expiresAt DateTime
}

model PasswordReset {
  id        String   @id @default(uuid())
  userId    String
  token     String   @unique
  expiresAt DateTime
}

model TwoFactorAuth {
  id      String  @id @default(uuid())
  userId  String  @unique
  secret  String
  enabled Boolean @default(false)
  user    User    @relation(fields: [userId], references: [id])
}

model LoginAttempt {
  id        String   @id @default(uuid())
  email     String
  ip        String
  success   Boolean
  createdAt DateTime @default(now())

  @@index([email])
  @@index([ip])
}

model BlockedIp {
  id        String   @id @default(uuid())
  ip        String   @unique
  reason    String
  createdAt DateTime @default(now())
}
```

### 5.2 Content

```prisma
model Movie {
  id          String        @id @default(uuid())
  title       String
  slug        String        @unique
  description String
  poster      String
  banner      String?
  youtubeUrl  String?
  trailerUrl  String?
  releaseYear Int
  duration    Int
  rating      Float         @default(0)
  ageRating   AgeRating     @default(PG13)
  country     String
  language    String
  status      ContentStatus @default(DRAFT)
  embedding   Unsupported("vector(1536)")?
  translations MovieTranslation[]
  genres      MovieGenre[]
  actors      MovieActor[]
  directors   MovieDirector[]
  writers     MovieWriter[]
  producers   MovieProducer[]
  reviews     Review[]
  comments    Comment[]
  favorites   Favorite[]
  ratings     Rating[]
  watchlist   Watchlist[]
  history     History[]
  createdAt   DateTime      @default(now())
  updatedAt   DateTime      @updatedAt
  deletedAt   DateTime?

  @@index([rating])
}

enum ContentStatus { DRAFT PUBLISHED ARCHIVED }
enum AgeRating { G PG PG13 R NC17 }

model MovieTranslation {
  id          String @id @default(uuid())
  movieId     String
  locale      String   // "uz" | "en" | "ru"
  title       String
  description String
  movie       Movie  @relation(fields: [movieId], references: [id])

  @@unique([movieId, locale])
}

model Series {
  id           String        @id @default(uuid())
  title        String
  slug         String        @unique
  description  String
  poster       String
  banner       String?
  status       ContentStatus @default(DRAFT)
  translations SeriesTranslation[]
  seasons      Season[]
  genres       SeriesGenre[]
  actors       SeriesActor[]
  directors    SeriesDirector[]
  createdAt    DateTime      @default(now())
  updatedAt    DateTime      @updatedAt
  deletedAt    DateTime?
}

model SeriesTranslation {
  id          String @id @default(uuid())
  seriesId    String
  locale      String
  title       String
  description String
  series      Series @relation(fields: [seriesId], references: [id])

  @@unique([seriesId, locale])
}

model Season {
  id           String    @id @default(uuid())
  seriesId     String
  seasonNumber Int
  title        String
  episodes     Episode[]
  series       Series    @relation(fields: [seriesId], references: [id])

  @@unique([seriesId, seasonNumber])
}

model Episode {
  id            String   @id @default(uuid())
  seasonId      String
  episodeNumber Int
  title         String
  youtubeUrl    String
  duration      Int
  season        Season   @relation(fields: [seasonId], references: [id])

  @@unique([seasonId, episodeNumber])
}

model Genre {
  id     String        @id @default(uuid())
  name   String
  slug   String        @unique
  movies MovieGenre[]
  series SeriesGenre[]
}

model Country { id String @id @default(uuid())  name String  code String @unique }
model Language { id String @id @default(uuid()) name String  code String @unique }

model Actor    { id String @id @default(uuid())  name String  slug String @unique  photo String?  bio String?  movies MovieActor[]   series SeriesActor[] }
model Director { id String @id @default(uuid())  name String  slug String @unique  photo String?  bio String?  movies MovieDirector[] series SeriesDirector[] }
model Writer   { id String @id @default(uuid())  name String  slug String @unique  movies MovieWriter[] }
model Producer { id String @id @default(uuid())  name String  slug String @unique  movies MovieProducer[] }

// Join tables
model MovieGenre     { movieId String  genreId String     movie Movie @relation(fields:[movieId],references:[id])  genre Genre @relation(fields:[genreId],references:[id])  @@id([movieId, genreId]) }
model MovieActor     { movieId String  actorId String  character String?  movie Movie @relation(fields:[movieId],references:[id])  actor Actor @relation(fields:[actorId],references:[id])  @@id([movieId, actorId]) }
model MovieDirector  { movieId String  directorId String  movie Movie @relation(fields:[movieId],references:[id])  director Director @relation(fields:[directorId],references:[id])  @@id([movieId, directorId]) }
model MovieWriter    { movieId String  writerId String  movie Movie @relation(fields:[movieId],references:[id])  writer Writer @relation(fields:[writerId],references:[id])  @@id([movieId, writerId]) }
model MovieProducer  { movieId String  producerId String  movie Movie @relation(fields:[movieId],references:[id])  producer Producer @relation(fields:[producerId],references:[id])  @@id([movieId, producerId]) }
model SeriesGenre    { seriesId String  genreId String  series Series @relation(fields:[seriesId],references:[id])  genre Genre @relation(fields:[genreId],references:[id])  @@id([seriesId, genreId]) }
model SeriesActor    { seriesId String  actorId String  character String?  series Series @relation(fields:[seriesId],references:[id])  actor Actor @relation(fields:[actorId],references:[id])  @@id([seriesId, actorId]) }
model SeriesDirector { seriesId String  directorId String  series Series @relation(fields:[seriesId],references:[id])  director Director @relation(fields:[directorId],references:[id])  @@id([seriesId, directorId]) }
```

### 5.3 Engagement

```prisma
model Favorite {
  id        String   @id @default(uuid())
  profileId String
  movieId   String?
  seriesId  String?
  profile   Profile  @relation(fields: [profileId], references: [id])
  movie     Movie?   @relation(fields: [movieId], references: [id])
  createdAt DateTime @default(now())

  @@unique([profileId, movieId, seriesId])
}

enum WatchStatus { PLANNED WATCHING COMPLETED DROPPED }

model Watchlist {
  id        String      @id @default(uuid())
  profileId String
  movieId   String?
  seriesId  String?
  status    WatchStatus @default(PLANNED)
  profile   Profile     @relation(fields: [profileId], references: [id])
  movie     Movie?      @relation(fields: [movieId], references: [id])
  createdAt DateTime    @default(now())
}

model Collection {
  id          String           @id @default(uuid())
  userId      String
  title       String
  description String?
  isPublic    Boolean          @default(false)
  items       CollectionItem[]
  user        User             @relation(fields: [userId], references: [id])
  createdAt   DateTime         @default(now())
}

model CollectionItem {
  id           String     @id @default(uuid())
  collectionId String
  movieId      String?
  seriesId     String?
  order        Int        @default(0)
  collection   Collection @relation(fields: [collectionId], references: [id])
}

model History {
  id           String   @id @default(uuid())
  profileId    String
  movieId      String?
  episodeId    String?
  progress     Float    // 0–100
  lastPosition Int      // seconds
  profile      Profile  @relation(fields: [profileId], references: [id])
  movie        Movie?   @relation(fields: [movieId], references: [id])
  updatedAt    DateTime @updatedAt

  @@unique([profileId, movieId])
  @@index([profileId])
}

// Separated from Review so a lightweight "rate without writing a review" is possible
model Rating {
  id        String   @id @default(uuid())
  profileId String
  movieId   String?
  seriesId  String?
  score     Int      // 1–10
  profile   Profile  @relation(fields: [profileId], references: [id])
  movie     Movie?   @relation(fields: [movieId], references: [id])
  createdAt DateTime @default(now())

  @@unique([profileId, movieId, seriesId])
}
```

### 5.4 Community

```prisma
model Review {
  id        String       @id @default(uuid())
  userId    String
  movieId   String?
  seriesId  String?
  rating    Int          // 1–10
  title     String
  content   String
  spoiler   Boolean      @default(false)
  votes     ReviewVote[]
  user      User         @relation(fields: [userId], references: [id])
  movie     Movie?       @relation(fields: [movieId], references: [id])
  createdAt DateTime     @default(now())
  updatedAt DateTime     @updatedAt

  @@index([movieId])
  @@index([rating])
}

enum VoteType { UP DOWN }

model ReviewVote {
  id       String   @id @default(uuid())
  reviewId String
  userId   String
  type     VoteType
  review   Review   @relation(fields: [reviewId], references: [id])

  @@unique([reviewId, userId])
}

model Comment {
  id        String    @id @default(uuid())
  userId    String
  movieId   String?
  seriesId  String?
  parentId  String?
  content   String
  mentions  String[]
  likes     CommentLike[]
  parent    Comment?  @relation("Replies", fields: [parentId], references: [id])
  replies   Comment[] @relation("Replies")
  user      User      @relation(fields: [userId], references: [id])
  movie     Movie?    @relation(fields: [movieId], references: [id])
  createdAt DateTime  @default(now())

  @@index([parentId])
}

model CommentLike {
  id        String  @id @default(uuid())
  commentId String
  userId    String
  comment   Comment @relation(fields: [commentId], references: [id])

  @@unique([commentId, userId])
}

enum ReportTarget { REVIEW COMMENT }
enum ReportStatus { PENDING RESOLVED DISMISSED }

model Report {
  id         String       @id @default(uuid())
  reporterId String
  targetType ReportTarget
  targetId   String
  reason     String
  status     ReportStatus @default(PENDING)
  resolvedBy String?
  resolvedAt DateTime?
  createdAt  DateTime     @default(now())
}
```

### 5.5 Notifications & Analytics

```prisma
enum NotificationType { MOVIE_RELEASED NEW_EPISODE COMMENT_REPLY REVIEW_LIKE ADMIN_ANNOUNCEMENT SYSTEM_ALERT }

model Notification {
  id        String           @id @default(uuid())
  userId    String
  type      NotificationType
  payload   Json
  isRead    Boolean          @default(false)
  user      User             @relation(fields: [userId], references: [id])
  createdAt DateTime         @default(now())
}

model NotificationTemplate {
  id       String   @id @default(uuid())
  key      String   @unique
  title    String
  body     String
  channels String[] // ["inapp","email","telegram"]
}

model NotificationSetting {
  id              String  @id @default(uuid())
  userId          String  @unique
  emailEnabled    Boolean @default(true)
  pushEnabled     Boolean @default(true)
  telegramEnabled Boolean @default(false)
  user            User    @relation(fields: [userId], references: [id])
}

model PageView   { id String @id @default(uuid())  path String  userId String?  sessionId String  createdAt DateTime @default(now()) }
model MovieView  { id String @id @default(uuid())  movieId String  userId String?  createdAt DateTime @default(now())  @@index([movieId]) }
model SeriesView { id String @id @default(uuid())  seriesId String  userId String?  createdAt DateTime @default(now()) }
model SearchLog  { id String @id @default(uuid())  query String  userId String?  resultsCount Int  createdAt DateTime @default(now()) }
model UserActivity { id String @id @default(uuid())  userId String  action String  metadata Json?  createdAt DateTime @default(now()) }

enum WatchEventType { PLAY PAUSE COMPLETE }
model WatchEvent {
  id        String         @id @default(uuid())
  userId    String
  movieId   String?
  episodeId String?
  eventType WatchEventType
  position  Int
  createdAt DateTime       @default(now())
}
```

### 5.6 Governance

```prisma
// Append-only — no application-level update or delete permitted
model AuditLog {
  id         String   @id @default(uuid())
  actorId    String
  action     String
  targetType String
  targetId   String
  before     Json?
  after      Json?
  createdAt  DateTime @default(now())
}

model SystemSetting {
  id    String @id @default(uuid())
  key   String @unique
  value Json
}

model FeatureFlag {
  id               String   @id @default(uuid())
  key              String   @unique
  enabled          Boolean  @default(false)
  rolloutPercent   Int      @default(0)
  createdAt        DateTime @default(now())
}
```

### 5.7 Index & Cache-Key Strategy

`users.email` unique · `movies.slug` unique, `movies.title`, `movies.rating` indexed · GIN/HNSW index on `movies.embedding` · `reviews.movieId`, `reviews.rating` · `comments.parentId` · `history.profileId`. Cache keys embed a content version (`movie:{id}:v{updatedAtTimestamp}`) so a Prisma `update` automatically busts the Redis cache without a separate invalidation call.

---

## 6. API SPECIFICATION (FULL)

**Base path:** `/api/v1` · **Envelope:** `{ "success": boolean, "data": any, "message": string, "errorCode"?: string }`.
Auto-generated OpenAPI/Swagger docs served at `/api/v1/docs` from the same Zod schemas used for request validation.

| Module | Endpoints |
|---|---|
| **Auth** | `POST /auth/register` · `POST /auth/login` · `POST /auth/logout` · `POST /auth/refresh` · `POST /auth/verify-email` · `POST /auth/forgot-password` · `POST /auth/reset-password` · `GET /auth/me` · `PATCH /auth/change-password` · `POST /auth/2fa/enable` · `POST /auth/2fa/verify` · `POST /auth/google` |
| **Profiles** | `GET /profiles` · `POST /profiles` · `PATCH /profiles/:id` · `DELETE /profiles/:id` |
| **Movies** | `GET /movies` · `GET /movies/:slug` · `GET /movies/trending` · `GET /movies/top-rated` · `GET /movies/latest` · `GET /movies/recommended` · `POST /movies` (admin) · `PUT /movies/:id` (admin) · `DELETE /movies/:id` (admin) · `PATCH /movies/:id/publish` (admin) · `PATCH /movies/:id/archive` (admin) |
| **Series** | `GET /series` · `GET /series/:slug` · `POST/PUT/DELETE /series/:id` (admin) · `POST /series/:id/seasons` (admin) · `POST /seasons/:id/episodes` (admin) |
| **People** | `GET /actors/:slug` · `GET /directors/:slug` · `POST/PUT/DELETE` (admin, all of actors/directors/writers/producers) |
| **Reviews** | `GET /reviews/movie/:movieId` · `POST /reviews` · `PUT /reviews/:id` · `DELETE /reviews/:id` · `POST /reviews/:id/vote` |
| **Comments** | `GET /comments/movie/:movieId` · `POST /comments` · `PUT /comments/:id` · `DELETE /comments/:id` · `POST /comments/:id/reply` · `POST /comments/:id/like` |
| **Ratings** | `POST /ratings` · `PUT /ratings/:id` |
| **Favorites** | `GET /favorites` · `POST /favorites` · `DELETE /favorites/:id` |
| **Watchlist** | `GET /watchlist` · `POST /watchlist` · `PATCH /watchlist/:id/status` · `DELETE /watchlist/:id` |
| **Collections** | `GET /collections` · `POST /collections` · `PATCH /collections/:id` · `POST /collections/:id/items` · `DELETE /collections/:id/items/:itemId` |
| **History** | `GET /history` · `POST /history` · `DELETE /history` |
| **Search** | `GET /search?q=` · `GET /search/suggest` · `GET /search/semantic?q=` |
| **Notifications** | `GET /notifications` · `PATCH /notifications/:id/read` · `PATCH /notifications/settings` |
| **Reports** | `POST /reports` · `GET /reports` (moderator) · `PATCH /reports/:id/resolve` (moderator) |
| **Admin** | `GET /admin/dashboard` · `GET /admin/users` · `PATCH /admin/users/:id/role` · `GET /admin/analytics` · `GET /admin/audit-logs` |
| **Super Admin** | `GET/POST/PATCH /admin/feature-flags` · `GET/PATCH /admin/settings` · `POST /admin/roles/:id/permissions` |
| **Webhooks** | `POST /webhooks/payme` · `POST /webhooks/click` · `POST /webhooks/uzum` *(signature-verified, idempotent — §16.10)* |

Global error middleware classifies validation (Zod → 400), auth (401/403), not-found (404), and unexpected/DB errors (500 + Sentry capture).

---

## 7. FRONTEND ARCHITECTURE

### 7.1 Route Map
```
/  /movies  /movies/[slug]  /series  /series/[slug]  /actor/[slug]  /director/[slug]
/search  /trending  /top-rated  /new-releases  /genres
/login  /register  /forgot-password  /reset-password
/profile  /profile/history  /profile/favorites  /profile/watchlist
/profile/collections  /profile/reviews  /profile/settings
/admin  /admin/movies  /admin/series  /admin/users  /admin/reports  /admin/analytics
```

### 7.2 Folder Structure
```
src/app/                 # Next.js routes
src/components/          common/ movie/ series/ review/ comment/ profile/ admin/
src/features/            auth/ movies/ series/ search/ reviews/ comments/ watchlist/ favorites/ notifications/
src/hooks/ services/ store/ types/ lib/ constants/ styles/
```

### 7.3 Backend Module Layout
```
src/modules/{auth,movies,series,reviews,comments,favorites,watchlist,history,collections,users,analytics,notifications,admin}/
  controllers/ services/ repositories/ dto/ validators/ routes/
src/middlewares/ utils/ services/ database/ prisma/
```

### 7.4 Design Tokens
| Token | Value |
|---|---|
| Background / Surface / Card | `#0B0F19` / `#121826` / `#1A2233` |
| Primary / Secondary | `#E50914` / `#3B82F6` |
| Success / Warning / Danger | `#22C55E` / `#F59E0B` / `#EF4444` |
| Typography | Inter (body), Poppins (display) |
| Spacing | 4·8·12·16·24·32·48·64 |
| Radius | 8·12·16·24 |
| Visual language | Dark-first, glassmorphism, blur, gradient lighting, cinematic hero banners; optional light theme |

### 7.5 Component Library (~150 components)
Core (Button, Input, Modal, Drawer, Tooltip…) · Movie (MovieCard, MovieRow, Hero, Trailer) · Series (SeriesCard, SeasonList, EpisodeList) · Social (ReviewCard, CommentCard, ReplyCard) · Profile (ProfileCard, ProfileSwitcher, AvatarUploader) · Admin (DashboardCard, AnalyticsChart, UserTable, MovieTable).

---

## 8. KEY PAGE SPECS

**Home:** Hero Carousel → Continue Watching → Trending → Popular → Top Rated → New Releases → Popular Series → Recommended For You → Popular Actors → Latest Reviews → News → Footer.
**Movie detail:** Hero banner, poster, metadata (genre, runtime, country, language, release date, age rating), score, trailer embed, watch/favorite/watchlist buttons, cast & crew, reviews, comments, similar/recommended movies.
**Search:** Debounced input, instant results, filters (genre, year, country, language, rating, sort), tabs (Movies/Series/Actors), recent + popular searches.
**Admin dashboard:** Overview cards, charts (DAU, views, search trends), tables (top movies, top users), moderation queue, audit log viewer, feature-flag toggles.

---

## 9. CORE FEATURE SPECS & ALGORITHMS

**9.1 Video player:** play/pause/fullscreen/volume/speed/subtitles/PiP; saves progress every 10s to `History`; resumes from `lastPosition`; keyboard shortcuts (Space, ←/→, M, F). Built on the official YouTube IFrame Player API (required — see §17.2).

**9.2 Favorites / Watchlist / History:** optimistic UI updates; `WatchStatus` standardized to `PLANNED | WATCHING | COMPLETED | DROPPED`.

**9.3 Reviews & Comments:** 1–10 rating (via `Rating`, optionally attached to a full `Review`), spoiler tag, helpful up/down votes, nested replies, mentions, report → moderation queue → approve/reject/delete, immutable `AuditLog` entry per moderation action.

**9.4 Notifications:** in-app bell + Telegram push for movie/episode releases, comment replies, review likes, admin announcements — published as domain events (`movie.published`, `comment.replied`, …) on the internal event bus; Notification, Telegram-bot, and Analytics modules subscribe independently rather than being called directly by the publishing module.

**9.5 Search ranking (concrete design):**
1. Candidate generation: Postgres `tsvector` full-text match (MVP) or Meilisearch index (scale) returns the top ~200 candidates by `ts_rank`.
2. Semantic layer: query is embedded and compared via cosine similarity against `movies.embedding` (pgvector), returning its own top ~200.
3. Fusion: the two ranked lists are merged with **Reciprocal Rank Fusion** (`score = Σ 1/(k + rank_i)`, k≈60) so neither lexical nor semantic search dominates.
4. Final boost: a small popularity/recency multiplier (`log(views+1) * recencyDecay`) re-orders near-ties.
5. Every query is logged to `SearchLog`; click-through on results feeds back into the popularity term so ranking improves over time without manual tuning.

**9.6 Recommendation engine (concrete design):**
- **Collaborative signal:** nightly batch job builds an implicit-feedback user-item matrix from `History`, `Favorite`, and `Rating`, factorized with ALS (e.g. via `implicit` in a small Python worker, or a Node equivalent) → per-user candidate list.
- **Content signal:** cosine similarity between the embedding of the user's last N watched/favorited titles and the full catalog's `embedding` column.
- **Blend:** `finalScore = 0.5*collaborative + 0.3*contentSimilarity + 0.2*genreOverlap`, then a recency-decay multiplier so the same five titles don't dominate "Recommended For You" indefinitely.
- **Cold start (new user):** falls back to trending + genre-quiz-seeded results (onboarding asks 3–5 genre preferences — new addition, not in v1).
- **Explainability:** each recommendation row stores its dominant reason (`"because you watched X"` / `"trending in Sci-Fi"`) so the UI can show a one-line justification, which both builds trust and gives a debug signal when recommendations look wrong.

---

## 10. SECURITY

JWT access token (15 min) + rotating refresh token (30 days, 90 with "remember me") · bcrypt password hashing · RBAC + granular `Permission` checks · Redis-backed sliding-window rate limiting (tiered: stricter for guests/IP, looser for authenticated users, separate budget for search/autocomplete) · Zod validation on every endpoint · Helmet · CORS allowlist · CSRF protection on cookie flows · append-only audit logs · device/session tracking · optional TOTP-based 2FA · Prisma parameterized queries (SQLi) · output encoding + CSP (XSS) · secrets in a vault/CI secret store, never in repo, rotated on a schedule.

---

## 11. PERFORMANCE & SEO

**Targets:** Home < 2s, detail < 1s, search < 500ms, Lighthouse ≥ 95 across the board.
**Techniques:** Next/Image + CDN, lazy loading, pagination + infinite scroll, layered Redis cache (trending 5 min, popular 10 min, detail 15 min, search 2 min) keyed by content version, React Server Components, code splitting, prefetching, ISR.
**SEO:** Movie/Series JSON-LD schema, Open Graph + Twitter Cards, dynamic per-movie OG images (poster + title + score overlay, generated at request time), auto sitemap.xml, robots.txt.

---

## 12. INTERNATIONALIZATION

UZ / EN / RU at launch; all translatable content lives in `*Translation` tables, so adding a language is a data operation, not a migration.

---

## 13. DEVOPS & INFRASTRUCTURE

Docker + Docker Compose (local/staging parity) · Nginx reverse proxy · GitHub Actions CI/CD (lint → test → build → deploy) · Sentry · Prometheus + Grafana · OpenTelemetry tracing with a correlation ID propagated from the Next.js edge through Express into Prisma queries · pino structured logs · nightly PostgreSQL dumps + WAL-based point-in-time recovery with periodic restore drills · staged rollout: monolith first, split only where load demands it.

---

## 14. ROADMAP

**V1 (MVP):** Auth, Profiles, Movies, Series, Search, Favorites, Watchlist, History, Reviews, Comments, Admin Dashboard, Analytics, Notifications.
**V2:** Telegram Bot, full AI recommendations, Collections, Follow/Following, Watch Parties.
**V3:** Subscriptions, Payments (Payme/Click/Uzum/Visa/Mastercard), Premium plans, native mobile apps.

**Sprints (≈2 weeks each):** 1 Setup/DB/Auth → 2 Movies/Series/Search → 3 Reviews/Comments/Favorites/Watchlist → 4 History/Notifications/Profile → 5 Admin/Analytics → 6 Optimization/Deployment.

---

## 15. SCALABILITY STRATEGY

Phase 1: modular monolith. Phase 2 (only if metrics justify it): split into Auth / Movie / Search / Recommendation / Notification services behind the same gateway, each communicating via the event bus already established in §4/§9.4 — so the eventual split moves code across process boundaries without re-architecting the messaging pattern.

---

## 16. NEW IDEAS VS ORIGINAL v1

Multi-profile accounts with Kids mode (§5.1, §17.4) · semantic/natural-language search actually implemented via pgvector + RRF (§9.5) instead of just illustrated · Watch Parties (Socket.IO-synced playback) · age ratings & content warnings (§5.2, §17.4) · reviewer reputation badges · event-driven internals enabling a low-risk future microservice split · feature flags with real rollout-percentage usage · testing strategy (Jest/Supertest/Playwright) · auto-generated OpenAPI docs · payment webhook hardening (idempotency + signature verification, §16.10) · dynamic OG images · OpenTelemetry observability · documented backup/DR drills · WCAG 2.1 AA accessibility target · onboarding genre quiz for cold-start recommendations · explainable recommendations (§9.6).

---

## 17. LEGAL, LICENSING & CONTENT COMPLIANCE

*(General factual framework — confirm specifics with a lawyer before launch.)*

**17.1 Metadata & poster sourcing.** IMDb's own data is not freely scrapable under its terms. A more defensible path is a licensed metadata API such as TMDB or OMDb, each of which has its own API terms (typically requiring attribution, sometimes restricting certain commercial uses) that should be read directly rather than assumed. Movie posters/banners served through such an API are usually still owned by the respective studios; the API's terms govern *display* rights for that API's data, not a blanket license to the underlying artwork.

**17.2 Video embedding.** The official YouTube IFrame Player API is the compliant way to embed trailers/content for viewing; downloading, re-encoding, or re-hosting YouTube video files violates YouTube's Terms of Service regardless of attribution. Ads and monetization on embedded videos remain controlled by YouTube/the rights holder — the platform cannot intercept or redirect that revenue.

**17.3 Trademark & trade dress.** "Inspired by Netflix/Disney+/IMDb" is fine as a design reference; reproducing their actual logos, distinctive color/typography trade dress, or brand names in a way that could imply affiliation is a separate trademark risk independent of copyright.

**17.4 User-generated content & moderation liability.** Reviews and comments are UGC; the report → moderation-queue → resolve flow already in §9.3/§5.4 is the practical mitigation, but the platform's legal exposure for what users post varies by jurisdiction (the US Section-230-style "safe harbor" model does not automatically apply elsewhere) — worth confirming what intermediary-liability framework, if any, applies in the launch country.

**17.5 Data protection.** Uzbekistan has its own personal-data law (data on Uzbek citizens generally expected to be processed/stored in line with local requirements); if targeting that market specifically, data residency and consent-collection requirements should be checked against current local regulation rather than assumed equivalent to GDPR.

**17.6 Payments.** Payme, Click, and Uzum each have their own merchant-onboarding agreements, KYC requirements, and webhook/signature specifications — these are commercial integration timelines as much as legal ones, and onboarding should start well before the V3 payments sprint (see §18.3 risk register).

**17.7 Required policy pages.** Terms of Service, Privacy Policy, a Content Takedown/Report-Abuse page (even without self-hosted video, UGC and metadata disputes can arise), and an age-rating/content-advisory disclosure.

---

## 18. BUSINESS & PROJECT PLAN

*(Illustrative planning framework, not a financial commitment — actual costs vary heavily by region, contractor rates, and vendor pricing tiers; treat the figures below as order-of-magnitude starting points to refine with real quotes.)*

**18.1 Team composition (MVP).** 1 product/project lead · 2 backend engineers (Node/Express/Prisma) · 2 frontend engineers (Next.js/React) · 1 UI/UX designer · 1 QA engineer (can be part-time/shared) · 1 DevOps (can be part-time/shared). A 2–3 person team can build the same V1 scope solo/part-time, just on a longer calendar timeline.

**18.2 Timeline.** With the team above, the 6-sprint roadmap in §14 maps to roughly **10–14 weeks** for a functioning V1. A 2–3 person team doing this alongside other work should expect **4–6 months** for the same scope.

**18.3 Cost framework (order of magnitude, to be replaced with real quotes):**

| Category | Early-stage range | Notes |
|---|---|---|
| Hosting (VPS/DB/Redis/CDN) | low hundreds USD/month | scales with traffic, not catalog size |
| Metadata/embedding APIs | mostly free-tier at MVP scale | embedding costs grow with catalog size, re-check at 10k+ titles |
| Monitoring/error tracking | free tier viable early | Sentry/Grafana Cloud free tiers usually cover MVP volume |
| Payment integration setup | one-time integration effort + per-provider merchant fees | fees are set by Payme/Click/Uzum, not estimable here |
| Team | dominant cost driver | varies enormously by region/contractor vs in-house; get real rates before budgeting |

**18.4 Risk register**

| Risk | Mitigation |
|---|---|
| Content/metadata licensing exposure | Use a licensed metadata API (§17.1); legal review before scale |
| YouTube dependency (embeds break/get removed/ad-gated) | Store the source URL as data, not a hard dependency; monitor availability, show graceful fallback |
| Payment provider onboarding delays | Start merchant applications in parallel with development, not after |
| Search/recommendation quality at catalog growth | Already-planned swap path to Meilisearch + pgvector (§9.5/§9.6) absorbs this |
| UGC abuse / moderation at scale | Report queue + moderator role (§5.4/§9.3); consider an automated toxicity filter as volume grows |
| Data-residency/compliance surprises | Confirm Uzbekistan personal-data requirements (§17.5) before storing real user PII |
| Scope creep beyond V1 | Roadmap in §14 is the explicit guardrail — V2/V3 features are deliberately deferred |

---

## 19. SUCCESS CRITERIA

1,000+ movies catalogued · 100+ series · architecture supports 10,000+ concurrent users without redesign · fully mobile responsive · Docker/CI-CD/monitoring wired up before first real users · licensed metadata source confirmed before public launch (§17.1) · portfolio-grade polish and startup-MVP viability simultaneously.
