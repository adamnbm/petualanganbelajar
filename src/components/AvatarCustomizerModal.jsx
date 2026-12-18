import React, { useState, useEffect, useRef } from "react";
import {
  X,
  Shuffle,
  Check,
  Lock,
  Shirt,
  Footprints,
  Crown,
  Scissors,
  Palette,
  Gem,
  Image as ImageIcon
} from "lucide-react";
import AvatarCharacter, { AvatarItemPreview } from "./AvatarCharacter";
import {
  SKIN_TONES,
  HAIR_COLORS,
  OUTFIT_COLORS,
  HAIR_STYLES,
  OUTFIT_STYLES,
  PANTS_STYLES,
  SHOE_STYLES,
  HAT_STYLES,
  ACCESSORY_STYLES,
  BG_STYLES
} from "../data/avatarItems";
import {
  getStudentAvatarConfig,
  saveStudentAvatarConfig,
  isAvatarItemUnlocked,
  getAvatarUnlockStats
} from "../utils/avatarStorage";
import { getAllMissionProgress } from "../utils/sokrabotProgress";
import { soundManager } from "../engine/audioEffects";

const TABS = [
  { id: "outfit", label: "Baju", count: OUTFIT_STYLES.length, Icon: Shirt },
  { id: "bottoms", label: "Celana & Sepatu", Icon: Footprints },
  { id: "hat", label: "Topi", count: HAT_STYLES.length - 1, Icon: Crown },
  { id: "hair", label: "Rambut", count: HAIR_STYLES.length, Icon: Scissors },
  { id: "skin", label: "Kulit", Icon: Palette },
  { id: "accessory", label: "Aksesoris", count: ACCESSORY_STYLES.length - 1, Icon: Gem },
  { id: "bg", label: "Latar", count: BG_STYLES.length, Icon: ImageIcon }
];

const RARITY_STYLES = {
  Umum: { bg: "#E0F2FE", color: "#0369A1" },
  Langka: { bg: "#F3E8FF", color: "#7E22CE" },
  Epik: { bg: "#FCE7F3", color: "#BE185D" },
  Legendaris: { bg: "#FEF3C7", color: "#B45309" }
};

