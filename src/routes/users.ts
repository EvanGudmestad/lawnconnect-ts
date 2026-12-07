import { Router } from "express";
import { APIError } from "better-auth/api";
import { fromNodeHeaders } from "better-auth/node";
import { auth, setOwnRole } from "../auth.js";
import { isKnownRole } from "../accountTypes.js";
import { requirePermission } from "../middleware/requirePermission.js";
import { validateBody } from "../middleware/validate.js";
import { chooseOwnRoleSchema, setRoleSchema } from "../schemas/userSchemas.js";

export const usersRouter = Router();

// The "Which are you?" step after Google sign-in. A person may pick their own
// role once, only while they have none, and only customer or provider.
usersRouter.post(
  "/me/role",
  validateBody(chooseOwnRoleSchema),
  async (req, res, next) => {
    if (isKnownRole(req.role)) {
      return res.status(409).json({ error: "You already have a role" });
    }
    try {
      await setOwnRole(req.user.userId, req.body.role);
      res.json({ role: req.body.role });
    } catch (err) {
      next(err);
    }
  },
);

usersRouter.patch(
  "/:id/role",
  requirePermission("user", "set-role"),
  validateBody(setRoleSchema),
  async (req, res, next) => {
    // Nobody changes their own role. If the only admin demoted
    // themselves, no one would be left who is allowed to fix it.
    if (req.params.id === req.user.userId) {
      return res.status(400).json({ error: "You cannot change your own role" });
    }
    try {
      const result = await auth.api.setRole({
        body: { userId: req.params.id as string, role: req.body.role },
        // Passing the headers lets better-auth see WHO is asking.
        headers: fromNodeHeaders(req.headers),
      });
      res.json(result);
    } catch (err) {
      // better-auth explains itself, e.g. 404 "User not found".
      // Pass that on.
      if (err instanceof APIError) {
        return res.status(err.statusCode).json({ error: err.message });
      }
      next(err);
    }
  },
);
