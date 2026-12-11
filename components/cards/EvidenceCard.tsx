import type { ReactNode } from "react";

export function EvidenceCard({
  as: Card = "article",
  id,
  media,
  children,
  details,
  document = false,
}: {
  as?: "article" | "figure";
  id?: string;
  media?: ReactNode;
  children: ReactNode;
  details?: ReactNode;
  document?: boolean;
}) {
  const Body = Card === "figure" ? "figcaption" : "div";

  return (
    <Card id={id} className="min-w-0 scroll-mt-28 overflow-hidden rounded-xl border border-line bg-white">
      {document ? (
        <div className="p-4 sm:p-5">
          <div className="grid grid-cols-[5rem_minmax(0,1fr)] items-start gap-4 sm:grid-cols-[8rem_minmax(0,1fr)]">
            {media}
            {children}
          </div>
          {details && <div className="mt-4 border-t border-line pt-3">{details}</div>}
        </div>
      ) : (
        <>
          {media && <div className="border-b border-line bg-canvas">{media}</div>}
          <Body className="p-4 sm:p-5">{children}</Body>
        </>
      )}
    </Card>
  );
}
