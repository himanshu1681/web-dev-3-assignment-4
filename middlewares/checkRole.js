function checkRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: "Forbidden: you do not have permission for this action" });
    }
    next();
  };
}

module.exports = checkRole;
