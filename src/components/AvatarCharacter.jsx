import React, { useState, useEffect } from "react";
import {
  BG_STYLES,
  DEFAULT_AVATAR_CONFIG,
  PANTS_STYLES,
  SHOE_STYLES
} from "../data/avatarItems";
import { getStudentAvatarConfig, AVATAR_UPDATED_EVENT } from "../utils/avatarStorage";

/**
 * Ilustrasi Baju / Atasan (dipakai di karakter penuh & thumbnail kartu toko)
 */
export function OutfitArtwork({ outfitStyle, outfitColor = "#2E7D32", skinTone = "#E0A87E", showHands = true }) {
  const renderSleevesAndHands = (sleeveColor, cuffColor = null) => (
    <g>
      <path d="M35 72 L24 91 L33 95 L41 79 Z" fill={sleeveColor} stroke="#0F172A" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M85 72 L96 91 L87 95 L79 79 Z" fill={sleeveColor} stroke="#0F172A" strokeWidth="1.6" strokeLinejoin="round" />
      {cuffColor && (
        <>
          <rect x="23" y="88" width="10" height="4" rx="2" transform="rotate(24 28 90)" fill={cuffColor} />
          <rect x="87" y="88" width="10" height="4" rx="2" transform="rotate(-24 92 90)" fill={cuffColor} />
        </>
      )}
      {showHands && (
        <>
          <circle cx="27" cy="95" r="4.2" fill={skinTone} stroke="#0F172A" strokeWidth="1.4" />
          <circle cx="93" cy="95" r="4.2" fill={skinTone} stroke="#0F172A" strokeWidth="1.4" />
        </>
      )}
    </g>
  );

  switch (outfitStyle) {
    case "hoodie_green": {
      const col = "#166534";
      return (
        <g>
          {renderSleevesAndHands(col, "#14532D")}
          <path d="M37 70 Q60 66 83 70 L86 101 Q60 104 34 101 Z" fill={col} stroke="#0F172A" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M40 70 Q60 80 80 70" fill="none" stroke="#86EFAC" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="55" y1="75" x2="54" y2="87" stroke="#F8FAFC" strokeWidth="2" strokeLinecap="round" />
          <line x1="65" y1="75" x2="66" y2="87" stroke="#F8FAFC" strokeWidth="2" strokeLinecap="round" />
          <path d="M45 89 L75 89 L78 99 L42 99 Z" fill="#14532D" />
        </g>
      );
    }

    case "puffer_orange": {
      const col = "#F97316";
      return (
        <g>
          {renderSleevesAndHands(col, "#C2410C")}
          <path d="M36 70 Q60 66 84 70 L87 101 Q60 104 33 101 Z" fill={col} stroke="#0F172A" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M42 68 Q60 76 78 68" fill="#EA580C" stroke="#0F172A" strokeWidth="1.4" />
          <line x1="36" y1="79" x2="84" y2="79" stroke="#C2410C" strokeWidth="1.6" />
          <line x1="35" y1="88" x2="85" y2="88" stroke="#C2410C" strokeWidth="1.6" />
          <line x1="60" y1="71" x2="60" y2="102" stroke="#9A3412" strokeWidth="2" />
        </g>
      );
    }

    case "tropical_shirt": {
      const col = "#0F172A";
      return (
        <g>
          {renderSleevesAndHands(col)}
          <path d="M37 70 Q60 67 83 70 L85 101 Q60 103 35 101 Z" fill={col} stroke="#0F172A" strokeWidth="1.8" />
          <circle cx="48" cy="80" r="5" fill="#EF4444" />
          <circle cx="48" cy="80" r="1.8" fill="#FDE047" />
          <circle cx="71" cy="82" r="5.5" fill="#FACC15" />
          <circle cx="71" cy="82" r="2" fill="#EF4444" />
          <circle cx="58" cy="93" r="4.5" fill="#22C55E" />
          <circle cx="44" cy="94" r="3.5" fill="#FACC15" />
          <circle cx="74" cy="95" r="3.5" fill="#EF4444" />
        </g>
      );
    }

    case "brown_floral_dress": {
      const col = "#78350F";
      return (
        <g>
          {renderSleevesAndHands(col)}
          <path d="M38 70 Q60 67 82 70 L90 106 Q60 109 30 106 Z" fill={col} stroke="#0F172A" strokeWidth="1.8" />
          <path d="M46 70 Q53 77 60 72 Q67 77 74 70" fill="#FEF3C7" stroke="#0F172A" strokeWidth="1.2" />
          <circle cx="46" cy="85" r="3.2" fill="#D97706" opacity="0.85" />
          <circle cx="70" cy="84" r="3.2" fill="#D97706" opacity="0.85" />
          <circle cx="58" cy="96" r="3.5" fill="#F59E0B" opacity="0.85" />
          <circle cx="42" cy="99" r="2.8" fill="#D97706" opacity="0.85" />
          <circle cx="75" cy="98" r="2.8" fill="#D97706" opacity="0.85" />
        </g>
      );
    }

    case "cloud_cloak": {
      const col = "#111827";
      return (
        <g>
          {renderSleevesAndHands(col, "#DC2626")}
          <path d="M36 70 Q60 66 84 70 L88 104 Q60 106 32 104 Z" fill={col} stroke="#0F172A" strokeWidth="1.8" />
          <path d="M43 68 L60 76 L77 68 L74 75 L46 75 Z" fill="#DC2626" />
          <ellipse cx="47" cy="84" rx="6" ry="3.5" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1" />
          <ellipse cx="71" cy="93" rx="6.5" ry="3.8" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1" />
          <line x1="60" y1="75" x2="60" y2="104" stroke="#374151" strokeWidth="1.5" />
        </g>
      );
    }

    case "batik_nusantara": {
      const col = "#9A3412";
      return (
        <g>
          {renderSleevesAndHands(col)}
          <path d="M37 70 Q60 67 83 70 L85 102 Q60 104 35 102 Z" fill={col} stroke="#0F172A" strokeWidth="1.8" />
          <path d="M36 82 L84 82" stroke="#FBBF24" strokeWidth="2.5" strokeDasharray="4 3" />
          <path d="M35 93 L85 93" stroke="#FDE047" strokeWidth="2.5" strokeDasharray="3 3" />
          <polygon points="60,73 65,78 60,83 55,78" fill="#FBBF24" />
          <polygon points="46,85 50,89 46,93 42,89" fill="#FDE68A" />
          <polygon points="74,85 78,89 74,93 70,89" fill="#FDE68A" />
        </g>
      );
    }

    case "varsity_jacket": {
      return (
        <g>
          {renderSleevesAndHands("#F8FAFC", "#DC2626")}
          <path d="M37 70 Q60 67 83 70 L85 101 Q60 103 35 101 Z" fill="#DC2626" stroke="#0F172A" strokeWidth="1.8" />
          <line x1="60" y1="71" x2="60" y2="102" stroke="#FFFFFF" strokeWidth="2" />
          <rect x="43" y="78" width="9" height="9" rx="2" fill="#FFFFFF" />
          <text x="47.5" y="85.5" textAnchor="middle" fontSize="7" fontWeight="900" fill="#DC2626">S</text>
        </g>
      );
    }

    case "rainbow_sweater": {
      return (
        <g>
          {renderSleevesAndHands("#3B82F6", "#1D4ED8")}
          <path d="M37 70 Q60 67 83 70 L85 101 Q60 103 35 101 Z" fill="#EC4899" stroke="#0F172A" strokeWidth="1.8" />
          <rect x="36" y="78" width="48" height="6" fill="#FACC15" />
          <rect x="35" y="84" width="50" height="6" fill="#22C55E" />
          <rect x="35" y="90" width="50" height="6" fill="#3B82F6" />
        </g>
      );
    }

    case "jersey_persib": {
      return (
        <g>
          {renderSleevesAndHands("#1D4ED8", "#FFFFFF")}
          <path d="M37 70 Q60 67 83 70 L85 101 Q60 103 35 101 Z" fill="#1D4ED8" stroke="#0F172A" strokeWidth="1.8" />
          {/* White V-collar */}
          <path d="M49 70 L60 79 L71 70" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinejoin="round" />
          {/* Subtle darker blue vertical stripes */}
          <rect x="44" y="71" width="5" height="30" fill="#1E40AF" opacity="0.55" />
          <rect x="71" y="71" width="5" height="30" fill="#1E40AF" opacity="0.55" />
          {/* Crest */}
          <circle cx="69" cy="80" r="3.8" fill="#FBBF24" stroke="#FFFFFF" strokeWidth="1.1" />
          {/* Jersey number/band */}
          <rect x="44" y="88" width="32" height="6" rx="2" fill="#FFFFFF" opacity="0.9" />
        </g>
      );
    }

    case "jersey_mu": {
      return (
        <g>
          {renderSleevesAndHands("#DC2626", "#111827")}
          <path d="M37 70 Q60 67 83 70 L85 101 Q60 103 35 101 Z" fill="#DC2626" stroke="#0F172A" strokeWidth="1.8" />
          {/* Black & White Collar */}
          <path d="M48 70 L60 79 L72 70" fill="none" stroke="#111827" strokeWidth="3" strokeLinejoin="round" />
          <path d="M50 70 L60 77.5 L70 70" fill="none" stroke="#FFFFFF" strokeWidth="1.2" strokeLinejoin="round" />
          {/* Shoulder Stripes */}
          <line x1="38" y1="71" x2="45" y2="71" stroke="#111827" strokeWidth="2.2" />
          <line x1="75" y1="71" x2="82" y2="71" stroke="#111827" strokeWidth="2.2" />
          {/* Crest */}
          <circle cx="69" cy="80" r="3.8" fill="#FBBF24" stroke="#991B1B" strokeWidth="1.1" />
          {/* White Sponsor Band */}
          <rect x="44" y="88" width="32" height="5.5" rx="2" fill="#FFFFFF" opacity="0.92" />
        </g>
      );
    }

    case "lab_coat": {
      return (
        <g>
          {renderSleevesAndHands("#F8FAFC")}
          <path d="M36 70 Q60 67 84 70 L86 104 Q60 106 34 104 Z" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.8" />
          <path d="M51 70 L60 88 L69 70" fill="#38BDF8" />
          <line x1="60" y1="88" x2="60" y2="104" stroke="#CBD5E1" strokeWidth="1.8" />
          <rect x="66" y="85" width="11" height="10" rx="2" fill="#E2E8F0" />
          <rect x="68" y="82" width="3" height="5" fill="#10B981" />
        </g>
      );
    }

    case "school_uniform": {
      return (
        <g>
          {renderSleevesAndHands("#FFFFFF")}
          <path d="M37 70 Q60 67 83 70 L85 101 Q60 103 35 101 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" />
          <path d="M48 70 L60 80 L72 70" fill="none" stroke="#DC2626" strokeWidth="2.5" />
          <polygon points="57,76 63,76 62,96 58,96" fill="#DC2626" />
          <rect x="66" y="82" width="10" height="8" rx="1.5" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1" />
        </g>
      );
    }

    case "overalls": {
      return (
        <g>
          {renderSleevesAndHands("#FEF08A")}
          <path d="M37 70 Q60 67 83 70 L85 101 Q60 103 35 101 Z" fill="#FEF08A" stroke="#0F172A" strokeWidth="1.8" />
          <rect x="42" y="71" width="7" height="30" fill="#1D4ED8" />
          <rect x="71" y="71" width="7" height="30" fill="#1D4ED8" />
          <rect x="42" y="84" width="36" height="18" fill="#1E40AF" />
          <circle cx="45.5" cy="86" r="2" fill="#FBBF24" />
          <circle cx="74.5" cy="86" r="2" fill="#FBBF24" />
        </g>
      );
    }

    case "leaf_jacket": {
      return (
        <g>
          {renderSleevesAndHands("#15803D", "#166534")}
          <path d="M36 70 Q60 67 84 70 L86 102 Q60 104 34 102 Z" fill="#15803D" stroke="#0F172A" strokeWidth="1.8" />
          <path d="M51 70 L56 102 L64 102 L69 70" fill="#DCFCE7" />
          <path d="M70 84 Q78 78 78 88 Q70 92 70 84 Z" fill="#4ADE80" />
        </g>
      );
    }

    case "energy_vest": {
      return (
        <g>
          {renderSleevesAndHands("#1E293B")}
          <path d="M37 70 Q60 67 83 70 L85 101 Q60 103 35 101 Z" fill="#F59E0B" stroke="#0F172A" strokeWidth="1.8" />
          <polygon points="62,76 54,88 59,88 57,98 67,85 61,85" fill="#FEF08A" stroke="#92400E" strokeWidth="1" />
        </g>
      );
    }

    case "eagle_cape": {
      return (
        <g>
          <path d="M32 72 L22 108 L98 108 L88 72 Z" fill="#7F1D1D" />
          {renderSleevesAndHands("#B45309")}
          <path d="M37 70 Q60 67 83 70 L85 101 Q60 103 35 101 Z" fill="#B45309" stroke="#0F172A" strokeWidth="1.8" />
          <path d="M44 70 L60 80 L76 70" fill="#FDE68A" />
          <circle cx="43" cy="75" r="3" fill="#F59E0B" />
          <circle cx="77" cy="75" r="3" fill="#F59E0B" />
        </g>
      );
    }

    case "eco_ranger": {
      return (
        <g>
          {renderSleevesAndHands("#0F766E", "#14B8A6")}
          <path d="M36 70 Q60 67 84 70 L86 102 Q60 104 34 102 Z" fill="#0F766E" stroke="#0F172A" strokeWidth="1.8" />
          <line x1="36" y1="84" x2="84" y2="84" stroke="#99F6E4" strokeWidth="2.5" />
          <rect x="52" y="77" width="16" height="13" rx="3" fill="#14B8A6" stroke="#FFFFFF" strokeWidth="1.5" />
        </g>
      );
    }

    case "master_suit": {
      return (
        <g>
          {renderSleevesAndHands("#4C1D95", "#FBBF24")}
          <path d="M35 70 Q60 66 85 70 L87 103 Q60 105 33 103 Z" fill="#4C1D95" stroke="#0F172A" strokeWidth="1.8" />
          <path d="M38 72 L60 88 L82 72" fill="none" stroke="#FBBF24" strokeWidth="3.2" />
          <polygon points="60,82 65,90 60,98 55,90" fill="#FDE047" />
        </g>
      );
    }

    case "astro_suit": {
      return (
        <g>
          {renderSleevesAndHands("#E2E8F0", "#0284C7")}
          <path d="M36 70 Q60 67 84 70 L86 102 Q60 104 34 102 Z" fill="#F1F5F9" stroke="#0F172A" strokeWidth="1.8" />
          <rect x="49" y="77" width="22" height="14" rx="3" fill="#0284C7" />
          <circle cx="55" cy="84" r="2.2" fill="#FACC15" />
          <circle cx="65" cy="84" r="2.2" fill="#4ADE80" />
          <line x1="35" y1="95" x2="85" y2="95" stroke="#EF4444" strokeWidth="2.5" />
        </g>
      );
    }

    case "tshirt":
    default: {
      return (
        <g>
          {renderSleevesAndHands(outfitColor)}
          <path d="M37 70 Q60 67 83 70 L85 101 Q60 103 35 101 Z" fill={outfitColor} stroke="#0F172A" strokeWidth="1.8" />
          <path d="M49 70 Q60 78 71 70" fill="none" stroke="#FFFFFF" strokeWidth="2.2" opacity="0.75" />
          <circle cx="60" cy="87" r="4" fill="#FFFFFF" opacity="0.25" />
        </g>
      );
    }
  }
}

