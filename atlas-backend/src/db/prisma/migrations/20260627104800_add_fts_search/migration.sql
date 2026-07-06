-- 1. Startup
ALTER TABLE "Startup" ADD COLUMN "search_vector" tsvector;
CREATE INDEX "Startup_search_vector_idx" ON "Startup" USING GIN ("search_vector");

UPDATE "Startup" SET "search_vector" = to_tsvector('english', coalesce("name", '') || ' ' || coalesce("shortDescription", '') || ' ' || coalesce("description", '') || ' ' || coalesce("tagline", ''));

CREATE OR REPLACE FUNCTION "Startup_search_vector_update"() RETURNS trigger AS $$
BEGIN
  NEW."search_vector" := to_tsvector('english', coalesce(NEW."name", '') || ' ' || coalesce(NEW."shortDescription", '') || ' ' || coalesce(NEW."description", '') || ' ' || coalesce(NEW."tagline", ''));
  RETURN NEW;
END
$$ LANGUAGE plpgsql;

CREATE TRIGGER "Startup_search_vector_trigger" BEFORE INSERT OR UPDATE ON "Startup" FOR EACH ROW EXECUTE FUNCTION "Startup_search_vector_update"();

-- 2. Job
ALTER TABLE "Job" ADD COLUMN "search_vector" tsvector;
CREATE INDEX "Job_search_vector_idx" ON "Job" USING GIN ("search_vector");

UPDATE "Job" SET "search_vector" = to_tsvector('english', coalesce("title", '') || ' ' || coalesce("description", '') || ' ' || coalesce("roleFamily", ''));

CREATE OR REPLACE FUNCTION "Job_search_vector_update"() RETURNS trigger AS $$
BEGIN
  NEW."search_vector" := to_tsvector('english', coalesce(NEW."title", '') || ' ' || coalesce(NEW."description", '') || ' ' || coalesce(NEW."roleFamily", ''));
  RETURN NEW;
END
$$ LANGUAGE plpgsql;

CREATE TRIGGER "Job_search_vector_trigger" BEFORE INSERT OR UPDATE ON "Job" FOR EACH ROW EXECUTE FUNCTION "Job_search_vector_update"();

-- 3. NewsArticle
ALTER TABLE "news_articles" ADD COLUMN "search_vector" tsvector;
CREATE INDEX "news_articles_search_vector_idx" ON "news_articles" USING GIN ("search_vector");

UPDATE "news_articles" SET "search_vector" = to_tsvector('english', coalesce("title", '') || ' ' || coalesce("summary", ''));

CREATE OR REPLACE FUNCTION "news_articles_search_vector_update"() RETURNS trigger AS $$
BEGIN
  NEW."search_vector" := to_tsvector('english', coalesce(NEW."title", '') || ' ' || coalesce(NEW."summary", ''));
  RETURN NEW;
END
$$ LANGUAGE plpgsql;

CREATE TRIGGER "news_articles_search_vector_trigger" BEFORE INSERT OR UPDATE ON "news_articles" FOR EACH ROW EXECUTE FUNCTION "news_articles_search_vector_update"();

-- 4. Investor
ALTER TABLE "investors" ADD COLUMN "search_vector" tsvector;
CREATE INDEX "investors_search_vector_idx" ON "investors" USING GIN ("search_vector");

UPDATE "investors" SET "search_vector" = to_tsvector('english', coalesce("name", '') || ' ' || coalesce("description", ''));

CREATE OR REPLACE FUNCTION "investors_search_vector_update"() RETURNS trigger AS $$
BEGIN
  NEW."search_vector" := to_tsvector('english', coalesce(NEW."name", '') || ' ' || coalesce(NEW."description", ''));
  RETURN NEW;
END
$$ LANGUAGE plpgsql;

CREATE TRIGGER "investors_search_vector_trigger" BEFORE INSERT OR UPDATE ON "investors" FOR EACH ROW EXECUTE FUNCTION "investors_search_vector_update"();

-- 5. Founder
ALTER TABLE "founders" ADD COLUMN "search_vector" tsvector;
CREATE INDEX "founders_search_vector_idx" ON "founders" USING GIN ("search_vector");

UPDATE "founders" SET "search_vector" = to_tsvector('english', coalesce("fullName", '') || ' ' || coalesce("bio", '') || ' ' || coalesce("currentRole", ''));

CREATE OR REPLACE FUNCTION "founders_search_vector_update"() RETURNS trigger AS $$
BEGIN
  NEW."search_vector" := to_tsvector('english', coalesce(NEW."fullName", '') || ' ' || coalesce(NEW."bio", '') || ' ' || coalesce(NEW."currentRole", ''));
  RETURN NEW;
END
$$ LANGUAGE plpgsql;

CREATE TRIGGER "founders_search_vector_trigger" BEFORE INSERT OR UPDATE ON "founders" FOR EACH ROW EXECUTE FUNCTION "founders_search_vector_update"();

-- 6. Product
ALTER TABLE "products" ADD COLUMN "search_vector" tsvector;
CREATE INDEX "products_search_vector_idx" ON "products" USING GIN ("search_vector");

UPDATE "products" SET "search_vector" = to_tsvector('english', coalesce("name", '') || ' ' || coalesce("description", '') || ' ' || coalesce("about", ''));

CREATE OR REPLACE FUNCTION "products_search_vector_update"() RETURNS trigger AS $$
BEGIN
  NEW."search_vector" := to_tsvector('english', coalesce(NEW."name", '') || ' ' || coalesce(NEW."description", '') || ' ' || coalesce(NEW."about", ''));
  RETURN NEW;
END
$$ LANGUAGE plpgsql;

CREATE TRIGGER "products_search_vector_trigger" BEFORE INSERT OR UPDATE ON "products" FOR EACH ROW EXECUTE FUNCTION "products_search_vector_update"();
