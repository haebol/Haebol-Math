/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ScaledA4Sheet } from './ScaledA4Sheet';
import {
  VacationCoverStyleId,
  VacationCoverUnitSummary,
} from '../services/vacationBundle';
import { useI18n } from '../services/i18n';

import coverWinterUpperImg from '../assets/images/winter_upper_hat_1796631554680.jpg';
import coverSummerUpperImg from '../assets/images/summer_upper_hat_1796631556104.jpg';
import coverWinterMiddleImg from '../assets/images/winter_middle_cover_1796858773601.jpg';
import coverSummerMiddleImg from '../assets/images/summer_middle_cover_1796858775235.jpg';
import coverWinterLowerImg from '../assets/images/winter_lower_hat_1796631556632.jpg';
import coverSummerLowerImg from '../assets/images/cover_summer_lower_white.jpg';

export interface VacationCoverStyleMeta {
  id: VacationCoverStyleId;
  name: string;
  seasonLabel: '겨울방학' | '여름방학';
  gradeBandLabel: '고학년용' | '중학년용' | '저학년용';
  shortDesc: string;
  imageUrl: string;
  fallbackGradient: string;
  eyebrowColor: string;
  titleColor: string;
  gradeColor: string;
  nameTextColor: string;
  nameLineColor: string;
  footerColor: string;
  titleFontFamily: string;
  isCalligraphic: boolean;
  titleTopPct: string;
}

export const VACATION_COVER_STYLES: readonly VacationCoverStyleMeta[] = [
  {
    id: 'winter_upper',
    name: '겨울방학 · 고학년',
    seasonLabel: '겨울방학',
    gradeBandLabel: '고학년용',
    shortDesc: '밤하늘 별자리 · 수채화',
    imageUrl: coverWinterUpperImg,
    fallbackGradient:
      'linear-gradient(180deg, #132A4A 0%, #26456E 28%, #DCE5EE 44%, #FFFFFF 60%, #FFFFFF 100%)',
    eyebrowColor: 'rgba(248, 250, 252, 0.92)',
    titleColor: '#13284A',
    gradeColor: '#1E3557',
    nameTextColor: '#23344D',
    nameLineColor: '#94A3B8',
    footerColor: '#64748B',
    titleFontFamily: "'Nanum Brush Script', 'Gaegu', cursive",
    isCalligraphic: true,
    titleTopPct: '41%',
  },
  {
    id: 'summer_upper',
    name: '여름방학 · 고학년',
    seasonLabel: '여름방학',
    gradeBandLabel: '고학년용',
    shortDesc: '청록 바다 · 종이배',
    imageUrl: coverSummerUpperImg,
    fallbackGradient:
      'linear-gradient(180deg, #145B73 0%, #2E859E 28%, #D8ECEE 44%, #FFFFFF 58%, #FFFFFF 100%)',
    eyebrowColor: 'rgba(248, 250, 252, 0.94)',
    titleColor: '#0F3B4C',
    gradeColor: '#185063',
    nameTextColor: '#1F3A47',
    nameLineColor: '#94A3B8',
    footerColor: '#64748B',
    titleFontFamily: "'Nanum Brush Script', 'Gaegu', cursive",
    isCalligraphic: true,
    titleTopPct: '43%',
  },
  {
    id: 'winter_middle',
    name: '겨울방학 · 중학년',
    seasonLabel: '겨울방학',
    gradeBandLabel: '중학년용',
    shortDesc: '초저녁 달별 · 작은 등불',
    imageUrl: coverWinterMiddleImg,
    fallbackGradient:
      'linear-gradient(180deg, #4B74A6 0%, #7BA4CE 28%, #DFEAF5 44%, #FFFFFF 58%, #FFFFFF 100%)',
    eyebrowColor: 'rgba(248, 250, 252, 0.95)',
    titleColor: '#193257',
    gradeColor: '#254570',
    nameTextColor: '#243750',
    nameLineColor: '#94A3B8',
    footerColor: '#64748B',
    titleFontFamily: "'Gaegu', 'Gowun Dodum', cursive",
    isCalligraphic: false,
    titleTopPct: '43%',
  },
  {
    id: 'summer_middle',
    name: '여름방학 · 중학년',
    seasonLabel: '여름방학',
    gradeBandLabel: '중학년용',
    shortDesc: '청량한 구름 · 소라껍데기',
    imageUrl: coverSummerMiddleImg,
    fallbackGradient:
      'linear-gradient(180deg, #3FA7C6 0%, #7ACCE0 28%, #DFF4F7 45%, #FFFFFF 59%, #FFFFFF 100%)',
    eyebrowColor: '#0E4257',
    titleColor: '#114154',
    gradeColor: '#1B566C',
    nameTextColor: '#203C48',
    nameLineColor: '#94A3B8',
    footerColor: '#64748B',
    titleFontFamily: "'Gaegu', 'Gowun Dodum', cursive",
    isCalligraphic: false,
    titleTopPct: '44%',
  },
  {
    id: 'winter_lower',
    name: '겨울방학 · 저학년',
    seasonLabel: '겨울방학',
    gradeBandLabel: '저학년용',
    shortDesc: '눈송이 하늘 · 눈사람',
    imageUrl: coverWinterLowerImg,
    fallbackGradient:
      'linear-gradient(180deg, #A9C0DE 0%, #C6D5EA 28%, #EBF0F7 44%, #FFFFFF 58%, #FFFFFF 100%)',
    eyebrowColor: '#1E3A5F',
    titleColor: '#1E3557',
    gradeColor: '#2B4A73',
    nameTextColor: '#283A52',
    nameLineColor: '#94A3B8',
    footerColor: '#64748B',
    titleFontFamily: "'Gaegu', 'Gowun Dodum', cursive",
    isCalligraphic: false,
    titleTopPct: '43%',
  },
  {
    id: 'summer_lower',
    name: '여름방학 · 저학년',
    seasonLabel: '여름방학',
    gradeBandLabel: '저학년용',
    shortDesc: '맑은 구름 · 바람개비',
    imageUrl: coverSummerLowerImg,
    fallbackGradient:
      'linear-gradient(180deg, #86D2EA 0%, #B2E7E4 30%, #E2F5F0 46%, #FFFFFF 60%, #FFFFFF 100%)',
    eyebrowColor: '#134E5E',
    titleColor: '#134659',
    gradeColor: '#1D5B6E',
    nameTextColor: '#213D48',
    nameLineColor: '#94A3B8',
    footerColor: '#64748B',
    titleFontFamily: "'Gaegu', 'Gowun Dodum', cursive",
    isCalligraphic: false,
    titleTopPct: '44%',
  },
];

