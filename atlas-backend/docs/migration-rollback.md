**Purpose**

This document describes a safe, repeatable strategy for rolling back database schema changes and migrations in the Atlas backend. It assumes PostgreSQL (Neon) and Prisma are used as in this repo.

**Scope**

- Rolling back small schema changes (indexes, columns) and data migrations.
- Emergency restore guidance when a rollback migration cannot be applied safely.

**Principles**

- Back up before changing anything: always take a logical or physical backup of the target database.
- Prefer reversible, small migrations (one concern per migration).
- Test every rollback in a staging environment before production.
- Prefer compensating migrations (a new migration that reverses the change) instead of trying to "undo" applied migrations by editing history.
- For operations that require no transaction (CONCURRENTLY index changes), run them outside of Prisma transactional migration flow.

**Files of interest**

- Latest index migration: [src/db/prisma/migrations/20260704000000_add_entitytype_rank_index/migration.sql](src/db/prisma/migrations/20260704000000_add_entitytype_rank_index/migration.sql)
- Prisma schema: [src/db/prisma/schema.prisma](src/db/prisma/schema.prisma)

**Common rollback patterns**

- Index rollback (safe and fast): drop the index.
  - SQL (prefer CONCURRENTLY to avoid locks):

    ```sql
    DROP INDEX CONCURRENTLY IF EXISTS "rank_snapshots_entity_type_rank_idx";
    ```

  - Notes: `CONCURRENTLY` cannot run inside a transaction. Prisma's `migrate deploy` executes migrations inside a transaction by default; therefore run `DROP INDEX CONCURRENTLY` manually via `psql`, Neon dashboard, or include it in a migration that disables transactions (if your migration tooling supports it).

- Column rollback (added column):
  - If column was added nullable: reverse by dropping the column:

    ```sql
    ALTER TABLE "rank_snapshots" DROP COLUMN IF EXISTS "rank";
    ```

  - If column was added NOT NULL with a default, rollback should:
    1. Remove the NOT NULL constraint or set a safe default.
    2. Drop column once safe.

- Data migrations (backfills/transforms):
  - Always produce a reversible data migration or keep an auditable snapshot table. If a data migration is destructive, have a data export before running it so you can restore values.

- Dropping tables: avoid dropping until you are certain you won't need historical data; prefer keeping and marking deprecated.

**Prisma-specific guidance**

- Creating a reversing migration (recommended):
  1. Create a new migration that contains the SQL to undo the previous change (e.g., DROP INDEX ...). Example:

     ```bash
     npx prisma migrate dev --name remove_rank_snapshots_entitytype_rank
     ```

  2. Verify the SQL in the generated migration folder and adjust if necessary (e.g., use `CONCURRENTLY`).
  3. Deploy using existing deployment process (for this repo `npm run prisma:migrate` runs `node scripts/run-prisma.mjs migrate deploy`).
  4. Regenerate Prisma client:

     ```bash
     npm run prisma:generate
     # or
     npm run build
     ```

- Running `CONCURRENTLY`-style SQL:
  - If your rollback requires `CONCURRENTLY`, do NOT run it through a migration that wraps the SQL in a transaction. Instead:
    - Run the required SQL directly using `psql` / Neon UI / admin console.
    - Or create a migration that only contains non-transactional statements if your tooling supports disabling transactions for that migration.

- If a migration partially applied or the migration system is out-of-sync:
  - Use `npx prisma migrate resolve` to mark migrations as applied/rolled-back after verifying state.
  - To reset a development DB only (DESTROYS DATA):

    ```bash
    npx prisma migrate reset
    ```

    Do not run `migrate reset` on production.

**Recommended rollback checklist**

1. Confirm target DB (DATABASE_URL) points to the intended environment.
2. Take a backup:

   ```bash
   # Example: pg_dump (logical backup)
   pg_dump --format=custom --file=backup_$(date +%F_%s).dump "$DATABASE_URL"
   ```

   Or use Neon dashboard export / snapshots.
3. Run the rollback in staging and validate application behavior.
4. If rollback is index-only and you want minimal disruption, execute:

   ```sql
   DROP INDEX CONCURRENTLY IF EXISTS "rank_snapshots_entity_type_rank_idx";
   ```

   via `psql` or DB console (not inside a Prisma transactional migration).
5. If using a Prisma reversing migration, create and inspect migration, then deploy:

   ```bash
   npx prisma migrate dev --name remove_rank_snapshots_entitytype_rank
   npm run prisma:migrate
   npm run prisma:generate
   ```

6. Monitor application logs and metrics; if problems arise, restore from backup.

**Emergency restore**

- If a rollback is not possible or causes more issues, restore from backup snapshot taken in step 2.
- Restoration example (pg_restore for a custom-format dump):

  ```bash
  pg_restore --clean --no-owner --dbname="$DATABASE_URL" backup_<timestamp>.dump
  ```

- For Neon: follow Neon dashboard restore instructions or contact support if needed.

**Notes specific to this change**

- The new index was added in `src/db/prisma/migrations/20260704000000_add_entitytype_rank_index/migration.sql`. To remove it manually run:

  ```sql
  DROP INDEX IF EXISTS "rank_snapshots_entity_type_rank_idx";
  ```

  Prefer `CONCURRENTLY` on a live system to reduce locking:

  ```sql
  DROP INDEX CONCURRENTLY IF EXISTS "rank_snapshots_entity_type_rank_idx";
  ```

  If Prisma's migration fails to apply `CONCURRENTLY` SQL due to transaction behavior, run the `CONCURRENTLY` statement via `psql` or the Neon UI directly.

**Contacts & escalation**

- Developer(s): use the repo maintainers / on-call in your team.
- If the database provider has an outage, contact Neon support with the run ID and timestamps.

**Appendix: quick commands**

- Generate client after schema changes:

```bash
npm run prisma:generate
```

- Deploy migrations (used by CI / deploy):

```bash
npm run prisma:migrate
```

- Create a new dev migration (local):

```bash
npx prisma migrate dev --name <meaningful-name>
```

