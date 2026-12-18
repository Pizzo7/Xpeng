"use client";

import { TiltCard } from "@/components/motion";
import type { Showroom } from "@/lib/types";
import { telHref } from "@/lib/format";
import { MapPlaceholder } from "@/components/showrooms/MapPlaceholder";

interface ShowroomCardProps {
  showroom: Showroom;
}

export function ShowroomCard({ showroom }: ShowroomCardProps) {
  return (
    <TiltCard
      as="article"
      className="overflow-hidden border border-transparent bg-ink-soft transition-colors hover:border-mist"
    >
      <MapPlaceholder
        mapUrl={showroom.mapUrl}
        label={showroom.name}
        lat={showroom.lat}
        lng={showroom.lng}
      />
      <div className="space-y-3 p-6">
        <p className="text-xs uppercase tracking-brand text-mist">
          {showroom.city}
        </p>
        <h2 className="font-display text-2xl text-mist">{showroom.name}</h2>
        <p className="text-sm text-mist-dim">{showroom.address}</p>
        <p className="text-sm text-mist-dim">
          <a href={telHref(showroom.phone)} className="hover:text-mist">
            {showroom.phone}
          </a>
        </p>
        <p className="text-sm text-mist-dim">{showroom.hours}</p>
      </div>
    </TiltCard>
  );
}
