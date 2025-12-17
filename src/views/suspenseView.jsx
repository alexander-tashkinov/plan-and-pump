// suspenseView.jsx
// Small helper view for "no data / loading / error" states (MVP style)

export function SuspenseView({ promise, error, noDataText = "No data" }) {
  if (error) {
    return <div className="text-red-300 text-sm">{error.toString()}</div>;
  }

  if (promise) {
    return (
      <div className="flex items-center justify-center py-10">
        <div className="h-8 w-8 rounded-full border-2 border-yellow-400 border-t-transparent animate-spin" />
      </div>
    );
  }

  return <div className="text-neutral-300 text-sm">{noDataText}</div>;
}

