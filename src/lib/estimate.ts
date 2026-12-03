import { z } from "zod";

export const estimateDays = z
  .number()
  .min(0.5, "Estimate must be 0.5-60 in 0.5-day steps")
  .max(60, "Estimate must be 0.5-60 in 0.5-day steps")
  .multipleOf(0.5, "Estimate must be 0.5-60 in 0.5-day steps");

export function isOverEstimate(daysWorked: number, estimateDays: number): boolean {
  return daysWorked > Math.ceil(estimateDays);
}
