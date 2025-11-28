/**
 * Reusable Card component for displaying content
 */

export default function Card({ children, className = '', onClick, ...props }) {
  return (
    <div
      className={`bg-dark-secondary rounded-lg p-4 hover:bg-dark-tertiary transition-colors duration-200 cursor-pointer ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  );
}

