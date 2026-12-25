export default function Stars({ value = 0, onRate }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button key={n} type="button" disabled={!onRate}
          onClick={() => onRate && onRate(n)}
          className={`text-lg leading-none ${n <= Math.round(value) ? 'text-brass' : 'text-[#cfc0a4]'} ${onRate ? 'cursor-pointer hover:scale-110' : 'cursor-default'}`}
          aria-label={`Rate ${n} stars`}>
          ★
        </button>
      ))}
    </span>
  );
}
