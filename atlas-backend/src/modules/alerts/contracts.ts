import { z } from "zod";

export const alertConditionTypes = ["FUNDING_STAGE", "CATEGORY", "LOCATION"] as const;
export const alertConditionTypeSchema = z.enum(alertConditionTypes);

export const fundingStageValues = [
  "BOOTSTRAPPED",
  "PRE_SEED",
  "SEED",
  "SERIES_A",
  "SERIES_B",
  "SERIES_C_PLUS",
  "PUBLIC",
] as const;
export const fundingStageSchema = z.enum(fundingStageValues);

export const fundingStageConditionSchema = z.object({
  type: z.literal("FUNDING_STAGE"),
  values: z.array(fundingStageSchema).min(1),
});

export const categoryConditionSchema = z.object({
  type: z.literal("CATEGORY"),
  values: z.array(z.string().min(1).max(100)).min(1),
});

export const locationConditionSchema = z.object({
  type: z.literal("LOCATION"),
  values: z.array(z.string().min(1).max(100)).min(1),
});

export const alertConditionSchema = z.discriminatedUnion("type", [
  fundingStageConditionSchema,
  categoryConditionSchema,
  locationConditionSchema,
]);

export const alertIdParamsSchema = z.object({
  id: z.string().min(1),
});

export const createAlertSchema = z.object({
  name: z.string().min(1).max(200).optional(),
  conditions: z.array(alertConditionSchema).min(1),
});

export const updateAlertSchema = z.object({
  name: z.string().min(1).max(200).nullable().optional(),
  enabled: z.boolean().optional(),
  conditions: z.array(alertConditionSchema).min(1).optional(),
});

export const listAlertsQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1).optional(),
  limit: z.coerce.number().int().positive().max(100).default(20).optional(),
});

export type AlertConditionType = (typeof alertConditionTypes)[number];
export type FundingStage = (typeof fundingStageValues)[number];
export type AlertCondition = z.infer<typeof alertConditionSchema>;
export type CreateAlertInput = z.infer<typeof createAlertSchema>;
export type UpdateAlertInput = z.infer<typeof updateAlertSchema>;
export type ListAlertsQuery = z.infer<typeof listAlertsQuerySchema>;
