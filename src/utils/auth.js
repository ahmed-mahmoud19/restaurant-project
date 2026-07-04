export function getRoleRedirect(role) {
  if (role === 'admin') return '/admin'
  if (role === 'kitchen') return '/kitchen'
  return '/'
}

export function canAccess(userRole, requiredRoles) {
  if (!requiredRoles || requiredRoles.length === 0) return true
  return requiredRoles.includes(userRole)
}
