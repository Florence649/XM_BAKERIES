// middleware/roleMiddleware.js
module.exports = (allowedRoles = []) => {
  return (req, res, next) => {
    // req.user is set by authMiddleware after JWT verification
    const user = req.user;

    if (!user || !allowedRoles.includes(user.role)) {
      return res.status(403).json({ message: "Access Denied" });
    }

    next();
  };
};
