type ImageRegion = {
  // Fractions of the full, uncropped image.
  left: number;
  top: number;
  width: number;
  height: number;
  rotation?: number;
};

type InspectionDetail = {
  id: string;
  label: string;
  description: string;
  region: ImageRegion;
};

export type MediaInspection = {
  details: readonly [InspectionDetail, ...InspectionDetail[]];
};

// An accurate image credit is independent of whether a highlight helps.
export const evidenceHeadings: Readonly<Partial<Record<string, string>>> = {
  'media.humans.jebel-irhoud-cranium': 'Scientific reconstruction',
  'media.diplomacy.simbel': 'Object photograph',
};

const inspections: Readonly<Partial<Record<string, MediaInspection>>> = {
  'media.diplomacy.simbel': {
    details: [
      {
        id: 'wheel',
        label: 'Find the wheel',
        description: 'The spoked wheel is at the lower right. Look above it. Ramesses is the only rider the carving shows.',
        region: { left: 0.775, top: 0.644, width: 0.221, height: 0.352 },
      },
      {
        id: 'hands',
        label: 'See his hands',
        description: 'His outstretched hand holds the bow. His hand beside his face pulls the string. Who is holding the reins?',
        region: { left: 0.551, top: 0.151, width: 0.33, height: 0.115, rotation: -10 },
      },
    ],
  },
};

export function inspectionForMedia(mediaId: string): MediaInspection | undefined {
  return Object.hasOwn(inspections, mediaId) ? inspections[mediaId] : undefined;
}
