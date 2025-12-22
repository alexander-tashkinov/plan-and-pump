import { SuspenseView } from "./suspenseView.jsx";

function getDetailDescription(detail) {
  if (!detail) return "";
  if (detail.description) return detail.description;
  const translation =
    detail.translations?.find(
      (t) =>
        t?.language === 2 ||
        t?.language?.id === 2 ||
        t?.language?.short_name === "en"
    ) || detail.translations?.[0];
  return translation?.description || "";
}

export function DetailsView({
  isOpen,
  detailId,
  detailsById = {},
  detailsLoadingId,
  onClose,
}) {
  if (!isOpen || !detailId) return null;

  const detail = detailsById[detailId];
  const isLoading = detailsLoadingId === detailId;
  const description = getDetailDescription(detail);

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center px-4 py-8 z-50"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-neutral-900 text-white rounded-2xl border border-neutral-800 shadow-2xl p-6 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-2xl font-semibold mb-4 text-center">Exercise details</h2>

        {isLoading ? <SuspenseView promise={true} /> : null}

        {!isLoading && detail && !detail.error ? (
          <div className="space-y-3 text-base leading-relaxed">
            <div>
              <span className="font-semibold">Muscles: </span>
              {detail.muscles?.map?.((m) => m.name).join(", ") || "N/A"}
            </div>
            <div className="text-neutral-200 whitespace-pre-wrap">
              {description
                ? description.replace(/<[^>]+>/g, "")
                : "No description available."}
            </div>
          </div>
        ) : null}

        {!isLoading && detail?.error ? (
          <div className="text-center">
            <SuspenseView error={detail.error} />
          </div>
        ) : null}

        {!isLoading && !detail ? (
          <div className="text-center">
            <SuspenseView noDataText="No details loaded." />
          </div>
        ) : null}

        <div className="flex justify-center pt-6">
          <button
            className="px-4 py-2 rounded-2xl bg-neutral-700 text-white font-semibold"
            onClick={onClose}
            aria-label="Close details"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
}
