import { useState } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { OFFICE_INFO } from '../data/office';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

interface OfficeMarkerProps {
  position: { lat: number; lng: number };
}

function OfficeMarker({ position }: OfficeMarkerProps) {
  const [infoOpen, setInfoOpen] = useState(false);
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={position}
        title={OFFICE_INFO.fullName}
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin
          background="#D4A843"
          borderColor="#8C641E"
          glyphColor="#080808"
          scale={1.15}
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={270}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-left font-sans text-[#101012]">
            <p className="text-sm font-semibold">{OFFICE_INFO.fullName}</p>
            <p className="mt-1 text-xs leading-relaxed text-[#3F3B34]">
              {OFFICE_INFO.fullAddress}
            </p>
            <a
              href={OFFICE_INFO.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#8C641E] underline underline-offset-2 hover:text-[#5E4212]"
            >
              <span>Como chegar</span>
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

interface OfficeMapProps {
  quotaExceeded?: boolean;
}

export default function OfficeMap({ quotaExceeded = false }: OfficeMapProps) {
  const position = OFFICE_INFO.coordinates;
  const canRenderInteractiveMap = Boolean(MAPS_API_KEY) && !quotaExceeded;

  return (
    <div className="mt-14 border border-bronze/35 bg-charcoal">
      {/* Cabeçalho do bloco de localização */}
      <div className="flex flex-col justify-between gap-4 border-b border-bronze/25 px-6 py-5 sm:flex-row sm:items-center sm:px-8">
        <div className="flex items-start gap-3.5">
          <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
          <div>
            <h3 className="font-display text-2xl font-semibold leading-tight text-ivory">
              Localização do Escritório
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-warm-gray sm:text-sm">
              {OFFICE_INFO.fullAddress}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={OFFICE_INFO.mapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold-primary inline-flex min-h-[42px] items-center gap-2 rounded-sm px-4 py-2 text-xs font-semibold whitespace-nowrap"
          >
            <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Traçar rota</span>
          </a>
          <a
            href={OFFICE_INFO.mapsSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold-outline inline-flex min-h-[42px] items-center gap-2 rounded-sm px-4 py-2 text-xs font-medium whitespace-nowrap"
          >
            <span>Abrir no Google Maps</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Área do mapa interativo com altura explícita */}
      <div className="relative h-[340px] w-full overflow-hidden bg-[#121212] sm:h-[390px]">
        {canRenderInteractiveMap && MAPS_API_KEY ? (
          <APIProvider apiKey={MAPS_API_KEY} libraries={['marker']} language="pt-BR" region="BR">
            <GoogleMap
              mapId="DEMO_MAP_ID"
              colorScheme="DARK"
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              defaultCenter={position}
              defaultZoom={17}
              gestureHandling="cooperative"
              streetViewControl={false}
              mapTypeControl={false}
              fullscreenControl
              zoomControl
              className="h-full w-full"
            >
              <OfficeMarker position={position} />
            </GoogleMap>
          </APIProvider>
        ) : (
          <iframe
            src={OFFICE_INFO.mapsEmbedUrl}
            title={`Mapa de localização — ${OFFICE_INFO.fullName}`}
            className="h-full w-full border-0 [filter:invert(92%)_hue-rotate(180deg)_brightness(0.92)_contrast(0.95)_saturate(0.7)]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        )}
      </div>

      {/* Rodapé discreto de coordenadas */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-bronze/20 bg-obsidian-soft/60 px-6 py-3 text-[11px] text-warm-gray sm:px-8">
        <span>Nazaré · Belém - PA</span>
        <span className="tabular-figures">
          {position.lat.toFixed(4)}° S, {Math.abs(position.lng).toFixed(4)}° O
        </span>
      </div>
    </div>
  );
}
