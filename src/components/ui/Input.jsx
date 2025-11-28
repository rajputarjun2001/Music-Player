/**
 * Reusable Input component
 */

export default function Input({
  value,
  onChange,
  placeholder = '',
  type = 'text',
  className = '',
  ...props
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`bg-dark-secondary text-white placeholder-dark-text rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary ${className}`}
      {...props}
    />
  );
}