export function getVacationCoverStyleMeta(
  styleId?: VacationCoverStyleId
): VacationCoverStyleMeta {
  return (
    VACATION_COVER_STYLES.find(s => s.id === styleId) || VACATION_COVER_STYLES[0]
  );
}

interface VacationCoverSheetProps {
  gradeTerm?: string;
  gradeTermLabel?: string;
  title?: string;
  subtitle?: string;
  coverStyle?: VacationCoverStyleId;
  gradeLabel?: string;
  showNameLine?: boolean;
  showJman?: boolean;
  schoolName?: string;
  studentGradeText?: string;
  studentName?: string;
  tocGroups?: VacationCoverUnitSummary[];
  totalWorksheetPages?: number;
  isPrintStaging?: boolean;
}

/**
 * Print/PDF-safe static waving J-man stickman tucked lightly at the
 * rightmost edge of the student "이름 ______" nameplate line.
 */
const CoverJmanCharacter: React.FC<{
  strokeColor: string;
  className?: string;
}> = ({ strokeColor, className = '' }) => (
  <svg
    viewBox="0 0 36 48"
    fill="none"
    aria-hidden="true"
    className={`shrink-0 select-none overflow-visible ${className}`}
  >
    <circle cx="18" cy="10" r="6.2" fill="#FFFFFF" stroke={strokeColor} strokeWidth="2.1" />
    <circle cx="15.8" cy="9.4" r="1.05" fill={strokeColor} />
    <circle cx="20.2" cy="9.4" r="1.05" fill={strokeColor} />
    <path
      d="M15.8 12.1 Q18 14.0 20.2 12.1"
      stroke={strokeColor}
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <line x1="18" y1="16.2" x2="18" y2="31" stroke={strokeColor} strokeWidth="2.2" strokeLinecap="round" />
    <line x1="18" y1="19.5" x2="10.5" y2="26.5" stroke={strokeColor} strokeWidth="2.0" strokeLinecap="round" />
    <line x1="18" y1="19.5" x2="25.6" y2="12.8" stroke={strokeColor} strokeWidth="2.0" strokeLinecap="round" />
    <line x1="18" y1="31" x2="12.5" y2="43.5" stroke={strokeColor} strokeWidth="2.1" strokeLinecap="round" />
    <line x1="12.5" y1="43.5" x2="9.8" y2="43.8" stroke={strokeColor} strokeWidth="2.1" strokeLinecap="round" />
    <line x1="18" y1="31" x2="23.5" y2="43.5" stroke={strokeColor} strokeWidth="2.1" strokeLinecap="round" />
    <line x1="23.5" y1="43.5" x2="26.2" y2="43.8" stroke={strokeColor} strokeWidth="2.1" strokeLinecap="round" />
  </svg>
);

