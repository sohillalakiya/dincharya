ALTER TABLE "work_items" ADD COLUMN "assigned_by" text;--> statement-breakpoint
ALTER TABLE "work_items" ADD COLUMN "assignee_ack_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "work_items" ADD CONSTRAINT "work_items_assigned_by_user_id_fk" FOREIGN KEY ("assigned_by") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;