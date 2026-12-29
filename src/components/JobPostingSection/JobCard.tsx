import React from 'react';
import styles from './JobCard.module.css';
import { FaBookmark, FaRegBookmark } from 'react-icons/fa';
import CompanyLogo from '../CompanyLogo/CompanyLogo';
import { getConditionTags } from '../../utils/jobConditions';
import { formatDeadline } from '../../utils/deadlineUtils';
import { useBookmarks } from '../../hooks/useBookmarks';

interface JobCardProps {
  jobId: string; // Added jobId
  jobTitle: string;
  company: string;
  location: string;
  experience: string;
  education: string;
  companyLogoUrl: string;
  url: string;
  expirationTimestamp?: string;
  closeTypeCode?: string;
  salary?: string;
  industry?: string;
  jobType?: string;
}

const JobCard: React.FC<JobCardProps> = ({
  jobId,
  jobTitle,
  company,
  location,
  experience,
  education,
  companyLogoUrl,
  url,
  expirationTimestamp,
  closeTypeCode,
  salary,
  industry,
  jobType,
}) => {
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const isFavorited = isBookmarked(jobId);

  const toggleFavorite = () => {
    toggleBookmark({
      jobId,
      title: jobTitle,
      companyName: company,
      companyLogoUrl,
      url,
      location,
      experienceLevel: experience,
      educationLevel: education,
      jobCode: '',
      jobName: '',
      salary: salary ?? '',
      expirationTimestamp: expirationTimestamp ?? null,
      closeTypeCode,
      industry,
      jobType,
      recommendationReason: '메인 페이지 관심 등록',
      matchScore: 0,
    });
  };

  const conditions = getConditionTags({ location, experience, education, jobType });
  const deadline = formatDeadline(expirationTimestamp, closeTypeCode);

  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <CompanyLogo company={company} logoUrl={companyLogoUrl} />
        <div className={styles.companyInfo}>
          <p className={styles.company}>{company}</p>
          {industry && <p className={styles.industry}>{industry}</p>}
        </div>
        <button
          type="button"
          className={`${styles.bookmark} ${isFavorited ? styles.bookmarked : ''}`}
          onClick={toggleFavorite}
          aria-pressed={isFavorited}
          aria-label={`${jobTitle} 북마크`}
        >
          {isFavorited ? <FaBookmark /> : <FaRegBookmark />}
        </button>
      </div>

      <h3 className={styles.title}>
        <a href={url} target="_blank" rel="noopener noreferrer">
          {jobTitle}
        </a>
      </h3>

      <ul className={styles.conditions}>
        {conditions.map((condition) => (
          <li key={condition}>{condition}</li>
        ))}
      </ul>

      <div className={styles.footer}>
        <span className={styles.salary}>{salary}</span>
        {deadline && (
          <span className={`${styles.deadline} ${deadline.isUrgent ? styles.urgent : ''}`}>{deadline.label}</span>
        )}
      </div>
    </article>
  );
};

export default JobCard;
