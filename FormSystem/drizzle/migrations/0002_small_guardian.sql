CREATE TABLE `datagrid_row_status` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`form_id` integer NOT NULL,
	`field_name` text NOT NULL,
	`source_form_id` integer NOT NULL,
	`row_key` integer NOT NULL,
	`done` integer DEFAULT false NOT NULL,
	`updated_at` text,
	`updated_by` text,
	FOREIGN KEY (`form_id`) REFERENCES `form_definitions`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`updated_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE INDEX `idx_datagrid_row_status_grid` ON `datagrid_row_status` (`form_id`,`field_name`);--> statement-breakpoint
CREATE UNIQUE INDEX `uq_datagrid_row_status` ON `datagrid_row_status` (`form_id`,`field_name`,`row_key`);