/**
 * Ilustrasi Celana / Rok
 */
export function PantsArtwork({ pantsObj, skinTone = "#E0A87E" }) {
  const { color, type } = pantsObj;
  if (type === "skirt") {
    return (
      <g>
        {/* Legs */}
        <rect x="41" y="111" width="11" height="14" fill={skinTone} stroke="#0F172A" strokeWidth="1.4" />
        <rect x="68" y="111" width="11" height="14" fill={skinTone} stroke="#0F172A" strokeWidth="1.4" />
        {/* Pleated Skirt */}
        <path d="M37 98 L83 98 L89 115 Q60 118 31 115 Z" fill={color} stroke="#0F172A" strokeWidth="1.8" strokeLinejoin="round" />
        <line x1="48" y1="99" x2="46" y2="115" stroke="#7F1D1D" strokeWidth="1.4" />
        <line x1="60" y1="99" x2="60" y2="116" stroke="#7F1D1D" strokeWidth="1.4" />
        <line x1="72" y1="99" x2="74" y2="115" stroke="#7F1D1D" strokeWidth="1.4" />
      </g>
    );
  }

  if (type === "shorts") {
    return (
      <g>
        <rect x="41" y="113" width="11" height="12" fill={skinTone} stroke="#0F172A" strokeWidth="1.4" />
        <rect x="68" y="113" width="11" height="12" fill={skinTone} stroke="#0F172A" strokeWidth="1.4" />
        <path d="M38 98 L82 98 L83 114 L65 114 L63 107 L57 107 L55 114 L37 114 Z" fill={color} stroke="#0F172A" strokeWidth="1.8" strokeLinejoin="round" />
      </g>
    );
  }

  return (
    <g>
      <path d="M38 98 L82 98 L82 124 L65 124 L63 108 L57 108 L55 124 L38 124 Z" fill={color} stroke="#0F172A" strokeWidth="1.8" strokeLinejoin="round" />
      {type === "cargo" && (
        <>
          <rect x="38" y="106" width="6" height="8" rx="1" fill="rgba(255,255,255,0.16)" stroke="#0F172A" strokeWidth="1" />
          <rect x="76" y="106" width="6" height="8" rx="1" fill="rgba(255,255,255,0.16)" stroke="#0F172A" strokeWidth="1" />
        </>
      )}
      {type === "jogger" && (
        <>
          <rect x="38" y="119" width="17" height="4" fill="#CBD5E1" />
          <rect x="65" y="119" width="17" height="4" fill="#CBD5E1" />
        </>
      )}
      {type === "batik" && (
        <>
          <polygon points="46,106 49,110 46,114 43,110" fill="#FBBF24" />
          <polygon points="74,106 77,110 74,114 71,110" fill="#FBBF24" />
        </>
      )}
      {type === "master" && (
        <>
          <line x1="39.5" y1="100" x2="39.5" y2="123" stroke="#FBBF24" strokeWidth="2.4" />
          <line x1="80.5" y1="100" x2="80.5" y2="123" stroke="#FBBF24" strokeWidth="2.4" />
        </>
      )}
    </g>
  );
}

