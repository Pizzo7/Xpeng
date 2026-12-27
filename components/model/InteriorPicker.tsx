"use client";

import Image from "next/image";
import { useState } from "react";
import { Swatches } from "@/components/model/Swatches";
import { modelImage, type Swatch } from "@/lib/pages";

/** The cabin in each interior colour. */
export function InteriorPicker({ id, name, options }: { id: string; name: string; options: Swatch[] }) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-[#f0efec] sm:aspect-[2/1] sm:max-h-[72vh] sm:w-full">
        {options.map((option, index) => (
          <Image
            key={option.name}
            src={modelImage(id, option.image)}
            alt={index === active ? `${name} interior in ${option.name}` : ""}
            aria-hidden={index !== active}
            fill
            quality={85}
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
