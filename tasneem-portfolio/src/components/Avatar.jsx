import { useState } from "react";
import { site } from "../data/content.js";

// Shows public/profile.jpg if it exists; otherwise shows initials.
export default function Avatar() {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(site.profileImage) && !failed;

  return (
    <div className="h-28 w-28 shrink-0 overflow-hidden rounded-2xl border border-line bg-accent-soft sm:h-40 sm:w-40">
      {showImage ? (
        <img
          src={site.profileImage}
          alt={`Portrait of ${site.name}`}
          width="160"
          height="160"
          className="h-full w-full object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <div
          role="img"
          aria-label={`${site.name} (initials)`}
          className="flex h-full w-full items-center justify-center font-serif text-4xl text-accent sm:text-6xl"
        >
          {site.initials}
        </div>
      )}
    </div>
  );
}
