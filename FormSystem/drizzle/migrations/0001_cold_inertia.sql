CREATE TABLE `form_entry_children` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`parent_entry_id` integer NOT NULL,
	`form_id` integer NOT NULL,
	`group_key` text NOT NULL,
	`row_index` integer DEFAULT 0 NOT NULL,
	`values_json` text NOT NULL,
	`created_at` text DEFAULT (datetime('now', 'localtime')) NOT NULL,
	FOREIGN KEY (`parent_entry_id`) REFERENCES `form_entries`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`form_id`) REFERENCES `form_definitions`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `idx_entry_children_parent_group` ON `form_entry_children` (`parent_entry_id`,`group_key`);