CREATE TABLE "mcp_rate_limits" (
	"token_key" text NOT NULL,
	"window_start" timestamp with time zone NOT NULL,
	"count" integer NOT NULL,
	CONSTRAINT "mcp_rate_limits_token_key_window_start_pk" PRIMARY KEY("token_key","window_start")
);
--> statement-breakpoint
CREATE TABLE "mcp_write_log" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"org_id" uuid NOT NULL,
	"user_id" text NOT NULL,
	"token_key" text NOT NULL,
	"token_label" text NOT NULL,
	"tool" text NOT NULL,
	"target" text,
	"ok" boolean NOT NULL,
	"code" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "day_plans" ADD COLUMN "plan_by_assistant" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "day_plans" ADD COLUMN "eod_by_assistant" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "mcp_write_log" ADD CONSTRAINT "mcp_write_log_org_id_organizations_id_fk" FOREIGN KEY ("org_id") REFERENCES "public"."organizations"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "mcp_write_log" ADD CONSTRAINT "mcp_write_log_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "mcp_write_log_user_id_created_at_idx" ON "mcp_write_log" USING btree ("user_id","created_at" DESC NULLS LAST);