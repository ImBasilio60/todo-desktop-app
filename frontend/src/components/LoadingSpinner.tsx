interface LoadingSpinnerProps {
  size?: number;
  message?: string;
}

export function LoadingSpinner({
  size = 40,
  message = "Chargement...",
}: LoadingSpinnerProps) {
  return (
    <div className="loading-spinner" role="status">
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
          fill="none"
          opacity="0.25"
        />
        <path
          d="M12 2a10 10 0 0 1 10 10"
          stroke="currentColor"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
      <span className="sr-only">{message}</span>
    </div>
  );
}
