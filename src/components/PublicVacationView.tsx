/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { WorksheetHeaderConfig } from '../services/teacherPrefs';
import { PublicVacationBundleState } from '../hooks/usePublicVacationBundle';
import { VacationCoverSheet } from './VacationCoverSheet';
import { WorksheetView } from './WorksheetView';
import { ConsolidatedAnswerSheet } from './ConsolidatedAnswerSheet';
import { useI18n } from '../services/i18n';

interface PublicVacationViewProps {
  vacationState: PublicVacationBundleState;
  headerConfig: WorksheetHeaderConfig;
  onOpenPrintModal: () => void;
}

/**
 * Pure A4 preview stage for the public Vacation Review Workbook.
 * All navigation, cover/school/name personalization, answer toggle, and regeneration
 * live in the unified Row 3 control bar, and printing lives exclusively in the Row 1 Print modal.
 */
export const PublicVacationView: React.FC<PublicVacationViewProps> = ({
  vacationState,
  headerConfig,
  onOpenPrintModal,
}) => {
  const { t } = useI18n();
  const {
    gradeTerm,
    gradeTermLabel,
    gradeNum,
    coverStyle,
    schoolName,
    studentName,
    activePage,
    activeSheetData,
    showAnswers,
    setShowAnswers,
    tocGroups,
    resolvedBundleSheets,
    consolidatedAnswerSections,
    regenerateAll,
  } = vacationState;

  return (
    <div className="no-print">
      {activePage?.target.kind === 'cover' && (
        <VacationCoverSheet
          gradeTerm={gradeTerm}
          gradeTermLabel={gradeTermLabel}
          title={t.vacationCoverDefaultTitle}
          coverStyle={coverStyle}
          gradeLabel={t.vacationCoverGradeOnly(gradeNum)}
          showNameLine={true}
          showJman={true}
          schoolName={schoolName}
          studentGradeText={schoolName.trim() || studentName.trim() ? gradeNum : ''}
          studentName={studentName}
          tocGroups={tocGroups}
          totalWorksheetPages={resolvedBundleSheets.length}
        />
      )}

      {activePage?.target.kind === 'sheet' && activeSheetData && (
        <WorksheetView
          problems={activeSheetData.problems}
          target={activeSheetData.target}
          showAllAnswers={showAnswers}
          showFirstTargetExample={true}
          forcedExampleProblemId={1}
          setShowAllAnswers={setShowAnswers}
          includeTeacherAnswerPrint={false}
          setIncludeTeacherAnswerPrint={() => {}}
          includeAnswerQr={false}
          onRegenerate={regenerateAll}
          onPrint={onOpenPrintModal}
          onDownloadPdf={() => {}}
          isExportingPdf={false}
          worksheetMode="cumulative"
          headerConfig={headerConfig}
          pregeneratedGrade2Worksheet={activeSheetData.grade2Worksheet}
          customHeaderTitle={activeSheetData.customHeaderTitle}
          customHeaderRight={activeSheetData.customHeaderRight}
          pageNumberLabel={activeSheetData.pageNumberLabel}
        />
      )}

      {activePage?.target.kind === 'answers' && consolidatedAnswerSections.length > 0 && (
        <ConsolidatedAnswerSheet
          title={t.vacationCoverDefaultTitle}
          sections={consolidatedAnswerSections}
          headerConfig={headerConfig}
          defaultBrandLabel={t.worksheetBrandVacation}
          variant="vacation_compact"
          isScreenPreview={true}
        />
      )}
    </div>
  );
};
