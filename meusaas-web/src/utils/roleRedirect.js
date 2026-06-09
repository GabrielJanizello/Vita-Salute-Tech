export const getRoleRedirectPath = (role) => {
  if (role === 'CLIENT') return '/client';
  if (role === 'PROFESSIONAL') return '/professional';
  return '/';
};