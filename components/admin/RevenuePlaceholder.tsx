const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function RevenuePlaceholder() {
  return (
    <div className="flex h-52 flex-col justify-end px-6 pb-8 pt-5">
      <div className="relative mb-7 h-24">
        <div className="absolute inset-x-0 bottom-0 h-px bg-border" />
        <div className="absolute left-[8%] top-8 h-10 w-px bg-[#363632]" />
        <div className="absolute left-[30%] top-3 h-16 w-px bg-[#363632]" />
        <div className="absolute left-[54%] top-10 h-8 w-px bg-[#363632]" />
        <div className="absolute left-[78%] top-1 h-20 w-px bg-[#363632]" />
      </div>
      <div className="grid grid-cols-7 gap-2 text-center text-sm font-semibold text-[#A9A69D]">
        {weekdays.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>
    </div>
  );
}
