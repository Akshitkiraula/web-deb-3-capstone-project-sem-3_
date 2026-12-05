// Lightweight inline SVG data-URI fallback for hardware product & avatar imagery (zero external network or binary bloat)
export const HARDWARE_FALLBACK_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450" fill="none">
      <rect width="600" height="450" fill="#11131B"/>
      <defs>
        <radialGradient id="g" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FF5C28" stop-opacity="0.22"/>
          <stop offset="55%" stop-color="#22D3EE" stop-opacity="0.08"/>
          <stop offset="100%" stop-color="#11131B" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="600" height="450" fill="url(#g)"/>
      <path d="M0 75H600M0 150H600M0 225H600M0 300H600M0 375H600M100 0V450M200 0V450M300 0V450M400 0V450M500 0V450" stroke="rgba(255,255,255,0.04)" stroke-width="1"/>
      <rect x="210" y="135" width="180" height="140" rx="12" fill="#161923" stroke="rgba(255,255,255,0.16)" stroke-width="1.5"/>
      <circle cx="300" cy="205" r="38" fill="#090A0E" stroke="#FF5C28" stroke-width="2"/>
      <circle cx="300" cy="205" r="14" fill="#22D3EE" fill-opacity="0.25" stroke="#22D3EE" stroke-width="1.5"/>
      <path d="M235 160H265M335 160H365M235 250H265M335 250H365" stroke="rgba(255,255,255,0.2)" stroke-width="2" stroke-linecap="round"/>
      <text x="300" y="318" text-anchor="middle" fill="#A6ADBE" font-family="monospace" font-size="13" letter-spacing="3">NEXUSMART // HARDWARE STUDIO</text>
    </svg>`
  );

export const AVATAR_FALLBACK_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" fill="none">
      <rect width="80" height="80" rx="40" fill="#1F2433"/>
      <circle cx="40" cy="31" r="13" fill="#FF5C28" fill-opacity="0.25" stroke="#FF5C28" stroke-width="2"/>
      <path d="M18 66C20 53 29 48 40 48C51 48 60 53 62 66" stroke="#22D3EE" stroke-width="2" stroke-linecap="round"/>
    </svg>`
  );
