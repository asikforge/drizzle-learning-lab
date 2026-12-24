
# Drizzle ORM & PostgreSQL Practice

A hands-on learning repository focused on Drizzle ORM, PostgreSQL, NeonDB, Bun, and TypeScript. This project covers database setup, schema design, migrations, Drizzle Studio, and CRUD query operations.

## Tech Stack

- Bun
- TypeScript
- Express.js
- PostgreSQL
- NeonDB
- Drizzle ORM
- Drizzle Kit
- Biome

---

## 1. Project Setup

### Initialize Bun Project

```bash
bun init
```

### Install Dependencies

```bash
bun add express dotenv drizzle-orm @neondatabase/serverless
```

```bash
bun add -d typescript @types/node @types/express drizzle-kit tsx
```

---

## 2. Biome Setup

Install Biome:

```bash
bun add -d @biomejs/biome
```

Initialize Biome:

```bash
bunx biome init
```

Add scripts to `package.json`:

```json
{
  "scripts": {
    "check": "biome check .",
    "check:write": "biome check --write .",
    "lint": "biome lint .",
    "format": "biome format . --write"
  }
}
```

---

## 3. Express Server Setup

Create an Express server and configure environment variables.

Run the server using Bun.

---

## 4. PostgreSQL & NeonDB Setup

Connect to local PostgreSQL:

```bash
psql -U postgres
```

Create database:

```sql
CREATE DATABASE drizzle_practice;
```

### NeonDB Configuration

1. Visit https://neon.tech/
2. Create a new project.
3. Configure the database name.
4. Copy the PostgreSQL connection URL.
5. Add the URL to `.env`.

```env
PORT=5000
DATABASE_URL=your_neondb_connection_url
```

---

## 5. Environment Configuration

File: `src/config/env.ts`

Initialize and export environment variables.

## 6. Database Connection

File: `src/db/index.ts`

- Import NeonDB connection.
- Initialize Drizzle ORM.
- Export the database instance.

## 7. Test Database Connection

File: `src/dbtest.ts`

Run the database test:

```bash
bunx tsx src/dbtest.ts
```

Expected output:

```text
Database connected successfully!
```

---

## 8. Database Schema

File: `src/db/schema/users.ts`

Create a users table using Drizzle ORM.

| Column | Type | Constraint |
|---|---|---|
| id | integer | Primary Key, Identity |
| name | varchar | Not Null |
| age | integer | Not Null |
| email | varchar | Unique, Not Null |

### Type Inference

```ts
export type User = typeof usersTable.$inferSelect;

export type NewUser = typeof usersTable.$inferInsert;
```

- `$inferSelect`: Type for retrieving database records.
- `$inferInsert`: Type for inserting new records.

---

## 9. Drizzle Kit Configuration

Create `drizzle.config.ts`.

Configure:

- Schema path
- Migration output directory
- PostgreSQL dialect
- Database credentials

### Package Scripts

```json
{
  "scripts": {
    "db:generate": "drizzle-kit generate",
    "db:migrate": "drizzle-kit migrate",
    "db:studio": "drizzle-kit studio"
  }
}
```

### Generate Migration

```bash
bunx drizzle-kit generate
```

Or:

```bash
bun run db:generate
```

### Run Migration

```bash
bun run db:migrate
```

After successful migration, check the users table in NeonDB.

---

## 10. Drizzle Studio

Drizzle Studio provides a visual interface to explore and manage database tables and records.

Run:

```bash
bun run db:studio
```

Documentation: https://orm.drizzle.team/docs/drizzle-studio/overview

---

## 11. CRUD Query Practice

Practice queries inside `src/queries/`.

| No. | File | Operation |
|---|---|---|
| 01 | insert.ts | Insert user |
| 02 | get-all.ts | Get all users |
| 03 | single-get.ts | Get user by ID |
| 04 | update.ts | Update user |
| 05 | delete.ts | Delete user |

### Additional Query Topics

- Insert single and multiple records
- Select specific columns
- Where conditions
- Returning records
- Update records
- Delete records
- Type-safe queries
- `$inferSelect` and `$inferInsert`

---

## 12. Project Structure

```text
src/
├── config/
│   └── env.ts
│
├── db/
│   ├── schema/
│   │   └── users.ts
│   └── index.ts
│
├── queries/
│   ├── insert.ts
│   ├── get-all.ts
│   ├── single-get.ts
│   ├── update.ts
│   └── delete.ts
│
├── dbtest.ts
├── server.ts
└── index.ts
│
drizzle/
drizzle.config.ts
.env
.gitignore
package.json
tsconfig.json
README.md
```

---

## 13. Learning Progress

- [x] Bun Setup
- [x] Biome Setup
- [x] Express Server Setup
- [x] PostgreSQL Setup
- [x] NeonDB Connection
- [x] Environment Configuration
- [x] Drizzle ORM Setup
- [x] Database Connection Testing
- [x] Users Schema Design
- [x] Type Inference
- [x] Drizzle Kit Configuration
- [x] Generate Migration
- [x] Run Migration
- [x] Drizzle Studio
- [x] CRUD Query Practice

---

## 14. Learning Goals

Build a strong foundation in PostgreSQL and Drizzle ORM through practical implementation.

**Practice. Understand. Build.**

