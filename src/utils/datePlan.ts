export interface AiDateTimelineItem {
  time: string;
  emoji: string;
  place: string;
  address?: string | null;
  kakaoId?: string | null;
  activity: string;
  tip: string;
}

// A saved plan uses the day picked by the couple. The suggested time stays in the memo.
export function toDatePlan(
  item: AiDateTimelineItem,
  date: Date,
  mode: 'single' | 'course',
) {
  const label = mode === 'course' ? 'AI코스' : 'AI 추천';
  return {
    title: item.activity,
    dateAt: date.toISOString(),
    memo: `[${label}] ${item.time} · ${item.place} — ${item.tip}`,
  };
}
