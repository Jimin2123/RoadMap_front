const DAY = 24 * 60 * 60 * 1000;
const URGENT_DAYS = 3;

// 사람인 마감 형식 코드. 1(접수마감일)만 날짜가 의미 있다
const OPEN_ENDED_LABELS: Record<string, string> = {
  '2': '채용 시 마감',
  '3': '상시 채용',
  '4': '수시 채용',
};

export interface Deadline {
  label: string;
  isUrgent: boolean;
  isClosed: boolean;
  /** 날짜가 정해지지 않은 공고는 null */
  date: Date | null;
  daysLeft: number | null;
}

const startOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();

const getLabel = (date: Date, daysLeft: number) => {
  if (daysLeft === 0) return '오늘 마감';
  if (daysLeft <= 7) return `D-${daysLeft}`;
  return `${date.getMonth() + 1}월 ${date.getDate()}일까지`;
};

/** 마감 시각(초 단위 timestamp)을 '오늘 마감', 'D-3', '1월 28일까지' 로 바꾼다. 알 수 없으면 null */
export const formatDeadline = (
  timestamp?: string | null,
  closeTypeCode?: string,
  now = new Date()
): Deadline | null => {
  const openEnded = OPEN_ENDED_LABELS[closeTypeCode ?? ''];
  if (openEnded) return { label: openEnded, isUrgent: false, isClosed: false, date: null, daysLeft: null };

  const date = new Date(Number(timestamp) * 1000);
  if (!timestamp || isNaN(date.getTime())) return null;

  const daysLeft = Math.round((startOfDay(date) - startOfDay(now)) / DAY);
  if (date < now) return { label: '마감', isUrgent: false, isClosed: true, date, daysLeft };
  return { label: getLabel(date, daysLeft), isUrgent: daysLeft <= URGENT_DAYS, isClosed: false, date, daysLeft };
};
