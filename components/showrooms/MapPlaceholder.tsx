interface MapPlaceholderProps {
  mapUrl: string;
  label: string;
  lat?: number;
  lng?: number;
}

function embedUrl(lat: number, lng: number): string {
  const d = 0.02;
  const bbox = [lng - d, lat - d, lng + d, lat + d].join("%2C");
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lng}`;
}

/** Mini map on showroom cards, with a link to open the full map */
export function MapPlaceholder({ mapUrl, label, lat, lng }: MapPlaceholderProps) {
  const hasLink = Boolean(mapUrl && mapUrl !== "#");
  const hasPin = typeof lat === "number" && typeof lng === "number";

  if (hasPin) {
    return (
      <div className="relative h-48 overflow-hidden bg-ink-muted sm:h-56">
        <p aria-hidden className="absolute inset-0 flex items-center justify-center text-[13px] text-mist/65">Loading map</p>
        <iframe
          title={`Map, ${label}`}
          src={embedUrl(lat, lng)}
          className="pointer-events-none absolute inset-0 h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          tabIndex={-1}
        />
        {hasLink ? (
          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-2 right-2 cursor-pointer rounded-sm bg-white px-3 py-1.5 text-xs font-medium text-mist shadow-card hover:underline"
            aria-label={`Open map for ${label}`}
          >
            Open map →
          </a>
        ) : null}
      </div>
    );
  }

  return (
    <div className="relative flex h-36 items-center justify-center overflow-hidden bg-ink-muted grain sm:h-40">
      <div className="absolute inset-0 bg-gradient-to-br from-ink via-transparent to-mist/10" />
      <div className="relative z-10 px-4 text-center">
        <p className="text-xs uppercase tracking-brand text-mist">Location</p>
        {hasLink ? (
          <span className="mt-3 inline-block">
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer text-sm text-mist hover:underline"
              aria-label={`Open map for ${label}`}
            >
              Open map →
            </a>
          </span>
        ) : (
          <p className="mt-3 text-xs text-placeholder">Map link coming soon</p>
        )}
      </div>
    </div>
  );
}
