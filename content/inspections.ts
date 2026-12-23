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
  depictionHeading?: string;
  details: readonly [InspectionDetail, ...InspectionDetail[]];
};

const inspections: Readonly<Partial<Record<string, MediaInspection>>> = {
  'media.diplomacy.simbel': {
    depictionHeading: 'Object photograph',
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
  'media.humans.jebel-irhoud-cranium': {
    depictionHeading: 'Scientific reconstruction',
    details: [
      {
        id: 'face',
        label: 'Find the face',
        description: 'In the left view, the small, flat face sits beneath the brow, above the teeth.',
        region: { left: 0.051, top: 0.24, width: 0.22, height: 0.547 },
      },
      {
        id: 'braincase',
        label: 'See the braincase',
        description: 'In the right view, the blue shape traces the space inside the skull. Notice how far that space stretches back.',
        region: { left: 0.548, top: 0.025, width: 0.403, height: 0.58, rotation: 12 },
      },
    ],
  },
};

export function inspectionForMedia(mediaId: string): MediaInspection | undefined {
  return Object.hasOwn(inspections, mediaId) ? inspections[mediaId] : undefined;
}