/**
 * Ilustrasi Topi
 */
export function HatArtwork({ hatStyle }) {
  switch (hatStyle) {
    case "beanie":
      return (
        <g>
          <path d="M32 32 C34 11 86 11 88 32 Z" fill="#1E3A5F" stroke="#0F172A" strokeWidth="1.6" />
          <rect x="31" y="27" width="58" height="8" rx="4" fill="#0F2942" stroke="#0F172A" strokeWidth="1.5" />
        </g>
      );
    case "cap":
      return (
        <g>
          <path d="M32 29 C34 11 86 11 88 29 Z" fill="#2563EB" stroke="#0F172A" strokeWidth="1.6" />
          <path d="M30 29 Q60 25 95 31 Q78 35 30 29 Z" fill="#1D4ED8" stroke="#0F172A" strokeWidth="1.5" />
        </g>
      );
    case "bucket_hat":
      return (
        <g>
          <path d="M35 28 L39 14 Q60 11 81 14 L85 28 Z" fill="#10B981" stroke="#0F172A" strokeWidth="1.5" />
          <path d="M25 32 Q60 24 95 32 Q88 36 60 33 Q32 36 25 32 Z" fill="#059669" stroke="#0F172A" strokeWidth="1.5" />
        </g>
      );
    case "headband":
      return (
        <g>
          <path d="M32 32 Q60 26 88 32 L88 38 Q60 32 32 38 Z" fill="#EF4444" stroke="#0F172A" strokeWidth="1.4" />
          <rect x="52" y="28" width="16" height="7" rx="2" fill="#E2E8F0" stroke="#0F172A" strokeWidth="1.2" />
        </g>
      );
    case "detective_hat":
      return (
        <g>
          <ellipse cx="60" cy="25" rx="34" ry="5.5" fill="#78350F" stroke="#0F172A" strokeWidth="1.5" />
          <path d="M38 24 L44 9 Q60 6 76 9 L82 24 Z" fill="#92400E" stroke="#0F172A" strokeWidth="1.5" />
          <rect x="40" y="19" width="40" height="4" fill="#F59E0B" />
        </g>
      );
    case "caping":
      return (
        <g>
          <polygon points="60,2 20,26 100,26" fill="#EAB308" stroke="#78350F" strokeWidth="1.8" />
          <line x1="60" y1="2" x2="42" y2="26" stroke="#CA8A04" strokeWidth="1.4" />
          <line x1="60" y1="2" x2="78" y2="26" stroke="#CA8A04" strokeWidth="1.4" />
        </g>
      );
    case "sun_visor":
      return (
        <g>
          <path d="M32 27 C40 17 80 17 88 27 Z" fill="#F59E0B" stroke="#0F172A" strokeWidth="1.5" />
          <path d="M29 27 Q60 33 91 27" fill="none" stroke="#D97706" strokeWidth="4.5" strokeLinecap="round" />
        </g>
      );
    case "cowboy_hat":
      return (
        <g>
          <path d="M23 26 Q60 33 97 26 Q86 21 60 23 Q34 21 23 26 Z" fill="#78350F" stroke="#0F172A" strokeWidth="1.5" />
          <path d="M40 24 L45 9 Q60 12 75 9 L80 24 Z" fill="#92400E" stroke="#0F172A" strokeWidth="1.5" />
          <rect x="41" y="20" width="38" height="3.5" fill="#D97706" />
        </g>
      );
    case "ranger_beret":
      return (
        <g>
          <path d="M31 27 C29 9 78 5 89 21 C91 27 72 29 31 27 Z" fill="#047857" stroke="#0F172A" strokeWidth="1.5" />
          <circle cx="52" cy="17" r="3" fill="#FDE047" />
        </g>
      );
    case "eco_crown":
      return (
        <g>
          <polygon points="36,24 40,6 50,16 60,3 70,16 80,6 84,24" fill="#FBBF24" stroke="#78350F" strokeWidth="1.6" />
          <circle cx="60" cy="16" r="3" fill="#10B981" />
        </g>
      );
    default:
      return null;
  }
}

