CREATE TABLE IF NOT EXISTS "platform_settings" (
	"id" text PRIMARY KEY,
	"live_realtime_enabled" boolean DEFAULT false NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
INSERT INTO "platform_settings" ("id", "live_realtime_enabled")
VALUES ('default', false)
ON CONFLICT ("id") DO NOTHING;