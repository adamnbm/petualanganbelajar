/**
 * Avatar Storage & Unlock Checker per Siswa
 */

import {
  DEFAULT_AVATAR_CONFIG,
  HAIR_STYLES,
  OUTFIT_STYLES,
  PANTS_STYLES,
  SHOE_STYLES,
  HAT_STYLES,
  ACCESSORY_STYLES,
  BG_STYLES
} from "../data/avatarItems";
import { getAllMissionProgress, getCurrentUserId } from "./sokrabotProgress";

const AVATAR_KEY_PREFIX = "sokrabot_avatar_";
const ARENA_DONE_PREFIX = "sokrabot_arena_done_";
export const AVATAR_UPDATED_EVENT = "sokrabot_avatar_updated";

export function getStudentAvatarConfig() {
  try {
    const userId = getCurrentUserId();
    const raw = localStorage.getItem(`${AVATAR_KEY_PREFIX}${userId}`);
    if (!raw) return { ...DEFAULT_AVATAR_CONFIG };
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_AVATAR_CONFIG, ...parsed };
  } catch {
    return { ...DEFAULT_AVATAR_CONFIG };
  }
}

export function saveStudentAvatarConfig(config) {
  try {
    const userId = getCurrentUserId();
    const merged = { ...DEFAULT_AVATAR_CONFIG, ...config };
    localStorage.setItem(`${AVATAR_KEY_PREFIX}${userId}`, JSON.stringify(merged));
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent(AVATAR_UPDATED_EVENT, { detail: merged }));
    }
    return merged;
  } catch {
    return config;
  }
}

export function markArenaCompletedForAvatar() {
  try {
    const userId = getCurrentUserId();
    localStorage.setItem(`${ARENA_DONE_PREFIX}${userId}`, "true");
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent(AVATAR_UPDATED_EVENT));
    }
  } catch {
    // ignore
  }
}

export function isArenaCompletedForAvatar() {
  try {
    const userId = getCurrentUserId();
    return localStorage.getItem(`${ARENA_DONE_PREFIX}${userId}`) === "true";
  } catch {
    return false;
  }
}

export function isAvatarItemUnlocked(item, progressMap = null) {
  if (!item || !item.unlockRequirement) return true;
  if (item.unlockRequirement === "arena_game") {
    return isArenaCompletedForAvatar();
  }
  const map = progressMap || getAllMissionProgress();
  const record = map[item.unlockRequirement];
  return Boolean(record && record.status === "COMPLETED");
}

export function getAvatarUnlockStats() {
  const map = getAllMissionProgress();
  const allItems = [
    ...HAIR_STYLES,
    ...OUTFIT_STYLES,
    ...PANTS_STYLES,
    ...SHOE_STYLES,
    ...HAT_STYLES,
    ...ACCESSORY_STYLES,
    ...BG_STYLES
  ].filter((item) => item.id !== "none" && item.id !== "none_hair");

  const unlockedCount = allItems.filter((item) => isAvatarItemUnlocked(item, map)).length;
  return {
    unlockedCount,
    totalCount: allItems.length
  };
}
