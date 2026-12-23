import { useId, useState, type ReactNode } from 'react';
import type { MediaInspection } from '../../content/inspections';
import type { MediaAsset } from '../domains/contracts';
import { ResponsiveMedia } from './ResponsiveMedia';
import './InspectionImage.css';

type Props = {
  media: MediaAsset;
  inspection: MediaInspection;
  sizes: string;
  children?: ReactNode;
};

export function InspectionImage(props: Props) {
  return <InspectionImageContent key={props.media.id} {...props} />;
}

function InspectionImageContent({ media, inspection, sizes, children }: Props) {
  const id = useId();
  const [selectedId, setSelectedId] = useState<string>();
  const selected = inspection.details.find((detail) => detail.id === selectedId);
  const region = selected?.region;

  return <div className="inspection-image">
    <div className="inspection-image__canvas">
      <ResponsiveMedia media={media} alt={media.alt} sizes={sizes} loading="eager" />
      {region && <span
        className="inspection-image__ring"
        aria-hidden="true"
        style={{
          left: `${region.left * 100}%`,
          top: `${region.top * 100}%`,
          width: `${region.width * 100}%`,
          height: `${region.height * 100}%`,
          rotate: region.rotation === undefined ? undefined : `${region.rotation}deg`,
        }}
      />}
    </div>
    <div className="inspection-image__bar">
      <div className="inspection-image__actions">
        <div className="inspection-image__details" role="group" aria-label="Look closer">
          {inspection.details.map((detail) => <button
            key={detail.id}
            type="button"
            aria-pressed={detail.id === selectedId}
            aria-controls={id}
            onClick={() => setSelectedId(detail.id === selectedId ? undefined : detail.id)}
          >{detail.label}</button>)}
        </div>
        {children}
      </div>
      <p id={id} className="inspection-image__description" aria-live="polite" aria-atomic="true">{selected?.description}</p>
    </div>
  </div>;
}
