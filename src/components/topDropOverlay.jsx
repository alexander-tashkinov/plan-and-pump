/**
 * A green box that drops down from the top and overlays the page.
 * Pass `text` for the message and `show` to control visibility.
 */
export default function TopDropOverlay({ text = "", show = true }) {
  return (
    <div
      className={
        "fixed inset-x-0 top-0 z-[1000] flex justify-center pointer-events-none transition-transform duration-300 ease-out " +
        (show ? "translate-y-0" : "-translate-y-full")
      }
    >
      <div className="pointer-events-auto mt-2 rounded-b-2xl bg-green-500 text-black text-base font-semibold px-6 py-4 shadow-2xl">
        {text}
      </div>
    </div>
  );
}
