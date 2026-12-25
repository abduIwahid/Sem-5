const STEPS = ['Pending', 'Confirmed', 'Shipped', 'Delivered'];
const NOTES = {
  Pending: 'We have your order and are checking the shelves.',
  Confirmed: 'Books are packed and ready to leave the shop.',
  Shipped: 'Your parcel is on its way.',
  Delivered: 'Delivered. Happy reading!',
};

export default function TrackingTimeline({ status }) {
  if (status === 'Cancelled') {
    return <p className="mt-3 font-semibold text-clay">This order was cancelled.</p>;
  }
  const current = status === 'Completed' ? 3 : Math.max(0, STEPS.indexOf(status));
  return (
    <div className="mt-4">
      <ol className="flex">
        {STEPS.map((step, i) => (
          <li key={step} className="relative flex-1 text-center">
            {i > 0 && (
              <span className={`absolute left-[-50%] top-2.5 h-0.5 w-full ${i <= current ? 'bg-pine' : 'bg-[#ddd0b8]'}`} />
            )}
            <span className={`relative z-10 mx-auto block h-5 w-5 rounded-full border-2 ${
              i <= current ? 'border-pine bg-pine' : 'border-[#cfc0a4] bg-paper'}`} />
            <span className={`mt-1.5 block text-[11px] font-bold uppercase tracking-wide ${i <= current ? 'text-pine' : 'text-[#a79a80]'}`}>
              {step}
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-2 text-sm italic text-[#6b6252]">{NOTES[STEPS[current]]}</p>
    </div>
  );
}
