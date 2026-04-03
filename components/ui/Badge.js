export function Badge({ 
  children, 
  variant = 'pending', 
  className = '' 
}) {
  const variants = {
    pending: 'badge-pending',
    confirmed: 'badge-confirmed',
    completed: 'badge-completed',
    cancelled: 'badge-cancelled',
    noshow: 'badge-noshow',
    overdue: 'badge-overdue',
    active: 'badge-active',
    inactive: 'badge-inactive',
  };

  return (
    <span className={`badge ${variants[variant] || ''} ${className}`}>
      {children}
    </span>
  );
}
