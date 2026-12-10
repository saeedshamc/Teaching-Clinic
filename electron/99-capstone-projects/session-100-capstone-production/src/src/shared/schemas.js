const { z } = require("zod");

const TaskCreateSchema = z.object({
  title: z.string().min(1, "Title required").max(200),
  description: z.string().max(2000).optional().default(""),
  priority: z.enum(["low", "medium", "high"]).default("medium"),
  projectId: z.number().int().positive().optional().nullable(),
  dueDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().nullable(),
});

const TaskUpdateSchema = TaskCreateSchema.partial().extend({
  status: z.enum(["todo", "in_progress", "done"]).optional(),
});

const ProjectSchema = z.object({
  name: z.string().min(1).max(100),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/).default("#89b4fa"),
});

const SettingsSchema = z.object({
  theme: z.enum(["light", "dark", "system"]).optional(),
  language: z.enum(["en", "fa"]).optional(),
  autoUpdate: z.boolean().optional(),
});

function validate(schema, data) {
  const result = schema.safeParse(data);
  if (!result.success) {
    const errors = result.error.errors.map(e => `${e.path.join(".")}: ${e.message}`);
    throw new Error(`Validation failed: ${errors.join(", ")}`);
  }
  return result.data;
}

module.exports = { TaskCreateSchema, TaskUpdateSchema, ProjectSchema, SettingsSchema, validate };
