import { z } from "zod";
import { roleNames } from "../permissions.js";
import { selfServeRoles } from "../accountTypes.js";

export const setRoleSchema = z.object({
  role: z.enum(roleNames),
});

// What a person may choose for themselves: never admin.
export const chooseOwnRoleSchema = z.object({
  role: z.enum(selfServeRoles),
});
