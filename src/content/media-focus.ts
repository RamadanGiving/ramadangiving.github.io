/**
 * Where the people are in each photo in /public/media, as a CSS object-position
 * ("x% y%"). <Img> and <ArchPhoto> use it by default, so every crop (arches,
 * squares, wide cards, banners) keeps faces in frame at every size. Set by eye
 * from a grid over each photo; add a line when you add a photo.
 */
export const FOCUS: Record<string, string> = {
  "2021-cairo-packages": "45% 45%",
  "2021-team-cairo": "55% 25%",
  "2021-team-gta": "55% 40%",
  "2022-lunch-prep": "48% 35%",
  "2022-team-gta": "50% 50%",
  "2023-lunch-notes": "50% 50%",
  "2023-team-gta": "50% 52%",
  "2024-camp-day": "55% 50%",
  "2024-camp-giving": "45% 40%",
  "2024-camp-hug": "45% 35%",
  "2024-camp-play": "45% 45%",
  "2024-family-hug": "40% 42%",
  "2024-free-store": "30% 20%",
  "2024-gaza-hike": "50% 57%",
  "2024-gaza-iftar": "50% 55%",
  "2024-gaza-speaker": "35% 35%",
  "2024-ramadan-packing": "50% 45%",
  "2024-team-gta": "50% 50%",
  "2025-cairo-crew": "50% 65%",
  "2025-cairo-stairs": "50% 62%",
  "2025-camp-boy": "42% 35%",
  "2025-camp-cairo-boy": "50% 40%",
  "2025-camp-cairo-court": "50% 65%",
  "2025-camp-cairo-hug": "45% 40%",
  "2025-camp-facepaint": "45% 30%",
  "2025-camp-friends": "52% 30%",
  "2025-camp-gta-hug": "45% 38%",
  "2025-camp-shoulders": "48% 30%",
  "2025-community": "50% 55%",
  "2025-green-bags-joy": "42% 35%",
  "2025-grocery-packing": "58% 35%",
  "2025-hoodies-indoor": "50% 35%",
  "2025-humans-for-humans": "50% 60%",
  "2025-lunch-assembly": "55% 45%",
  "2025-lunch-assembly-2": "50% 40%",
  "2025-night-crew": "50% 50%",
  "2025-team-cairo": "50% 45%",
  "2025-team-cheer": "55% 40%",
  "2025-team-gta": "50% 50%",
  "2025-team-hoodies": "50% 40%",
  "2025-team-stairs": "45% 50%",
  "2025-team-wave": "50% 45%",
  "2025-toy-drive": "50% 50%",
  "2025-volunteer-smile": "55% 45%",
  "2025-volunteers-duo": "50% 35%",
  "2025-volunteers-trio": "52% 35%",
  "2026-team": "45% 25%",
  "2026-waterloo": "55% 40%",
};

/** The focus for "/media/2025-camp-boy" (or undefined for anything else). */
export function focusFor(src: string) {
  return FOCUS[src.split("/").pop() ?? ""];
}
