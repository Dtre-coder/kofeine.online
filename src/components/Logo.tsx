interface LogoProps {
  size?: number;
  color?: string;
  className?: string;
}

export default function Logo({ size = 24, color = 'currentColor', className = '' }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Star burst */}
      <path
        d="M50 2 L58 32 L80 8 L66 36 L98 34 L72 48 L96 68 L64 58 L72 90 L50 66 L28 90 L36 58 L4 68 L28 48 L2 34 L34 36 L20 8 L42 32 Z"
        fill={color}
      />
      {/* Orbital ring 1 */}
      <ellipse
        cx="50"
        cy="50"
        rx="42"
        ry="14"
        transform="rotate(-30 50 50)"
        stroke={color}
        strokeWidth="4.5"
        fill="none"
      />
      {/* Orbital ring 2 */}
      <ellipse
        cx="50"
        cy="50"
        rx="36"
        ry="10"
        transform="rotate(15 50 50)"
        stroke={color}
        strokeWidth="3.5"
        fill="none"
      />
    </svg>
  );
}
