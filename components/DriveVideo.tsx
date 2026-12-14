// Plays a Google Drive video right on the page, using Drive's own player.
// The file must be shared as "Anyone with the link · Viewer".
// Pass the Drive file ID (the part after /file/d/ in the share link).

export function driveViewUrl(fileId: string) {
  return `https://drive.google.com/file/d/${fileId}/view`;
}

export default function DriveVideo({
  fileId,
  title,
  caption,
}: {
  fileId: string;
  title: string;
  caption?: string;
}) {
  return (
    <figure style={{ margin: "1rem 0 0.5rem" }}>
      <div
        style={{
          position: "relative",
          aspectRatio: "16 / 9",
          borderRadius: "14px",
          overflow: "hidden",
          border: "1px solid var(--rule-strong)",
          backgroundColor: "var(--ground-2)",
        }}
      >
        <iframe
          src={`https://drive.google.com/file/d/${fileId}/preview`}
          title={title}
          allow="autoplay; fullscreen"
          allowFullScreen
          loading="lazy"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
        />
      </div>
      {caption && (
        <figcaption className="eyebrow" style={{ marginTop: "0.6rem", letterSpacing: "0.1em" }}>
          {caption}{" "}
          <a
            href={driveViewUrl(fileId)}
            target="_blank"
            rel="noopener noreferrer"
            className="link-draw"
            style={{ color: "var(--accent)" }}
          >
            Open in Drive ↗︎
          </a>
        </figcaption>
      )}
    </figure>
  );
}
