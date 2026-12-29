import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaBookmark } from 'react-icons/fa';
import Header from '../layouts/Header';
import Footer from '../layouts/Footer';
import CompanyLogo from '../components/CompanyLogo/CompanyLogo';
import styles from '../styles/BookmarkedJobsPage.module.css';
import { useBookmarks } from '../hooks/useBookmarks';
import { getConditionTags } from '../utils/jobConditions';
import { Deadline, formatDeadline } from '../utils/deadlineUtils';
import { BookmarkedJob } from '../types/interfaces/bookmark/BookmarkedJob';

interface Item {
  job: BookmarkedJob;
  deadline: Deadline | null;
}

const SOON_DAYS = 7;
const isDated = (deadline: Deadline | null) => deadline?.daysLeft != null && !deadline.isClosed;

const GROUPS: { title: string; includes: (deadline: Deadline | null) => boolean }[] = [
  { title: '일주일 안에 마감', includes: (d) => isDated(d) && d!.daysLeft! <= SOON_DAYS },
  { title: '아직 여유 있는 공고', includes: (d) => isDated(d) && d!.daysLeft! > SOON_DAYS },
  { title: '마감일이 따로 없는 공고', includes: (d) => d !== null && d.date === null },
  { title: '마감일을 확인해야 하는 공고', includes: (d) => d === null },
  { title: '마감된 공고', includes: (d) => d !== null && d.isClosed },
];

const byDeadline = (a: Item, b: Item) => (a.deadline?.date?.getTime() ?? 0) - (b.deadline?.date?.getTime() ?? 0);

const formatDate = (date: Date) =>
  date.toLocaleDateString('ko-KR', { month: 'long', day: 'numeric', weekday: 'short' });

const DeadlineCell: React.FC<{ deadline: Deadline | null }> = ({ deadline }) => {
  if (!deadline) return <p className={styles.deadlineText}>공고에서 확인</p>;
  if (!deadline.date) return <p className={styles.deadlineText}>{deadline.label}</p>;

  const dDay = deadline.daysLeft === 0 ? '오늘' : `D-${deadline.daysLeft}`;
  return (
    <>
      <p className={`${styles.dDay} ${deadline.isUrgent ? styles.urgent : ''}`}>{deadline.isClosed ? '마감' : dDay}</p>
      <p className={styles.date}>{formatDate(deadline.date)}</p>
    </>
  );
};

const JobRow: React.FC<Item & { onRemove: () => void }> = ({ job, deadline, onRemove }) => {
  const tags = getConditionTags({
    location: job.location,
    experience: job.experienceLevel,
    education: job.educationLevel,
    jobType: job.jobType,
  });

  return (
    <li className={`${styles.row} ${deadline?.isClosed ? styles.closed : ''}`}>
      <div className={styles.deadline}>
        <DeadlineCell deadline={deadline} />
      </div>

      <div className={styles.body}>
        <div className={styles.company}>
          <CompanyLogo company={job.companyName} logoUrl={job.companyLogoUrl} />
          <span className={styles.companyName}>{job.companyName}</span>
        </div>
        <h3 className={styles.jobTitle}>
          <a href={job.url} target="_blank" rel="noopener noreferrer">
            {job.title}
          </a>
        </h3>
        <ul className={styles.tags}>
          {tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>

      {job.salary && <p className={styles.salary}>{job.salary}</p>}

      <button
        type="button"
        className={styles.remove}
        onClick={onRemove}
        aria-label={`${job.title} 북마크 해제`}
        title="북마크 해제"
      >
        <FaBookmark />
      </button>
    </li>
  );
};

const BookmarkedJobsPage: React.FC = () => {
  const { bookmarks, isBookmarked, toggleBookmark } = useBookmarks();
  const [removedJob, setRemovedJob] = useState<BookmarkedJob | null>(null);

  const items: Item[] = bookmarks.map((job) => ({
    job,
    deadline: formatDeadline(job.expirationTimestamp, job.closeTypeCode),
  }));
  const groups = GROUPS.map(({ title, includes }) => ({
    title,
    items: items.filter(({ deadline }) => includes(deadline)).sort(byDeadline),
  })).filter((group) => group.items.length > 0);

  const handleRemove = (job: BookmarkedJob) => {
    toggleBookmark(job);
    setRemovedJob(job);
  };

  const handleUndo = () => {
    if (removedJob && !isBookmarked(removedJob.jobId)) toggleBookmark(removedJob);
    setRemovedJob(null);
  };

  return (
    <div className="layout">
      <Header />
      <main className={styles.page}>
        <header className={styles.intro}>
          <h1>관심 채용 공고</h1>
          {items.length > 0 && <p>저장한 공고 {items.length}개를 마감이 빠른 순서로 보여드려요.</p>}
        </header>

        {groups.map((group) => (
          <section key={group.title} className={styles.group}>
            <h2>
              {group.title} <span>{group.items.length}</span>
            </h2>
            <ul className={styles.list}>
              {group.items.map(({ job, deadline }) => (
                <JobRow key={job.jobId} job={job} deadline={deadline} onRemove={() => handleRemove(job)} />
              ))}
            </ul>
          </section>
        ))}

        {items.length === 0 && (
          <div className={styles.empty}>
            <h2>아직 저장한 공고가 없어요</h2>
            <p>채용공고에서 책갈피를 누르면 여기에 마감일 순으로 모여요.</p>
            <div className={styles.emptyActions}>
              <Link to="/" className={styles.primaryLink}>
                채용공고 보기
              </Link>
              <Link to="/matching" className={styles.secondaryLink}>
                맞춤 채용 정보 보기
              </Link>
            </div>
          </div>
        )}

        <div role="status" className={styles.undoArea}>
          {removedJob && (
            <div className={styles.undo}>
              <span>북마크를 해제했어요.</span>
              <button type="button" onClick={handleUndo}>
                되돌리기
              </button>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default BookmarkedJobsPage;
