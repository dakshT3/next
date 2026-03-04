export default function Skeleton({ className }) {
  return (
    <div
      className={`bg-gradient-to-r from-white/5 via-white/10 to-white/5 animate-pulse rounded-xl ${className}`}
      style={{
        backgroundSize: '200% 100%',
        animation: 'shimmer 2s infinite'
      }}
    ></div>
  );
}