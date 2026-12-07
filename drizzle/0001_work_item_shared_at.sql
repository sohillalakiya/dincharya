ALTER TABLE "work_items" ADD COLUMN "shared_at" timestamp with time zone DEFAULT now();--> statement-breakpoint
-- Every item that exists today is already visible to its project: date that from when it was created.
UPDATE "work_items" SET "shared_at" = "created_at";
