import type { NextFunction, Request, Response } from "express";

const noRoleRoutes = ["/api/auth/me", "/api/auth/add-role"];
const roleRules = [
  { prefix: "/api/v1", roles: ["seller"] },
  { prefix: "/api/payment", roles: ["customer"] },
  { prefix: "/api/rider", roles: ["rider"] },
];

export const authorize = (req: Request, res: Response, next: NextFunction) => {
  const user = res.user;

  if (!user) {
    next();
    return;
  }

  if (!user.role && !noRoleRoutes.includes(req.path)) {
    res.status(403).json({ message: "Please select a role first" });
    return;
  }

  const rule = roleRules.find((r) => req.path.startsWith(r.prefix));

  if (rule && (!user.role || !rule.roles.includes(user.role))) {
    res.status(403).json({ message: "You are not allowed to do this" });
    return;
  }

  next();
};
