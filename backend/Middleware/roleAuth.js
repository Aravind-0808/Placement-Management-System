/**
 * Role-based Authorization Middleware
 * Protects routes based on user roles
 */

/**
 * Middleware to check if user has required role
 * @param {Array} allowedRoles - Array of allowed roles ['admin', 'superadmin', etc.]
 */
const checkRole = (allowedRoles) => {
  return (req, res, next) => {
    try {
      // Get role from request body or query
      const userRole = req.body.role || req.query.role || req.user?.role;

      if (!userRole) {
        return res.status(401).json({ 
          message: "Access denied. No role provided." 
        });
      }

      // Check if user's role is in the allowed roles
      if (!allowedRoles.includes(userRole)) {
        return res.status(403).json({ 
          message: `Access denied. Required role: ${allowedRoles.join(' or ')}. Your role: ${userRole}` 
        });
      }

      next();
    } catch (error) {
      return res.status(500).json({ 
        message: "Error checking role authorization", 
        error: error.message 
      });
    }
  };
};

/**
 * Specific role checkers for convenience
 */
const isAlumni = checkRole(['alumni']);
const isStudent = checkRole(['student']);
const isAdmin = checkRole(['admin']);
const isSuperAdmin = checkRole(['superadmin']);

// Combined role checkers
const isAdminOrSuperAdmin = checkRole(['admin', 'superadmin']);
const isStudentOrAlumni = checkRole(['student', 'alumni']);
const isAnyUser = checkRole(['alumni', 'admin', 'student', 'superadmin']);

module.exports = {
  checkRole,
  isAlumni,
  isStudent,
  isAdmin,
  isSuperAdmin,
  isAdminOrSuperAdmin,
  isStudentOrAlumni,
  isAnyUser
};
