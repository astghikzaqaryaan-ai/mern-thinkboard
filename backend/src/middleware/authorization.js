
import asyncHandler from "express-async-handler";

export const authorizeRoles = (allowedRoles) => (req, res, next) => {
    if (!req.user || !req.user.roles)
        return res.status(401).json({ message: "unauthorized" });

    const hasRole = req.user.roles.some(role => allowedRoles.includes(role));
    if (!hasRole)
        return res.status(403).json({ message: "Access denied" });

    next();
};

export const checkOwnership = (Model, ownerField = "createdBy", allowedRoles = ["Admin", "Manager"]) => {
    return asyncHandler(async (req, res, next) => {
        const resource = await Model.findById(req.params.id);

        if (!resource) {
            return res.status(404).json({ message: "Resource not found" });
        }

        const resourceOwnerId = resource[ownerField]?.toString();

        if (req.user?.roles?.some(role => allowedRoles.includes(role)) || req.user?.id === resourceOwnerId) {
            return next();
        }

        return res.status(403).json({ message: "You are not allowed to modify this resource" });
    });
};