/**
 * Ilustrasi Aksesoris (Kacamata, Kalung, Syal, Kaca Pembesar, Teropong, Medali)
 */
export function AccessoryArtwork({ accessoryStyle }) {
  switch (accessoryStyle) {
    case "glasses":
      return (
        <g stroke="#0F172A" strokeWidth="2" fill="rgba(255,255,255,0.28)">
          <circle cx="49.5" cy="46.5" r="7.5" />
          <circle cx="70.5" cy="46.5" r="7.5" />
          <line x1="57" y1="46.5" x2="63" y2="46.5" />
        </g>
      );
    case "solar_shades":
      return (
        <g>
          <rect x="41" y="40.5" width="17" height="11" rx="3" fill="#0F172A" stroke="#F59E0B" strokeWidth="1.6" />
          <rect x="62" y="40.5" width="17" height="11" rx="3" fill="#0F172A" stroke="#F59E0B" strokeWidth="1.6" />
          <line x1="58" y1="45.5" x2="62" y2="45.5" stroke="#F59E0B" strokeWidth="2" />
        </g>
      );
    case "necklace_gold":
      return (
        <g>
          <path d="M45 69 Q60 80 75 69" fill="none" stroke="#FBBF24" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="60" cy="76" r="3" fill="#FDE047" stroke="#B45309" strokeWidth="1" />
        </g>
      );
    case "necklace_pearl":
      return (
        <g fill="#FFFFFF" stroke="#94A3B8" strokeWidth="0.9">
          <circle cx="47" cy="71" r="2.3" />
          <circle cx="51" cy="74" r="2.3" />
          <circle cx="55.5" cy="76" r="2.3" />
          <circle cx="60" cy="76.5" r="2.5" />
          <circle cx="64.5" cy="76" r="2.3" />
          <circle cx="69" cy="74" r="2.3" />
          <circle cx="73" cy="71" r="2.3" />
        </g>
      );
    case "necklace_leaf":
      return (
        <g>
          <path d="M46 69 Q60 79 74 69" fill="none" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
          <path d="M60 75 Q66 78 63 85 Q57 83 60 75 Z" fill="#22C55E" stroke="#14532D" strokeWidth="1.2" />
        </g>
      );
    case "scarf_red":
      return (
        <g>
          <path d="M41 68 Q60 76 79 68 L77 77 Q60 83 43 77 Z" fill="#DC2626" stroke="#0F172A" strokeWidth="1.4" />
          <path d="M62 74 L70 74 L72 91 L62 89 Z" fill="#B91C1C" stroke="#0F172A" strokeWidth="1.3" />
        </g>
      );
    case "magnifying_glass":
      return (
        <g>
          <line x1="88" y1="84" x2="100" y2="98" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
          <circle cx="84" cy="78" r="9" fill="rgba(186,230,253,0.75)" stroke="#334155" strokeWidth="2.3" />
        </g>
      );
    case "binoculars":
      return (
        <g>
          <rect x="45" y="79" width="10" height="15" rx="3" fill="#1E293B" />
          <rect x="65" y="79" width="10" height="15" rx="3" fill="#1E293B" />
          <rect x="55" y="84" width="10" height="4.5" fill="#475569" />
          <circle cx="50" cy="93" r="3.8" fill="#38BDF8" />
          <circle cx="70" cy="93" r="3.8" fill="#38BDF8" />
        </g>
      );
    case "foodchain_medal":
      return (
        <g>
          <path d="M52 70 L58 84 L62 84 L68 70" fill="#EF4444" />
          <circle cx="60" cy="87" r="6.5" fill="#FBBF24" stroke="#78350F" strokeWidth="1.5" />
          <text x="60" y="90" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#78350F">★</text>
        </g>
      );
    default:
      return null;
  }
}

