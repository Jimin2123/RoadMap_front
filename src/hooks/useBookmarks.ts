import { useEffect, useState } from 'react';
import { useAppSelector } from '../store/hooks';
import { loadBookmarks, saveBookmarks } from '../utils/bookmarkStorage';
import { JobRecommendationResponse } from '../types/interfaces/diagnosis/response/JobRecommendationResponse';

/** 로그인한 회원의 북마크. 로그인 전에는 비회원 북마크를 사용합니다. */
export const useBookmarks = () => {
  const memberId = useAppSelector((state) => state.user.member?.id);
  const [bookmarks, setBookmarks] = useState<JobRecommendationResponse[]>(() => loadBookmarks(memberId));

  useEffect(() => {
    setBookmarks(loadBookmarks(memberId));
  }, [memberId]);

  const isBookmarked = (jobId: string) => bookmarks.some((job) => job.jobId === jobId);

  const toggleBookmark = (job: JobRecommendationResponse) => {
    // 같은 화면의 다른 카드가 저장한 내용을 덮어쓰지 않도록 저장소에서 다시 읽습니다.
    const saved = loadBookmarks(memberId);
    const next = saved.some((item) => item.jobId === job.jobId)
      ? saved.filter((item) => item.jobId !== job.jobId)
      : [...saved, job];
    saveBookmarks(memberId, next);
    setBookmarks(next);
  };

  return { bookmarks, isBookmarked, toggleBookmark };
};
