const Card = ({ children, className = '' }) => (
  <div className={`card-glass p-6 ${className}`}>{children}</div>
);

export default Card;
