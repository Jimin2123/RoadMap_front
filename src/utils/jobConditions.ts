import { educationLevelMap } from './educationLevelMap';
import { filterWholeAreas, toShortLocation } from './locationUtils';

interface JobConditions {
  location: string | null;
  experience: string;
  education: string;
  jobType?: string;
}

// '정규직,계약직 (정규직 전환가능)' -> '정규직 외'
const shortenJobType = (jobType = '') => {
  const names = jobType.split(',').map((name) => name.replace(/\s*\(.*?\)/g, '').trim());
  const types = [...new Set(names.filter(Boolean))];
  return types.length > 1 ? `${types[0]} 외` : types[0];
};

/** 공고 조건을 태그로 보여줄 짧은 문구 목록으로 바꾼다. 비어 있는 조건은 뺀다 */
export const getConditionTags = ({ location, experience, education, jobType }: JobConditions): string[] =>
  [
    location && (toShortLocation(location) || filterWholeAreas(location)),
    experience,
    educationLevelMap[education] ?? education,
    shortenJobType(jobType),
  ].filter((tag): tag is string => Boolean(tag));
