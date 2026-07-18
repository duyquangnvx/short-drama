// Ngưỡng định lượng lấy từ SKILL.md gốc (mục /outline, /episode, /novelize).
export const THRESHOLDS = {
  keyChapterRatio: { min: 0.25, max: 0.35 },
  paywallChapterRatio: { min: 0.1, max: 0.15 },
  openingWindow: 10,
  openingKeyMin: 3,
  openingPaywallMin: 2,
  chapterWordCount: { min: 2500, max: 4000 },
  summaryMaxChars: 400,
  maxAttempts: 3,
  endgameWindow: 5,
  // Cảnh báo sát biên khi cách mép khoảng cho phép dưới 20% độ rộng của khoảng.
  ratioEdgeMarginFraction: 0.2,
  // Thang /40 (4 chiều × 10), máy hoá thang 45-50/35-44 gốc của SKILL.md /review.
  reviewPublishableMin: 36,
  reviewNeedsPolishMin: 28
} as const

export interface StorywrightWarning {
  code: 'RATIO_NEAR_EDGE' | 'FORESHADOW_UNRESOLVED' | 'VILLAIN_TIER_MISSING'
  message: string
}
