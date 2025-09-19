function checkRole(requiredRoles) {
  return (req, res, next) => {
    try {
      if (!req.user) {
        return res.status(401).json({ message: "Unauthorized. Please log in." });
      }

      if (!requiredRoles.includes(req.user.role)) {
        return res.status(403).json({ message: "Forbidden. Access denied." });
      }

      if (req.user.role === "practitioner" && !req.user.isVerified) {
        return res.status(403).json({ message: "Practitioner not verified." });
      }

      next();
    } catch (error) {
      console.error("Role Middleware Error:", error);
      return res.status(500).json({ message: "Internal server error" });
    }
  };
}

export default checkRole;