/**
 * Ilustrasi Rambut (Bagian Belakang & Depan) + Hijab yang Rapi
 */
function HairBackArtwork({ hairStyle, hairColor }) {
  if (hairStyle === "ponytail") {
    return (
      <path d="M84 36 C100 38 102 64 90 74 C86 60 82 50 78 42 Z" fill={hairColor} stroke="#0F172A" strokeWidth="1.5" />
    );
  }
  if (hairStyle === "long_straight") {
    return (
      <path d="M28 45 C28 5 92 5 92 45 L94 94 Q60 98 26 94 Z" fill={hairColor} stroke="#0F172A" strokeWidth="1.5" />
    );
  }
  if (hairStyle === "bob_cute") {
    return (
      <path d="M28 46 C28 5 92 5 92 46 L91 67 Q84 72 78 65 L42 65 Q36 72 29 67 Z" fill={hairColor} stroke="#0F172A" strokeWidth="1.5" />
    );
  }
  if (hairStyle === "hijab_casual" || hairStyle === "hijab_explorer") {
    return (
      <path d="M28 48 C28 5 92 5 92 48 L91 72 Q60 78 29 72 Z" fill={hairColor} stroke="#0F172A" strokeWidth="1.6" />
    );
  }
  return null;
}

function HairFrontArtwork({ hairStyle, hairColor }) {
  switch (hairStyle) {
    case "short_spiky":
      return (
        <path
          d="M33 38 C33 14 87 14 87 38 C81 27 72 26 67 30 C63 22 54 22 50 30 C44 26 37 28 33 38 Z"
          fill={hairColor}
          stroke="#0F172A"
          strokeWidth="1.5"
        />
      );
    case "parted_middle":
      return (
        <path
          d="M33 40 C33 15 87 15 87 40 C82 28 70 25 60 32 C50 25 38 28 33 40 Z"
          fill={hairColor}
          stroke="#0F172A"
          strokeWidth="1.5"
        />
      );
    case "bob_cute":
      return (
        <g>
          {/* Side framing + clean bangs */}
          <path
            d="M33 37 C35 17 85 17 87 37 Q73 30 60 32 Q47 30 33 37 Z"
            fill={hairColor}
            stroke="#0F172A"
            strokeWidth="1.4"
          />
          <path d="M31 38 L37 38 L36 65 Q32 68 30 64 Z" fill={hairColor} stroke="#0F172A" strokeWidth="1.3" />
          <path d="M83 38 L89 38 L90 64 Q88 68 84 65 Z" fill={hairColor} stroke="#0F172A" strokeWidth="1.3" />
        </g>
      );
    case "long_straight":
      return (
        <g>
          <path
            d="M33 38 C35 17 85 17 87 38 Q74 28 60 33 Q46 28 33 38 Z"
            fill={hairColor}
            stroke="#0F172A"
            strokeWidth="1.4"
          />
        </g>
      );
    case "ponytail":
      return (
        <path
          d="M33 38 C33 15 87 15 87 38 C78 28 66 26 60 27 C50 26 40 29 33 38 Z"
          fill={hairColor}
          stroke="#0F172A"
          strokeWidth="1.5"
        />
      );
    case "twin_buns":
      return (
        <g fill={hairColor} stroke="#0F172A" strokeWidth="1.5">
          <circle cx="34" cy="21" r="8.5" />
          <circle cx="86" cy="21" r="8.5" />
          <path d="M33 38 C33 15 87 15 87 38 Q73 28 60 31 Q47 28 33 38 Z" />
        </g>
      );
    case "curly":
      return (
        <g fill={hairColor} stroke="#0F172A" strokeWidth="1.3">
          <circle cx="40" cy="24" r="9" />
          <circle cx="53" cy="19" r="10" />
          <circle cx="67" cy="19" r="10" />
          <circle cx="80" cy="24" r="9" />
          <circle cx="33" cy="34" r="7" />
          <circle cx="87" cy="34" r="7" />
        </g>
      );
    case "hijab_casual":
    case "hijab_explorer":
      return (
        <g>
          {/* Clean forehead & top hood edge covering head top completely */}
          <path
            d="M30 43 C31 7 89 7 90 43 Q60 27 30 43 Z"
            fill={hairColor}
            stroke="#0F172A"
            strokeWidth="1.5"
          />
          {/* Smooth draped hijab shawl over shoulders */}
          <path
            d="M30 60 Q60 79 90 60 L93 81 Q60 92 27 81 Z"
            fill={hairColor}
            stroke="#0F172A"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {hairStyle === "hijab_explorer" && (
            <circle cx="76" cy="76" r="3.6" fill="#FDE047" stroke="#B45309" strokeWidth="1" />
          )}
        </g>
      );
    default:
      return null;
  }
}