export default function AvatarCustomizerModal({ isOpen, onClose, studentName = "Detektif" }) {
  const [draft, setDraft] = useState(() => getStudentAvatarConfig());
  const [activeTab, setActiveTab] = useState("outfit");
  const [progressMap, setProgressMap] = useState(() => getAllMissionProgress());
  const [unlockStats, setUnlockStats] = useState(() => getAvatarUnlockStats());
  const [lockedNotice, setLockedNotice] = useState("");
  const [equipPulse, setEquipPulse] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setDraft(getStudentAvatarConfig());
      setProgressMap(getAllMissionProgress());
      setUnlockStats(getAvatarUnlockStats());
      setLockedNotice("");
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const triggerFeedback = () => {
    setEquipPulse((p) => p + 1);
  };

  const handleSelectItem = (field, item) => {
    const unlocked = isAvatarItemUnlocked(item, progressMap);
    soundManager.playClick();
    setDraft((prev) => ({ ...prev, [field]: item.id }));
    if (!unlocked) {
      setLockedNotice(`"${item.name}" masih terkunci. ${item.unlockLabel || "Selesaikan misi"} untuk menyimpannya.`);
      triggerFeedback();
    } else {
      setLockedNotice("");
      triggerFeedback();
    }
  };

  const handleSelectColor = (field, colorObj) => {
    soundManager.playClick();
    setLockedNotice("");
    setDraft((prev) => ({ ...prev, [field]: colorObj.color }));
    triggerFeedback();
  };

  const handleRandomize = () => {
    soundManager.playClick();
    setLockedNotice("");
    const pickUnlocked = (list) => {
      const unlocked = list.filter((i) => isAvatarItemUnlocked(i, progressMap));
      return unlocked[Math.floor(Math.random() * unlocked.length)] || list[0];
    };
    const pickAny = (list) => list[Math.floor(Math.random() * list.length)];

    setDraft({
      skinTone: pickAny(SKIN_TONES).color,
      hairColor: pickAny(HAIR_COLORS).color,
      outfitColor: pickAny(OUTFIT_COLORS).color,
      hairStyle: pickUnlocked(HAIR_STYLES).id,
      outfitStyle: pickUnlocked(OUTFIT_STYLES).id,
      pantsStyle: pickUnlocked(PANTS_STYLES).id,
      shoeStyle: pickUnlocked(SHOE_STYLES).id,
      hatStyle: pickUnlocked(HAT_STYLES).id,
      accessoryStyle: pickUnlocked(ACCESSORY_STYLES).id,
      bgStyle: pickUnlocked(BG_STYLES).id
    });
    triggerFeedback();
  };

  const getLockedDraftItems = () => {
    const checks = [
      { list: OUTFIT_STYLES, id: draft.outfitStyle },
      { list: PANTS_STYLES, id: draft.pantsStyle },
      { list: SHOE_STYLES, id: draft.shoeStyle },
      { list: HAT_STYLES, id: draft.hatStyle },
      { list: HAIR_STYLES, id: draft.hairStyle },
      { list: ACCESSORY_STYLES, id: draft.accessoryStyle },
      { list: BG_STYLES, id: draft.bgStyle }
    ];
    return checks
      .map(({ list, id }) => list.find((i) => i.id === id))
      .filter((item) => item && !isAvatarItemUnlocked(item, progressMap));
  };

  const lockedDraftItems = getLockedDraftItems();
  const hasLockedPreview = lockedDraftItems.length > 0;

  const handleSave = () => {
    if (hasLockedPreview) {
      const firstLocked = lockedDraftItems[0];
      setLockedNotice(
        `Tidak bisa menyimpan "${firstLocked.name}" karena masih terkunci. ${firstLocked.unlockLabel || "Selesaikan misi"} dulu ya!`
      );
      return;
    }
    soundManager.playClick();
    saveStudentAvatarConfig(draft);
    if (onClose) onClose();
  };

  const renderItemGrid = (items, field, selectedId, previewCategory) => (
    <div className="avatar-items-grid">
      {items.map((item) => {
        const unlocked = isAvatarItemUnlocked(item, progressMap);
        const isSelected = selectedId === item.id;
        const rarityStyle = item.rarity ? RARITY_STYLES[item.rarity] : null;
        return (
          <button
            key={item.id}
            type="button"
            className={`avatar-item-card ${isSelected ? "selected" : ""} ${!unlocked ? "locked" : ""}`}
            onClick={() => handleSelectItem(field, item)}
            title={unlocked ? item.name : `${item.name} — ${item.unlockLabel}`}
          >
            {isSelected && (
              <span className="avatar-selected-badge" aria-label="Sedang dipakai">
                <Check size={11} strokeWidth={3} />
              </span>
            )}
            {rarityStyle && (
              <span
                className="avatar-rarity-pill"
                style={{ backgroundColor: rarityStyle.bg, color: rarityStyle.color }}
              >
                {item.rarity}
              </span>
            )}
            <div className="avatar-item-preview-box">
              <AvatarItemPreview
                category={previewCategory}
                item={item}
                outfitColor={draft.outfitColor}
                hairColor={draft.hairColor}
              />
              {!unlocked && (
                <span className="avatar-lock-pill" title="Terkunci">
                  <Lock size={11} />
                </span>
              )}
            </div>
            <div className="avatar-item-name">{item.name}</div>
            {!unlocked && <div className="avatar-item-unlock-hint">{item.unlockLabel}</div>}
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="avatar-modal-card" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="avatar-modal-header">
          <div className="avatar-header-left">
            <span className="avatar-header-badge">
              <Shirt size={18} />
            </span>
            <div>
              <div className="avatar-header-title-row">
                <h3>Ganti Kostum</h3>
                <span className="avatar-unlock-counter">
                  {unlockStats.unlockedCount}/{unlockStats.totalCount} terbuka
                </span>
              </div>
              <p>Pilih pakaian untuk detektifmu.</p>
            </div>
          </div>
          <button className="nav-icon-btn" onClick={onClose} title="Tutup" aria-label="Tutup">
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="avatar-modal-body">
          {/* Preview Panel */}
          <div className="avatar-preview-panel">
            <div className="avatar-preview-stage">
              <div key={equipPulse} className={`avatar-idle-wrapper ${equipPulse > 0 ? "equip-pop" : ""}`}>
                <AvatarCharacter
                  config={draft}
                  size={156}
                  rounded="22px"
                  style={{
                    border: "3px solid rgba(255,255,255,0.92)",
                    boxShadow: "0 12px 26px rgba(21, 128, 61, 0.14)"
                  }}
                />
              </div>
            </div>

            <div className="avatar-preview-name">
              Detektif {studentName}
            </div>

            <div className="avatar-preview-actions">
              <button type="button" className="btn-avatar-random" onClick={handleRandomize}>
                <Shuffle size={15} />
                <span>Acak</span>
              </button>
              <button
                type="button"
                className={`btn-avatar-save ${hasLockedPreview ? "is-locked" : ""}`}
                onClick={handleSave}
                title={hasLockedPreview ? "Lepas item terkunci atau selesaikan misi untuk menyimpan" : "Simpan kostum"}
              >
                {hasLockedPreview ? <Lock size={15} /> : <Check size={16} />}
                <span>{hasLockedPreview ? "Terkunci" : "Simpan"}</span>
              </button>
            </div>
          </div>

          {/* Customization Panel */}
          <div className="avatar-options-panel">
            <div className="avatar-tabs-row" role="tablist" aria-label="Kategori kostum">
              {TABS.map((tab) => {
                const TabIcon = tab.Icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    className={`avatar-tab-btn ${activeTab === tab.id ? "active" : ""}`}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setLockedNotice("");
                    }}
                  >
                    <TabIcon size={14} strokeWidth={2.2} />
                    <span>{tab.label}</span>
                    {tab.count ? <span className="avatar-tab-count">{tab.count}</span> : null}
                  </button>
                );
              })}
            </div>

            {lockedNotice && (
              <div className="avatar-locked-banner" role="alert">
                <Lock size={14} />
                <span>{lockedNotice}</span>
              </div>
            )}

            <div className="avatar-tab-content">
              {activeTab === "outfit" && (
                <>
                  {draft.outfitStyle === "tshirt" && (
                    <div className="avatar-contextual-colors">
                      <div className="avatar-sublabel">Warna Kaos Polos</div>
                      <div className="avatar-color-row">
                        {OUTFIT_COLORS.map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            className={`avatar-color-dot ${draft.outfitColor === c.color ? "selected" : ""}`}
                            style={{ backgroundColor: c.color }}
                            title={c.name}
                            aria-label={`Warna ${c.name}`}
                            onClick={() => handleSelectColor("outfitColor", c)}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="avatar-sublabel">Pakaian Atasan</div>
                  {renderItemGrid(OUTFIT_STYLES, "outfitStyle", draft.outfitStyle, "outfit")}
                </>
              )}

              {activeTab === "bottoms" && (
                <>
                  <div className="avatar-sublabel">Celana & Rok</div>
                  {renderItemGrid(PANTS_STYLES, "pantsStyle", draft.pantsStyle, "pants")}
                  <div className="avatar-sublabel" style={{ marginTop: "1rem" }}>
                    Sepatu
                  </div>
                  {renderItemGrid(SHOE_STYLES, "shoeStyle", draft.shoeStyle, "shoes")}
                </>
              )}

              {activeTab === "hat" && renderItemGrid(HAT_STYLES, "hatStyle", draft.hatStyle, "hat")}

              {activeTab === "hair" && (
                <>
                  <div className="avatar-sublabel">Warna Rambut & Hijab</div>
                  <div className="avatar-color-row">
                    {HAIR_COLORS.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        className={`avatar-color-dot ${draft.hairColor === c.color ? "selected" : ""}`}
                        style={{ backgroundColor: c.color }}
                        title={c.name}
                        aria-label={`Warna ${c.name}`}
                        onClick={() => handleSelectColor("hairColor", c)}
                      />
                    ))}
                  </div>
                  <div className="avatar-sublabel" style={{ marginTop: "0.9rem" }}>
                    Gaya Rambut & Hijab
                  </div>
                  {renderItemGrid(HAIR_STYLES, "hairStyle", draft.hairStyle, "hair")}
                </>
              )}

              {activeTab === "skin" && (
                <>
                  <div className="avatar-sublabel">Warna Kulit</div>
                  <div className="avatar-color-row">
                    {SKIN_TONES.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        className={`avatar-color-dot ${draft.skinTone === c.color ? "selected" : ""}`}
                        style={{ backgroundColor: c.color, width: "38px", height: "38px" }}
                        title={c.name}
                        aria-label={`Warna kulit ${c.name}`}
                        onClick={() => handleSelectColor("skinTone", c)}
                      />
                    ))}
                  </div>
                </>
              )}

              {activeTab === "accessory" &&
                renderItemGrid(ACCESSORY_STYLES, "accessoryStyle", draft.accessoryStyle, "accessory")}

              {activeTab === "bg" && renderItemGrid(BG_STYLES, "bgStyle", draft.bgStyle, "bg")}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
