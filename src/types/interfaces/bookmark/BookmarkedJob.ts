import { JobRecommendationResponse } from '../diagnosis/response/JobRecommendationResponse';

/** 북마크로 저장하는 공고. 추가 항목은 예전에 저장한 북마크나 맞춤 채용에서 저장한 북마크에는 없다 */
export interface BookmarkedJob extends JobRecommendationResponse {
  closeTypeCode?: string;
  industry?: string;
  jobType?: string;
}