/**
 * Editorial watercolor A4 workbook cover sheet for Haebol Math vacation workbooks.
 * Supports 4 selectable styles (Winter/Summer x Upper/Lower grades),
 * customizable title & grade label, clean student nameplate line,
 * optional J-man accent, and understated bottom-right haebol.com mark.
 */
export const VacationCoverSheet: React.FC<VacationCoverSheetProps> = ({
  title,
  coverStyle = 'winter_upper',
  gradeLabel = '',
  showNameLine = true,
  showJman = true,
  schoolName = '',
  studentGradeText = '',
  studentName = '',
  isPrintStaging = false,
}) => {
  const { lang, t } = useI18n();
  const [failedStyleId, setFailedStyleId] = useState<string | null>(null);
  const styleMeta = getVacationCoverStyleMeta(coverStyle);
  const imgFailed = failedStyleId === styleMeta.id;

  const cleanTitle = (title || t.vacationCoverDefaultTitle).trim();
  const cleanGrade = (gradeLabel || '').trim();
  const cleanSchool = (schoolName || '').trim();
  const cleanStudentGrade = (studentGradeText || '').trim();
  const cleanStudentName = (studentName || '').trim();

  // Keep long or non-Korean titles nicely balanced without overlapping the mascot
  const isKo = lang === 'ko';
  const titleFontSizePx = !isKo
    ? cleanTitle.length <= 16
      ? 54
      : cleanTitle.length <= 24
      ? 44
      : 36
    : styleMeta.isCalligraphic
    ? cleanTitle.length <= 10
      ? 92
      : cleanTitle.length <= 14
      ? 78
      : 64
    : cleanTitle.length <= 10
    ? 72
    : cleanTitle.length <= 14
    ? 60
    : 50;

  const sheetContent = (
    <div
      data-staged-sheet={isPrintStaging ? 'true' : undefined}
      className="worksheet-page vacation-cover-sheet relative w-full h-[1123px] print:h-[273mm] print:min-h-0 overflow-hidden rounded-[4px] shadow-[0_2px_14px_rgba(19,43,79,0.09)] border border-[#D0DCEB] print:border-none print:shadow-none print:rounded-none select-none"
      style={{
        backgroundImage: styleMeta.fallbackGradient,
        backgroundColor: '#FFFFFF',
      }}
    >
      {/* Full-bleed Watercolor Cover Artwork */}
      {!imgFailed && (
        <img
          key={styleMeta.id}
          src={styleMeta.imageUrl}
          alt={`${styleMeta.name} 방학 연산 표지 일러스트`}
          referrerPolicy="no-referrer"
          draggable={false}
          onError={() => setFailedStyleId(styleMeta.id)}
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
        />
      )}

      {/* Foreground Editorial Typography Overlay */}
      <div className="absolute inset-0 z-10">
        {/* Top Subtle Brand Eyebrow */}
        <div
          className="absolute inset-x-0 flex justify-center px-10"
          style={{ top: '6.8%' }}
        >
          <p
            className="text-[19px] font-medium tracking-[0.04em] leading-none text-center"
            style={{ color: styleMeta.eyebrowColor }}
          >
            {t.brandTitle}
            <span className="mx-2.5 opacity-60" aria-hidden="true">
              |
            </span>
            {t.footerTagline}
          </p>
        </div>

        {/* Center Main Title + Optional Selectable Grade Label */}
        <div
          className="absolute inset-x-0 flex flex-col items-center text-center px-12"
          style={{ top: styleMeta.titleTopPct }}
        >
          <h1
            className="break-keep max-w-[88%]"
            style={{
              fontFamily: isKo ? styleMeta.titleFontFamily : 'inherit',
              fontSize: `${titleFontSizePx}px`,
              fontWeight: isKo && styleMeta.isCalligraphic ? 400 : 800,
              lineHeight: isKo && styleMeta.isCalligraphic ? 1.08 : 1.16,
              letterSpacing: isKo && styleMeta.isCalligraphic ? '0.02em' : '-0.01em',
              color: styleMeta.titleColor,
              textWrap: 'balance',
            }}
          >
            {cleanTitle}
          </h1>

          {cleanGrade && (
            <div
              className="mt-4 text-[30px] font-bold tracking-[0.06em] leading-none"
              style={{ color: styleMeta.gradeColor }}
            >
              {cleanGrade}
            </div>
          )}
        </div>

        {/* Lower Student Nameplate Line */}
        {showNameLine && (
          <div
            className="absolute inset-x-0 flex justify-center px-14"
            style={{ bottom: '14%' }}
          >
            <div
              className={`w-full max-w-[650px] flex items-end justify-center gap-2 ${
                isKo ? 'text-[22px]' : 'text-[18px]'
              } font-semibold tracking-tight leading-none`}
              style={{ color: styleMeta.nameTextColor }}
            >
              {isKo ? (
                <>
                  <span
                    className="relative inline-flex items-end justify-center w-[150px] border-b-[1.8px] mb-[2px] pb-[4px] min-h-[26px]"
                    style={{ borderColor: styleMeta.nameLineColor }}
                  >
                    {cleanSchool && (
                      <span className="text-[20px] font-bold tracking-tight truncate max-w-[144px]">
                        {cleanSchool}
                      </span>
                    )}
                  </span>
                  <span className="shrink-0 mr-4">{t.vacationCoverSchoolSuffix}</span>

                  <span
                    className="relative inline-flex items-end justify-center w-[56px] border-b-[1.8px] mb-[2px] pb-[4px] min-h-[26px]"
                    style={{ borderColor: styleMeta.nameLineColor }}
                  >
                    {cleanStudentGrade && (
                      <span className="text-[20px] font-bold tabular-nums">
                        {cleanStudentGrade}
                      </span>
                    )}
                  </span>
                  <span className="shrink-0 mr-5">{t.vacationCoverGradeSuffix}</span>

                  <span className="shrink-0">{t.vacationCoverNameLabel}</span>
                </>
              ) : (
                <>
                  <span className="shrink-0">{t.vacationCoverSchoolSuffix}</span>
                  <span
                    className="relative inline-flex items-end justify-center w-[140px] border-b-[1.8px] mb-[2px] pb-[4px] min-h-[26px] mr-3"
                    style={{ borderColor: styleMeta.nameLineColor }}
                  >
                    {cleanSchool && (
                      <span className="text-[17px] font-bold tracking-tight truncate max-w-[134px]">
                        {cleanSchool}
                      </span>
                    )}
                  </span>

                  <span className="shrink-0">{t.vacationCoverGradeSuffix}</span>
                  <span
                    className="relative inline-flex items-end justify-center w-[48px] border-b-[1.8px] mb-[2px] pb-[4px] min-h-[26px] mr-3"
                    style={{ borderColor: styleMeta.nameLineColor }}
                  >
                    {cleanStudentGrade && (
                      <span className="text-[18px] font-bold tabular-nums">
                        {cleanStudentGrade}
                      </span>
                    )}
                  </span>

                  <span className="shrink-0">{t.vacationCoverNameLabel}</span>
                </>
              )}
              <span
                className="relative inline-flex items-end justify-center w-[150px] border-b-[1.8px] mb-[2px] pb-[4px] min-h-[26px]"
                style={{ borderColor: styleMeta.nameLineColor }}
              >
                {cleanStudentName && (
                  <span className="text-[20px] font-bold tracking-[0.04em] truncate max-w-[140px]">
                    {cleanStudentName}
                  </span>
                )}
                {showJman && (
                  <CoverJmanCharacter
                    strokeColor={styleMeta.nameTextColor}
                    className="absolute -right-[24px] -bottom-[2px] w-[24px] h-[32px] pointer-events-none select-none opacity-85"
                  />
                )}
              </span>
            </div>
          </div>
        )}

        {/* Quiet Bottom-Right Site Mark Only */}
        <div
          className="absolute"
          style={{ bottom: '3.2%', right: '4.6%' }}
        >
          <span
            className="text-[13.5px] font-medium tracking-[0.02em]"
            style={{ color: styleMeta.footerColor }}
          >
            haebol.com
          </span>
        </div>
      </div>
    </div>
  );

  if (isPrintStaging) {
    return sheetContent;
  }

  return (
    <div className="pt-1 pb-2 px-2 sm:pt-1.5 sm:pb-3 sm:px-3 max-w-[844px] mx-auto print:p-0 print:m-0 print:max-w-none">
      <ScaledA4Sheet baseWidth={794}>{sheetContent}</ScaledA4Sheet>
    </div>
  );
};
