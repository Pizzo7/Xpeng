"use client";

import Photo from "@/components/ui/Photo";
import { useState } from "react";
import { Swatches } from "@/components/model/Swatches";
import { imageUrl } from "@/lib/media";
import type { Swatch } from "@/lib/types";

/** The cabin in each interior colour. */
export function InteriorPicker({ id, name, options }: { id: string; name: string; options: Swatch[] }) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-panel sm:aspect-[2/1] sm:max-h-[72vh] sm:w-full">
        {options.map((option, index) => (
          <Photo
            key={option.name}
            src={imageUrl(option.image, id)}
            alt={index === active ? `${name} interior in ${option.name}` : ""}
            aria-hidden={index !== active}
            fill
            sizes="(min-width: 1360px) 1280px, 130vw"
            className={`object-cover transition-opacity duration-500 ${index === active ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>
      <div className="mt-4">
        <Swatches label={`${name} interior colours`} options={options} active={active} onChange={setActive} />
      </div>
    </div>
  );
}
