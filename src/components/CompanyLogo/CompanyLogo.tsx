import React, { useState } from 'react';
import styles from './CompanyLogo.module.css';

interface CompanyLogoProps {
  company: string;
  logoUrl: string;
}

// 회사 로고가 없으면 사람인이 자기 로고를 대신 보내므로 로고가 없는 것으로 본다
const isCompanyLogo = (url: string) => Boolean(url) && !url.includes('saraminsnslogo');

// '(주)', '주식회사' 를 뺀 회사 이름의 첫 글자
const getInitial = (company: string) =>
  company
    .replace(/\(.*?\)|㈜|주식회사/g, '')
    .trim()
    .charAt(0) || '?';

const CompanyLogo: React.FC<CompanyLogoProps> = ({ company, logoUrl }) => {
  const [failed, setFailed] = useState(false);

  return (
    <div className={styles.logo}>
      {isCompanyLogo(logoUrl) && !failed ? (
        <img src={logoUrl} alt="" loading="lazy" onError={() => setFailed(true)} />
      ) : (
        <span aria-hidden="true">{getInitial(company)}</span>
      )}
    </div>
  );
};

export default CompanyLogo;
