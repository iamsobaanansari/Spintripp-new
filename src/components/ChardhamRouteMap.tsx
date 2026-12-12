import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowUpRight } from 'lucide-react';

interface RouteStop {
  id: string;
  label: string;
  day: string;
  altitude: string;
  note: string;
  x: number;
  y: number;
  isDham?: boolean;
  destinationPath?: string;
}

const ROUTE_STOPS: RouteStop[] = [
  {
    id: 'delhi',
    label: 'New Delhi',
    day: 'Day 1 & 12',
    altitude: '216 m',
    note: 'Expressway pickup from Airport, Railway Station, or home to begin the circuit.',
    x: 68,
    y: 280,
  },
  {
    id: 'haridwar',
    label: 'Haridwar / Rishikesh',
    day: 'Day 1 & 11',
    altitude: '314 m',
    note: 'Evening Ganga Aarti at Har Ki Pauri and biometric Yatra registration verification.',
    x: 195,
    y: 250,
  },
  {
    id: 'yamunotri',
    label: 'Yamunotri Dham',
    day: 'Day 3',
    altitude: '3,293 m',
    note: 'First sacred Dham. 6 km paved path from Janki Chatti (walk, pony, or palki) & Surya Kund.',
    x: 245,
    y: 108,
    isDham: true,
    destinationPath: '/destinations/yamunotri',
  },
  {
    id: 'gangotri',
    label: 'Gangotri Dham',
    day: 'Day 5',
    altitude: '3,100 m',
    note: 'Second sacred Dham via Uttarkashi & Harsil Valley. Direct road-head temple darshan.',
    x: 415,
    y: 78,
    isDham: true,
    destinationPath: '/destinations/gangotri',
  },
  {
    id: 'kedarnath',
    label: 'Kedarnath Dham',
    day: 'Day 7–8',
    altitude: '3,583 m',
    note: 'Third sacred Dham & Jyotirlinga via Guptkashi. 16 km trek or 8-minute helicopter shuttle.',
    x: 590,
    y: 112,
    isDham: true,
    destinationPath: '/destinations/kedarnath',
  },
  {
    id: 'badrinath',
    label: 'Badrinath & Mana',
    day: 'Day 9–10',
    altitude: '3,133 m',
    note: 'Fourth sacred Dham via Joshimath. Zero trek, Tapt Kund hot springs & Mana Village.',
    x: 760,
    y: 96,
    isDham: true,
    destinationPath: '/destinations/badrinath',
  },
  {
    id: 'devprayag',
    label: 'Devprayag Sangam',
    day: 'Day 11',
    altitude: '830 m',
    note: 'Scenic return along Panch Prayag where Alaknanda and Bhagirathi unite as the Ganga.',
    x: 510,
    y: 235,
  },
];

export function ChardhamRouteMap() {
  const [activeStop, setActiveStop] = useState<RouteStop>(ROUTE_STOPS[4]); // Default to Kedarnath

  return (
    <section
      aria-labelledby="chardham-route-map"
      className="bg-white rounded-2xl shadow-[0_8px_30px_rgba(42,3,56,0.06)] p-6 sm:p-8"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#9A7A16] mb-1">
            Traditional West-to-East Parikrama
          </p>
          <h3 id="chardham-route-map" className="font-display text-2xl sm:text-3xl font-semibold text-[#241529]">
            12-Day Chardham Yatra Route Map
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-[#6B5F73]">
          Select any stop along the Himalayan circuit to inspect altitude and day highlights.
        </p>
      </div>

      <div className="rounded-xl bg-[#FAF6FB] p-4 sm:p-6 overflow-x-auto">
        <svg
          viewBox="0 0 860 335"
          className="w-full min-w-[600px] h-auto"
          role="img"
          aria-label="Chardham Yatra west-to-east route map from New Delhi and Haridwar through Yamunotri, Gangotri, Kedarnath, Badrinath, and Devprayag"
        >
          {/* Subtle Himalayan ridgeline silhouettes */}
          <path
            d="M0 175 L120 115 L205 148 L315 58 L415 110 L515 44 L615 102 L725 40 L860 128 L860 335 L0 335 Z"
            fill="#F1E7F5"
            opacity="0.7"
          />
          <path
            d="M0 225 L150 165 L275 195 L395 130 L520 178 L655 125 L790 165 L860 150 L860 335 L0 335 Z"
            fill="#E7D7EE"
            opacity="0.45"
          />

          {/* Outbound parikrama path */}
          <path
            d="M68 280 C125 272, 155 262, 195 250 C225 215, 222 155, 245 108 C300 72, 355 76, 415 78 C478 82, 535 120, 590 112 C652 104, 700 84, 760 96"
            fill="none"
            stroke="#580869"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Return scenic Panch Prayag path */}
          <path
            d="M760 96 C755 182, 625 220, 510 235 C395 250, 290 258, 195 250"
            fill="none"
            stroke="#C9A227"
            strokeWidth="2.5"
            strokeDasharray="6 6"
            strokeLinecap="round"
          />

          {/* Stop Markers */}
          {ROUTE_STOPS.map((stop) => {
            const isSelected = activeStop.id === stop.id;
            return (
              <g
                key={stop.id}
                transform={`translate(${stop.x}, ${stop.y})`}
                onClick={() => setActiveStop(stop)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveStop(stop);
                  }
                }}
                aria-label={`${stop.label}, ${stop.day}, altitude ${stop.altitude}`}
              >
                {isSelected && (
                  <circle
                    r={stop.isDham ? 18 : 14}
                    fill={stop.isDham ? '#C9A227' : '#580869'}
                    opacity="0.22"
                  />
                )}
                <circle
                  r={stop.isDham ? 10 : 7}
                  fill={stop.isDham ? '#C9A227' : '#580869'}
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                />
                <text
                  y={stop.isDham ? -18 : 24}
                  textAnchor="middle"
                  className="fill-[#241529] text-[12px] font-semibold"
                  style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                >
                  {stop.label}
                </text>
                <text
                  y={stop.isDham ? -4 : 38}
                  textAnchor="middle"
                  className="fill-[#6B5F73] text-[10px]"
                  style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                >
                  {stop.altitude}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected Stop Inspector */}
      <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-[#241529]/10">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B5F73] tabular-nums">
            <span className="inline-flex items-center gap-1 font-semibold text-[#580869]">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              {activeStop.label}
            </span>
            <span aria-hidden="true">·</span>
            <span>{activeStop.day}</span>
            <span aria-hidden="true">·</span>
            <span>Elevation {activeStop.altitude}</span>
          </div>
          <p className="text-sm text-[#241529] leading-relaxed max-w-2xl">{activeStop.note}</p>
        </div>

        {activeStop.destinationPath && (
          <Link
            to={activeStop.destinationPath}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#580869] hover:text-[#2A0338] whitespace-nowrap shrink-0"
          >
            Read {activeStop.label.replace(' & Mana', '').replace(' Dham', '')} Guide
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        )}
      </div>
    </section>
  );
}
