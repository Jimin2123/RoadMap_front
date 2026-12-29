// 서버와 주고받는 값은 영문이고, 한글은 화면 표시에만 사용합니다.
export type SkillProficiency = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | 'EXPERT';

export const SKILL_PROFICIENCY_LABEL: Record<SkillProficiency, string> = {
  BEGINNER: '초급',
  INTERMEDIATE: '중급',
  ADVANCED: '고급',
  EXPERT: '전문가',
};