/**
 * Thumbnail preview untuk kartu di modal Customizer (semua kategori pakai SVG asli!)
 */
export function AvatarItemPreview({ category, item, outfitColor = "#2E7D32", hairColor = "#1F2937" }) {
  if (category === "bg") {
    return <span className="avatar-bg-swatch" style={{ background: item.gradient }} />;
  }

  if (item.id === "none" || item.id === "none_hair") {
    return (
      <svg viewBox="0 0 40 40" width="38" height="38" style={{ display: "block" }}>
        <circle cx="20" cy="20" r="14" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />
        <line x1="13" y1="13" x2="27" y2="27" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (category === "outfit") {
    return (
      <svg viewBox="18 62 84 48" width="84" height="54" style={{ display: "block" }}>
        <OutfitArtwork outfitStyle={item.id} outfitColor={outfitColor} showHands={false} />
      </svg>
    );
  }

  if (category === "pants") {
    return (
      <svg viewBox="28 95 64 36" width="68" height="44" style={{ display: "block" }}>
        <PantsArtwork pantsObj={item} skinTone="#E0A87E" />
      </svg>
    );
  }

  if (category === "shoes") {
    return (
      <svg viewBox="28 118 64 24" width="68" height="30" style={{ display: "block" }}>
        <rect x="33" y="123" width="21" height="11" rx="5" fill={item.color} stroke="#0F172A" strokeWidth="2" />
        <rect x="66" y="123" width="21" height="11" rx="5" fill={item.color} stroke="#0F172A" strokeWidth="2" />
        <line x1="34" y1="131.5" x2="53" y2="131.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        <line x1="67" y1="131.5" x2="86" y2="131.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (category === "hat") {
    return (
      <svg viewBox="16 0 88 42" width="78" height="44" style={{ display: "block" }}>
        <HatArtwork hatStyle={item.id} />
      </svg>
    );
  }

  if (category === "hair") {
    return (
      <svg viewBox="22 10 76 82" width="60" height="54" style={{ display: "block" }}>
        <HairBackArtwork hairStyle={item.id} hairColor={hairColor} />
        <rect x="33" y="20" width="54" height="49" rx="24" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.5" />
        <HairFrontArtwork hairStyle={item.id} hairColor={hairColor} />
      </svg>
    );
  }

  if (category === "accessory") {
    const isGlasses = item.id === "glasses" || item.id === "solar_shades";
    const isNeck = item.id.startsWith("necklace_") || item.id === "scarf_red" || item.id === "foodchain_medal";
    const vb = isGlasses
      ? "35 34 50 26"
      : isNeck
      ? "35 64 50 32"
      : item.id === "magnifying_glass"
      ? "68 62 40 42"
      : "38 72 44 32";
    return (
      <svg viewBox={vb} width="68" height="48" style={{ display: "block" }}>
        <AccessoryArtwork accessoryStyle={item.id} />
      </svg>
    );
  }

  return <span style={{ fontSize: "1.5rem" }}>✨</span>;
}

export default function AvatarCharacter({
  config: propConfig = null,
  size = 48,
  rounded = "50%",
  variant = "full",
  className = "",
  style = {}
}) {
  const [storedConfig, setStoredConfig] = useState(() => getStudentAvatarConfig());

  useEffect(() => {
    if (propConfig) return;
    const sync = () => setStoredConfig(getStudentAvatarConfig());
    window.addEventListener(AVATAR_UPDATED_EVENT, sync);
    window.addEventListener("timi_student_changed", sync);
    return () => {
      window.removeEventListener(AVATAR_UPDATED_EVENT, sync);
      window.removeEventListener("timi_student_changed", sync);
    };
  }, [propConfig]);

  const cfg = { ...DEFAULT_AVATAR_CONFIG, ...(propConfig || storedConfig) };
  const bgObj = BG_STYLES.find((b) => b.id === cfg.bgStyle) || BG_STYLES[0];
  const pantsObj = PANTS_STYLES.find((p) => p.id === cfg.pantsStyle) || PANTS_STYLES[0];
  const shoeObj = SHOE_STYLES.find((s) => s.id === cfg.shoeStyle) || SHOE_STYLES[0];
  const isHijab = cfg.hairStyle === "hijab_casual" || cfg.hairStyle === "hijab_explorer";

  const skin = cfg.skinTone;
  const hairCol = cfg.hairColor;
  const outfitCol = cfg.outfitColor;

  return (
    <div
      className={`sokrabot-avatar-frame ${className}`}
      style={{
        width: size,
        height: size,
        borderRadius: rounded,
        background: bgObj.gradient,
        overflow: "hidden",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        position: "relative",
        ...style
      }}
    >
      <svg
        viewBox={variant === "head" ? "20 4 80 80" : "0 0 120 144"}
        width="100%"
        height="100%"
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: "block" }}
      >
        {/* Floor Shadow */}
        <ellipse cx="60" cy="136" rx="28" ry="4.5" fill="rgba(15, 23, 42, 0.18)" />

        {/* Back Hair / Hijab */}
        <HairBackArtwork hairStyle={cfg.hairStyle} hairColor={hairCol} />

        {/* ── LEGS / PANTS & SHOES ── */}
        <g id="avatar-legs">
          <PantsArtwork pantsObj={pantsObj} skinTone={skin} />
          <rect x="35" y="123" width="21" height="11" rx="5" fill={shoeObj.color} stroke="#0F172A" strokeWidth="1.8" />
          <rect x="64" y="123" width="21" height="11" rx="5" fill={shoeObj.color} stroke="#0F172A" strokeWidth="1.8" />
          <line x1="36" y1="131.5" x2="55" y2="131.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <line x1="65" y1="131.5" x2="84" y2="131.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* ── TORSO / OUTFIT ── */}
        <OutfitArtwork
          outfitStyle={cfg.outfitStyle}
          outfitColor={outfitCol}
          skinTone={skin}
          showHands={true}
        />

        {/* ── HEAD (Qbit Rounded Pill Shape, NO MOUTH) ── */}
        <g id="avatar-head">
          {!isHijab && (
            <>
              <circle cx="31" cy="46" r="5.5" fill={skin} stroke="#0F172A" strokeWidth="1.6" />
              <circle cx="89" cy="46" r="5.5" fill={skin} stroke="#0F172A" strokeWidth="1.6" />
            </>
          )}

          <rect
            x="33"
            y="20"
            width="54"
            height="49"
            rx="24"
            fill={skin}
            stroke="#0F172A"
            strokeWidth="1.8"
          />

          <ellipse cx="42" cy="53" rx="3.8" ry="2" fill="#FB7185" opacity="0.28" />
          <ellipse cx="78" cy="53" rx="3.8" ry="2" fill="#FB7185" opacity="0.28" />

          {/* Vertical Pill Eyes ONLY */}
          <rect x="47" y="42" width="5.2" height="9.2" rx="2.6" fill="#0F172A" />
          <rect x="67.8" y="42" width="5.2" height="9.2" rx="2.6" fill="#0F172A" />
          <circle cx="48.8" cy="44.3" r="1.1" fill="#FFFFFF" opacity="0.8" />
          <circle cx="69.6" cy="44.3" r="1.1" fill="#FFFFFF" opacity="0.8" />
        </g>

        {/* ── FRONT HAIR / HIJAB SHAWL ── */}
        <HairFrontArtwork hairStyle={cfg.hairStyle} hairColor={hairCol} />

        {/* ── HATS ── */}
        <HatArtwork hatStyle={cfg.hatStyle} />

        {/* ── ACCESSORIES (Glasses, Necklaces, Magnifier, etc.) ── */}
        <AccessoryArtwork accessoryStyle={cfg.accessoryStyle} />
      </svg>
    </div>
  );
}
