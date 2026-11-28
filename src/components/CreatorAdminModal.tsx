/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  ArrowLeft,
  Lock,
  Unlock,
  Download,
  Upload,
  FileText,
  Copy,
  Check,
  Link2,
  Layers,
  Repeat,
  BookOpen,
  Sparkles,
  GitBranch,
  KeyRound,
  PenTool,
  Search,
  X,
  ChevronUp,
  ChevronDown,
  Eye,
  EyeOff,
  RefreshCw,
  ExternalLink,
  SlidersHorizontal,
  DatabaseBackup,
  RotateCcw,
  LayoutGrid,
} from 'lucide-react';
import {
  GRADE_TERM_TABS,
  getUnitsForGrade,
  QuickUnitConfig,
} from '../services/unitCatalog';
import {
  AdminCatalogConfig,
  CURRICULUM_DOMAINS,
  CurriculumDomainId,
  DEFAULT_ADMIN_CONFIG,
  applyStepOrder,
  applyUnitOrder,
  getPublicCatalogSummary,
  getUnitDomain,
  isPublicUnitOpen,
  makeUnitKey,
  moveStepOrderConfig,
  moveUnitOrderConfig,
  parseAdminConfigJson,
} from '../services/adminConfig';
import { generateProblemsByMode, WorksheetMode } from '../services/generator';
import {
  getGrade2Worksheet,
  Grade2WorksheetData,
} from '../services/multiplicationGrade2';
import { getUnitConceptSheet } from '../services/conceptSheets';
import { WorksheetHeaderConfig } from '../services/teacherPrefs';
import { Problem, TargetAnalysis } from '../types/math';
import { CreatorBlogTab, UnitPdfProgress } from './CreatorBlogTab';
import { WorksheetView } from './WorksheetView';
import { ConceptSheetView } from './ConceptSheetView';

export type PdfExportVariant = 'blank' | 'filled_answers' | 'bottom_strip';

interface CreatorAdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExportPdf: (variant: PdfExportVariant) => void;
  isExportingPdf: boolean;
  currentWorksheetLabel: string;
  currentGradeTerm: string;
  currentUnitId: number;
  onExportUnitPdf: (
    gradeTerm: string,
    unit: QuickUnitConfig,
    mode: WorksheetMode,
    includeAnswers: boolean
  ) => void;
  isExportingUnitPdf: boolean;
  unitPdfProgress: UnitPdfProgress | null;
  adminConfig: AdminCatalogConfig;
  onUpdateAdminConfig: (next: AdminCatalogConfig) => void;
  headerConfig: WorksheetHeaderConfig;
  onOpenInLearnerView: (gradeTerm: string, target: TargetAnalysis, mode: WorksheetMode) => void;
}

const PIN_STORAGE_KEY = 'hb_creator_pin_v1';
const DEFAULT_PIN = '0000';

const PLAN_PLAIN_TEXT = `[해볼 에듀 통합 제작·배포 기획안]

1. 전체 서비스 구조 (허브 중심 통합 운영)
- 허브 웹주소(해볼클래스)를 진입점으로 삼아 4개 핵심 서비스를 하나로 연결:
  ① 해볼 한국어 (본계정 제작·배포)
  ② 해볼 누적연산 (본계정 제작·배포)
  ③ J-man한글(J-man Hangul) + ④ J-man수학(J-man Math) 개념포카 (부계정 1곳에 통합 제작·배포)

2. 계정별 개발 및 배포 전략
[본계정]
- 해볼 한국어: 매일 꾸준한 업데이트 및 공식 배포 유지
- 해볼 누적연산: 본계정에서 계속 개발·배포 (플래시카드·해설 제거, 선생님용 작은 글씨 정답 인쇄 지원)
- 허브(해볼클래스) 구성: 기존 빈 해볼클래스 배포를 정리하고 해볼누적연산을 공식 배포(또는 첫 화면을 해볼클래스 허브로 구성)하여 본계정 2개 공식 주소 슬롯을 알차게 활용

[부계정 통합 (결제 부담 최소화 + 콘텐츠 시너지)]
- 기존에 부계정 2개로 분산하던 'J-man한글'과 'J-man수학(개념포카)' 중 아직 가벼운 'J-man수학' 코드를 'J-man한글' 프로젝트로 복붙해 하나로 합류
- 결제 계정은 부계정 1곳만 연결해 공식 배포 주소 확보 → 허브에서 링크 연결
- 'J-man한글'의 쇼츠 스튜디오와 연계하여 J-man이 등장하는 'J-man수학' 개념포카 콘텐츠까지 자연스럽게 쇼츠화

3. 장기 확장 및 백업 원칙
- 모든 수학 서비스(누적연산·개념포카)는 학년·학기 ID(1-1~6-2)와 단원 번호 체계를 동일하게 유지
- GitHub 무료 비공개(Private) 저장소로 정기 백업 및 필요 시 계정 간 통째 이전 활용
- 추후 앱이 5개 이상 늘어나면 GitHub + Vercel 무료 정적 배포로 공식 주소 제한 해소`;

const DOMAIN_BADGE_STYLE: Record<CurriculumDomainId, string> = {
  calc: 'bg-[#E8F1FC] text-[#1D4ED8] border-[#C6DCF7]',
  measure: 'bg-[#ECFDF5] text-[#047857] border-[#BBF7D0]',
  geometry_data: 'bg-[#FFF7ED] text-[#C2410C] border-[#FED7AA]',
};

const DOMAIN_SHORT_NAME: Record<CurriculumDomainId, string> = {
  calc: '연산',
  measure: '측정',
  geometry_data: '도형·자료',
};

function getStoredPin(): string {
  try {
    return localStorage.getItem(PIN_STORAGE_KEY) || DEFAULT_PIN;
  } catch {
    return DEFAULT_PIN;
  }
}

export const CreatorAdminModal: React.FC<CreatorAdminModalProps> = ({
  isOpen,
  onClose,
  onExportPdf,
  isExportingPdf,
  currentWorksheetLabel,
  currentGradeTerm,
  currentUnitId,
  onExportUnitPdf,
  isExportingUnitPdf,
  unitPdfProgress,
  adminConfig,
  onUpdateAdminConfig,
  headerConfig,
  onOpenInLearnerView,
}) => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [activeTab, setActiveTab] = useState<'manage' | 'pdf' | 'blog' | 'plan' | 'backup'>('manage');
  const [copiedPlan, setCopiedPlan] = useState(false);

  const [newPin, setNewPin] = useState('');
  const [pinSavedMsg, setPinSavedMsg] = useState('');

  // 3-Pane Catalog Management State
  const [searchQuery, setSearchQuery] = useState('');
  const [domainFilter, setDomainFilter] = useState<'all' | CurriculumDomainId>('all');
  const [selectedGradeTerm, setSelectedGradeTerm] = useState<string>(currentGradeTerm);
  const [selectedUnitId, setSelectedUnitId] = useState<number>(currentUnitId);
  const [previewMode, setPreviewMode] = useState<WorksheetMode>('cumulative');
  const [previewIsConcept, setPreviewIsConcept] = useState<boolean>(false);
  const [selectedStepId, setSelectedStepId] = useState<string>('');
  const [previewShowAnswers, setPreviewShowAnswers] = useState<boolean>(false);
  const [previewSeed, setPreviewSeed] = useState<number>(0);
  const [mobilePane, setMobilePane] = useState<'units' | 'items' | 'preview'>('units');

  // JSON Backup / Restore state
  const [jsonImportText, setJsonImportText] = useState('');
  const [backupFeedback, setBackupFeedback] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);
  const [confirmResetArmed, setConfirmResetArmed] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Responsive scale measurement for Right Preview Pane
  const previewContainerRef = useRef<HTMLDivElement>(null);
  const [previewScale, setPreviewScale] = useState<number>(0.62);

  // Sync default selection when opening Admin
  useEffect(() => {
    if (isOpen) {
      setSelectedGradeTerm(currentGradeTerm);
      setSelectedUnitId(currentUnitId);
      setPreviewIsConcept(false);
    } else {
      setPinInput('');
      setPinError('');
      setPinSavedMsg('');
      setBackupFeedback(null);
      setConfirmResetArmed(false);
    }
  }, [isOpen, currentGradeTerm, currentUnitId]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  // Measure right preview pane width so A4 sheet (794px) scales cleanly without horizontal clipping
  useEffect(() => {
    if (!isOpen || !isUnlocked || activeTab !== 'manage') return;
    const el = previewContainerRef.current;
    if (!el) return;

    const updateScale = () => {
      const avail = el.clientWidth - 24;
      if (avail > 100) {
        setPreviewScale(Math.min(0.88, Math.max(0.36, avail / 810)));
      }
    };
    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, [isOpen, isUnlocked, activeTab, mobilePane]);

  // Catalog Summary (전체 / 코드 공개)
  const summary = useMemo(() => getPublicCatalogSummary(), []);

  // Grouped units by gradeTerm (with admin custom order applied)
  const groupedCatalog = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return GRADE_TERM_TABS.map(tab => {
      const baseUnits = getUnitsForGrade(tab.id, previewMode);
      const orderedUnits = applyUnitOrder(tab.id, baseUnits, adminConfig);

      const filteredUnits = orderedUnits.filter(u => {
        const domain = getUnitDomain(tab.id, u);
        if (domainFilter !== 'all' && domain !== domainFilter) return false;
        if (!q) return true;
        const unitText = `${tab.id} ${tab.top} ${tab.sub} ${u.shortName} ${u.fullName}`.toLowerCase();
        if (unitText.includes(q)) return true;
        return u.steps.some(
          s =>
            s.title.toLowerCase().includes(q) ||
            s.shortLabel.toLowerCase().includes(q)
        );
      });

      return {
        tab,
        allOrderedUnits: orderedUnits,
        filteredUnits,
      };
    });
  }, [adminConfig, searchQuery, domainFilter, previewMode]);

  // Active unit & ordered steps in Center Pane
  const activeUnitInfo = useMemo(() => {
    const baseUnits = getUnitsForGrade(selectedGradeTerm, previewMode);
    const orderedUnits = applyUnitOrder(selectedGradeTerm, baseUnits, adminConfig);
    const unit = orderedUnits.find(u => u.id === selectedUnitId) || orderedUnits[0];
    const unitKey = makeUnitKey(selectedGradeTerm, unit.id);
    const orderedSteps = applyStepOrder(unitKey, unit.steps, adminConfig);
    const conceptSheet = getUnitConceptSheet(selectedGradeTerm, unit.id);
    return {
      unit,
      unitKey,
      orderedSteps,
      conceptSheet,
      domain: getUnitDomain(selectedGradeTerm, unit),
      isPublicOpen: isPublicUnitOpen(selectedGradeTerm, unit.id),
    };
  }, [selectedGradeTerm, selectedUnitId, previewMode, adminConfig]);

  // Keep selectedStepId valid whenever unit or mode changes
  const activeStep: TargetAnalysis = useMemo(() => {
    const found = activeUnitInfo.orderedSteps.find(s => s.id === selectedStepId);
    return found || activeUnitInfo.orderedSteps[0];
  }, [activeUnitInfo.orderedSteps, selectedStepId]);

  useEffect(() => {
    if (activeStep && activeStep.id !== selectedStepId) {
      setSelectedStepId(activeStep.id);
    }
  }, [activeStep, selectedStepId]);

  // Generate live preview problems for Right Pane
  const previewData = useMemo<{
    problems: Problem[];
    grade2Worksheet?: Grade2WorksheetData;
  }>(() => {
    if (!activeStep) return { problems: [] };
    // Reference previewSeed so clicking "새 문제" regenerates cleanly
    void previewSeed;
    const isG2 = activeStep.id.startsWith('g2_');
    return {
      problems: generateProblemsByMode(activeStep, previewMode),
      grade2Worksheet: isG2 ? getGrade2Worksheet(activeStep.id) : undefined,
    };
  }, [activeStep, previewMode, previewSeed]);

  if (!isOpen) return null;

  const handleUnlockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const expected = getStoredPin();
    if (pinInput.trim() === expected) {
      setIsUnlocked(true);
      setPinInput('');
      setPinError('');
    } else {
      setPinError('비밀번호가 일치하지 않습니다.');
      setPinInput('');
    }
  };

  const handleSaveNewPin = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newPin.trim();
    if (trimmed.length < 4) {
      setPinSavedMsg('비밀번호는 4자리 이상 입력해 주세요.');
      return;
    }
    try {
      localStorage.setItem(PIN_STORAGE_KEY, trimmed);
      setNewPin('');
      setPinSavedMsg('비밀번호가 변경되었습니다.');
      setTimeout(() => setPinSavedMsg(''), 2500);
    } catch {
      setPinSavedMsg('브라우저 저장소에 저장할 수 없습니다.');
    }
  };

  const handleLock = () => {
    setIsUnlocked(false);
    setPinInput('');
    setPinError('');
    onClose();
  };

  const handleCopyText = async (text: string): Promise<boolean> => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        return true;
      } catch {
        return false;
      }
    }
  };

  const handleCopyPlan = async () => {
    await handleCopyText(PLAN_PLAIN_TEXT);
    setCopiedPlan(true);
    setTimeout(() => setCopiedPlan(false), 2500);
  };

  // Export JSON backup to clipboard or file
  const handleCopyBackupJson = async () => {
    const serialized = JSON.stringify(adminConfig, null, 2);
    const ok = await handleCopyText(serialized);
    setBackupFeedback(
      ok
        ? { type: 'ok', msg: '노출 순서 설정 JSON이 클립보드에 복사되었습니다. 다른 기기에서 붙여넣기 하세요.' }
        : { type: 'err', msg: '클립보드 복사에 실패했습니다. 아래 JSON 파일 저장을 이용해 주세요.' }
    );
  };

  const handleDownloadBackupJson = () => {
    const serialized = JSON.stringify(adminConfig, null, 2);
    const blob = new Blob([serialized], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateTag = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `해볼수학_순서설정_${dateTag}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setBackupFeedback({ type: 'ok', msg: '설정 JSON 파일이 저장되었습니다.' });
  };

  const handleImportBackupJson = () => {
    const { config, error } = parseAdminConfigJson(jsonImportText);
    if (!config) {
      setBackupFeedback({ type: 'err', msg: error || '설정을 불러올 수 없습니다.' });
      return;
    }
    onUpdateAdminConfig(config);
    setJsonImportText('');
    setBackupFeedback({
      type: 'ok',
      msg: `순서 설정 복원 완료 (단원 순서 ${Object.keys(config.unitOrderByGrade).length}개 학기 · 차시 순서 ${Object.keys(config.stepOrderByUnit).length}개 단원 반영)`,
    });
  };

  const handleUploadBackupFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const { config, error } = parseAdminConfigJson(text);
      if (!config) {
        setBackupFeedback({ type: 'err', msg: error || '유효하지 않은 설정 파일입니다.' });
      } else {
        onUpdateAdminConfig(config);
        setBackupFeedback({
          type: 'ok',
          msg: `파일 복원 완료 (단원 순서 ${Object.keys(config.unitOrderByGrade).length}개 학기 · 차시 순서 ${Object.keys(config.stepOrderByUnit).length}개 단원 반영)`,
        });
      }
      e.target.value = '';
    };
    reader.readAsText(file, 'utf-8');
  };

  const handleResetAllConfig = () => {
    if (!confirmResetArmed) {
      setConfirmResetArmed(true);
      return;
    }
    onUpdateAdminConfig(DEFAULT_ADMIN_CONFIG);
    setConfirmResetArmed(false);
    setBackupFeedback({
      type: 'ok',
      msg: '모든 단원·차시 노출 순서가 기본값으로 초기화되었습니다.',
    });
  };

  const standaloneUrl =
    typeof window !== 'undefined' ? `${window.location.origin}/` : '/';

  // ---------------------------------------------------------------------------
  // Locked View: Full-Screen Centered PIN Gate
  // ---------------------------------------------------------------------------
  if (!isUnlocked) {
    return (
      <div
        className="min-h-screen w-full bg-[#EEF3FA] flex flex-col no-print"
        role="region"
        aria-label="해볼 수학 관리자 로그인"
      >
        <header className="h-14 bg-[#132B4F] text-white px-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="h-8.5 px-3 rounded-[4px] bg-white text-[#132B4F] hover:bg-[#E6EEF8] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>학습자 화면으로 돌아가기</span>
            </button>
            <span className="text-sm font-bold text-[#C7DCF6] hidden sm:inline">
              해볼 수학 관리자
            </span>
          </div>
          <a
            href={standaloneUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="h-8 px-2.5 rounded-[4px] border border-white/25 bg-white/10 hover:bg-white/20 text-xs font-semibold text-white inline-flex items-center gap-1"
          >
            <span aria-hidden="true">🌐</span>
            <span>독립웹</span>
          </a>
        </header>

        <div className="flex-1 flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-white border border-[#B8C9DF] rounded-[6px] shadow-[0_8px_28px_rgba(19,43,79,0.12)] overflow-hidden">
            <div className="px-4 py-3 bg-[#132B4F] text-white flex items-center gap-2">
              <Lock className="w-4 h-4 text-[#BFD4F0]" />
              <h2 className="text-sm font-bold">관리자 전용 화면 잠금 해제</h2>
            </div>
            <form onSubmit={handleUnlockSubmit} className="p-5 space-y-3.5">
              <div className="space-y-0.5">
                <p className="text-sm font-bold text-[#102340]">비밀번호 입력</p>
                <p className="text-xs text-[#5A708D]">4자리 입력 시 자동으로 열립니다 (초기값: 0000)</p>
              </div>
              <div className="space-y-1.5">
                <input
                  type="password"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  autoFocus
                  maxLength={Math.max(4, getStoredPin().length)}
                  value={pinInput}
                  onChange={e => {
                    const nextVal = e.target.value;
                    const expected = getStoredPin();
                    if (nextVal.trim() === expected) {
                      setIsUnlocked(true);
                      setPinInput('');
                      setPinError('');
                      return;
                    }
                    if (nextVal.length >= expected.length) {
                      setPinError('비밀번호가 일치하지 않습니다.');
                      setPinInput('');
                      return;
                    }
                    setPinInput(nextVal);
                    if (pinError) setPinError('');
                  }}
                  placeholder="4자리 숫자 입력"
                  className="w-full h-10 px-3 rounded-[4px] border border-[#B8C9DF] focus:border-[#132B4F] focus:outline-none text-sm font-mono tracking-[0.35em] text-center text-[#102340] bg-white"
                />
                {pinError && (
                  <p className="text-xs font-semibold text-rose-600">{pinError}</p>
                )}
              </div>
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="h-9.5 px-4 rounded-[4px] border border-[#B8C9DF] bg-white hover:bg-[#F4F7FC] text-xs font-semibold text-[#3E5573] cursor-pointer"
                >
                  돌아가기
                </button>
                <button
                  type="submit"
                  className="flex-1 h-9.5 px-4 rounded-[4px] border border-[#0E213D] bg-[#132B4F] hover:bg-[#0E213D] text-white text-xs font-bold cursor-pointer transition-colors"
                >
                  관리자 화면 열기
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // Unlocked View: Full-Screen 3-Pane Admin Console
  // ---------------------------------------------------------------------------
  const isPublicOpen = activeUnitInfo.isPublicOpen;

  return (
    <div
      className="min-h-screen lg:h-screen w-full bg-[#EEF3FA] text-[#102340] flex flex-col lg:overflow-hidden no-print"
      role="region"
      aria-label="해볼 수학 관리자 콘솔"
    >
      {/* Top Full-Width Admin Header Bar */}
      <header className="bg-[#132B4F] text-white px-3 sm:px-4 py-2 border-b border-[#0B1C36] shrink-0 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* Left: Return to Learner Screen + Brand */}
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={onClose}
              className="h-8.5 px-3 rounded-[4px] bg-white text-[#132B4F] hover:bg-[#E6EEF8] text-xs font-extrabold inline-flex items-center gap-1.5 shadow-xs cursor-pointer transition-colors shrink-0 active:scale-95"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>학습자 화면으로 돌아가기</span>
            </button>

            <div className="hidden md:flex items-center gap-1.5 min-w-0">
              <Unlock className="w-3.5 h-3.5 text-[#93C5FD] shrink-0" />
              <h1 className="text-sm font-extrabold tracking-tight truncate">
                해볼 수학 관리자
              </h1>
            </div>

            {/* Status Summary Counters (Read-only code whitelist) */}
            <div className="flex items-center gap-1.5 text-[11.5px] font-bold pl-1">
              <span className="px-2 py-1 rounded-[4px] bg-white/12 border border-white/20 text-white tabular-nums">
                전체 {summary.totalUnits}
              </span>
              <span className="px-2 py-1 rounded-[4px] bg-[#065F46]/90 border border-[#34D399]/50 text-[#D1FAE5] tabular-nums">
                공개 {summary.openUnits}
              </span>
            </div>
          </div>

          {/* Right: Admin View Tabs + Backup + Lock */}
          <div className="flex items-center gap-1 sm:gap-1.5 flex-wrap">
            <div className="flex items-center bg-white/10 p-0.5 rounded-[4px] border border-white/15">
              {(
                [
                  { id: 'manage', label: '단원 관리', icon: LayoutGrid },
                  { id: 'backup', label: '백업/복원', icon: DatabaseBackup },
                  { id: 'pdf', label: 'PDF', icon: Download },
                  { id: 'blog', label: '블로그', icon: PenTool },
                  { id: 'plan', label: '기획안', icon: FileText },
                ] as const
              ).map(tab => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`h-7 px-2 sm:px-2.5 rounded-[3px] text-[11.5px] font-bold inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-white text-[#132B4F] shadow-xs'
                        : 'text-[#DCE6F4] hover:bg-white/15 hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <a
              href={standaloneUrl}
              target="_blank"
              rel="noopener noreferrer"
              title={`독립 웹 새 창 열기 (${standaloneUrl})`}
              className="h-8 px-2 rounded-[4px] border border-white/20 bg-white/10 hover:bg-white/20 text-xs font-semibold text-white hidden xl:inline-flex items-center gap-1"
            >
              <span aria-hidden="true">🌐</span>
              <span>독립웹</span>
            </a>

            <button
              type="button"
              onClick={handleLock}
              className="h-8 px-2.5 rounded-[4px] border border-white/20 bg-white/10 hover:bg-white/20 text-xs font-semibold text-white inline-flex items-center gap-1 cursor-pointer"
              title="관리자 잠금 후 학습자 화면으로 이동"
            >
              <Lock className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">잠금</span>
            </button>
          </div>
        </div>
      </header>

      {/* ===================================================================== */}
      {/* TAB 1: FULL-SCREEN 3-PANE UNIT / STEP MANAGER + LIVE STUDENT PREVIEW */}
      {/* ===================================================================== */}
      {activeTab === 'manage' && (
        <div className="flex-1 flex flex-col lg:overflow-hidden">
          {/* Mobile / Tablet Pane Switcher (< lg) */}
          <div className="lg:hidden grid grid-cols-3 bg-white border-b border-[#CBD8EA] shrink-0">
            {[
              { id: 'units' as const, label: '1. 전체 단원' },
              { id: 'items' as const, label: '2. 차시 목록' },
              { id: 'preview' as const, label: '3. 학생 미리보기' },
            ].map(p => (
              <button
                key={p.id}
                type="button"
                onClick={() => setMobilePane(p.id)}
                className={`py-2.5 text-xs font-bold border-b-2 transition-colors cursor-pointer ${
                  mobilePane === p.id
                    ? 'border-[#132B4F] text-[#132B4F] bg-[#F4F8FD]'
                    : 'border-transparent text-[#64748B]'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* 3-Column Full-Width Grid */}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-[320px_minmax(340px,1fr)_minmax(440px,1.15fr)] lg:overflow-hidden">
            {/* --------------------------------------------------------------- */}
            {/* [1단 좌측 패널]: 전체 단원 및 카테고리 목록 + 검색 + 학년·계통 일괄 스위치 */}
            {/* --------------------------------------------------------------- */}
            <aside
              className={`${
                mobilePane === 'units' ? 'flex' : 'hidden'
              } lg:flex flex-col bg-white border-r border-[#CBD8EA] lg:overflow-hidden`}
            >
              {/* Search & Domain Filter / Batch Controls */}
              <div className="p-3 border-b border-[#DCE6F3] bg-[#F8FAFD] space-y-2 shrink-0">
                {/* Keyword Quick Search */}
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-[#64748B] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="단원·학년·차시 키워드 검색..."
                    className="w-full h-8.5 pl-8 pr-7 rounded-[4px] border border-[#CBD8EA] bg-white text-xs text-[#102340] placeholder:text-[#94A3B8] focus:border-[#132B4F] focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="검색어 지우기"
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#102340] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Domain Filter Chips */}
                <div className="flex items-center gap-1 flex-wrap">
                  <button
                    type="button"
                    onClick={() => setDomainFilter('all')}
                    className={`h-6.5 px-2 rounded-[4px] text-[11px] font-bold border cursor-pointer transition-colors ${
                      domainFilter === 'all'
                        ? 'bg-[#132B4F] border-[#0E213D] text-white'
                        : 'bg-white border-[#CBD8EA] text-[#3E5573] hover:bg-[#EDF3FB]'
                    }`}
                  >
                    전체 계통
                  </button>
                  {CURRICULUM_DOMAINS.map(dom => (
                    <button
                      key={dom.id}
                      type="button"
                      onClick={() => setDomainFilter(dom.id)}
                      className={`h-6.5 px-2 rounded-[4px] text-[11px] font-bold border cursor-pointer transition-colors ${
                        domainFilter === dom.id
                          ? 'bg-[#132B4F] border-[#0E213D] text-white'
                          : 'bg-white border-[#CBD8EA] text-[#3E5573] hover:bg-[#EDF3FB]'
                      }`}
                    >
                      {dom.shortLabel}
                    </button>
                  ))}
                </div>

              </div>

              {/* Scrollable Grade-Term & Unit Tree */}
              <div className="flex-1 overflow-y-auto divide-y divide-[#E6EEF8]">
                {groupedCatalog.map(({ tab, allOrderedUnits, filteredUnits }) => {
                  if (filteredUnits.length === 0) return null;
                  const gradeOpenCount = allOrderedUnits.filter(u =>
                    isPublicUnitOpen(tab.id, u.id)
                  ).length;

                  return (
                    <div key={tab.id} className="py-1.5">
                      {/* Grade-Term Header */}
                      <div className="px-3 py-1.5 flex items-center justify-between gap-2 bg-[#F4F7FC]/80">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="text-[12px] font-extrabold text-[#132B4F]">
                            {tab.top} {tab.sub}
                          </span>
                          <span className="text-[10.5px] font-mono font-bold text-[#5A708D] tabular-nums">
                            ({allOrderedUnits.length}단원)
                          </span>
                        </div>
                        {gradeOpenCount > 0 && (
                          <span className="px-1.5 py-0.5 rounded-[3px] bg-[#DCFCE7] text-[#166534] text-[10px] font-bold shrink-0">
                            공개 {gradeOpenCount}
                          </span>
                        )}
                      </div>

                      {/* Units in Grade-Term */}
                      <div className="mt-0.5 space-y-0.5 px-1.5">
                        {filteredUnits.map(unit => {
                          const unitKey = makeUnitKey(tab.id, unit.id);
                          const unitOpen = isPublicUnitOpen(tab.id, unit.id);
                          const domain = getUnitDomain(tab.id, unit);
                          const isSelected =
                            selectedGradeTerm === tab.id && selectedUnitId === unit.id;
                          const realIdx = allOrderedUnits.findIndex(u => u.id === unit.id);
                          const orderedIds = allOrderedUnits.map(u => u.id);
                          const hasConcept = Boolean(getUnitConceptSheet(tab.id, unit.id));

                          return (
                            <div
                              key={unitKey}
                              onClick={() => {
                                setSelectedGradeTerm(tab.id);
                                setSelectedUnitId(unit.id);
                                setPreviewIsConcept(false);
                                setMobilePane('items');
                              }}
                              className={`group rounded-[4px] px-2 py-1.5 flex items-center justify-between gap-1.5 cursor-pointer border transition-colors ${
                                isSelected
                                  ? 'bg-[#E6EEF9] border-[#132B4F] shadow-[inset_3px_0_0_#132B4F]'
                                  : 'bg-white border-transparent hover:bg-[#F4F8FD]'
                              }`}
                            >
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-1 min-w-0">
                                  <span
                                    className={`text-[12px] truncate ${
                                      isSelected
                                        ? 'text-[#132B4F] font-extrabold'
                                        : 'text-[#1E293B] font-bold'
                                    }`}
                                  >
                                    {unit.shortName}
                                  </span>
                                </div>
                                <div className="flex items-center gap-1 mt-0.5">
                                  <span
                                    className={`px-1 py-[1px] rounded-[3px] border text-[9.5px] font-bold ${DOMAIN_BADGE_STYLE[domain]}`}
                                  >
                                    {DOMAIN_SHORT_NAME[domain]}
                                  </span>
                                  <span className="text-[10px] text-[#64748B] tabular-nums">
                                    {unit.steps.length}차시
                                  </span>
                                  {hasConcept && (
                                    <span className="text-[9.5px] font-bold text-[#1D4ED8] bg-[#EFF6FF] px-1 rounded-[2px]">
                                      개념1장
                                    </span>
                                  )}
                                  {unitOpen && (
                                    <span className="text-[9.5px] font-bold text-[#166534] bg-[#DCFCE7] px-1 rounded-[2px]">
                                      공개
                                    </span>
                                  )}
                                </div>
                              </div>

                              {/* Order Arrows */}
                              <div
                                className="flex items-center gap-1 shrink-0"
                                onClick={e => e.stopPropagation()}
                              >
                                <div className="flex flex-col">
                                  <button
                                    type="button"
                                    disabled={realIdx <= 0}
                                    aria-label={`${unit.shortName} 위로 이동`}
                                    title="노출 순서 위로"
                                    onClick={() =>
                                      onUpdateAdminConfig(
                                        moveUnitOrderConfig(
                                          adminConfig,
                                          tab.id,
                                          orderedIds,
                                          realIdx,
                                          'up'
                                        )
                                      )
                                    }
                                    className="w-5 h-3.5 flex items-center justify-center rounded-t-[2px] border border-[#CBD8EA] bg-white hover:bg-[#E6EEF8] text-[#3E5573] disabled:opacity-25 disabled:cursor-not-allowed cursor-pointer"
                                  >
                                    <ChevronUp className="w-3 h-3" />
                                  </button>
                                  <button
                                    type="button"
                                    disabled={realIdx >= allOrderedUnits.length - 1}
                                    aria-label={`${unit.shortName} 아래로 이동`}
                                    title="노출 순서 아래로"
                                    onClick={() =>
                                      onUpdateAdminConfig(
                                        moveUnitOrderConfig(
                                          adminConfig,
                                          tab.id,
                                          orderedIds,
                                          realIdx,
                                          'down'
                                        )
                                      )
                                    }
                                    className="w-5 h-3.5 flex items-center justify-center rounded-b-[2px] border-x border-b border-[#CBD8EA] bg-white hover:bg-[#E6EEF8] text-[#3E5573] disabled:opacity-25 disabled:cursor-not-allowed cursor-pointer"
                                  >
                                    <ChevronDown className="w-3 h-3" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </aside>

            {/* --------------------------------------------------------------- */}
            {/* [2단 중앙 패널]: 선택된 단원의 항목(차시) 리스트                    */}
            {/* --------------------------------------------------------------- */}
            <section
              className={`${
                mobilePane === 'items' ? 'flex' : 'hidden'
              } lg:flex flex-col bg-[#F8FAFD] border-r border-[#CBD8EA] lg:overflow-hidden`}
            >
              {/* Selected Unit Header */}
              <div className="p-3.5 bg-white border-b border-[#DCE6F3] space-y-2.5 shrink-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="px-1.5 py-0.5 rounded-[3px] bg-[#132B4F] text-white text-[10.5px] font-bold">
                        {selectedGradeTerm}학기
                      </span>
                      <span
                        className={`px-1.5 py-0.5 rounded-[3px] border text-[10.5px] font-bold ${DOMAIN_BADGE_STYLE[activeUnitInfo.domain]}`}
                      >
                        {DOMAIN_SHORT_NAME[activeUnitInfo.domain]}
                      </span>
                      <span
                        className={`px-1.5 py-0.5 rounded-[3px] text-[10.5px] font-bold ${
                          isPublicOpen
                            ? 'bg-[#DCFCE7] text-[#166534]'
                            : 'bg-[#E2E8F0] text-[#475569]'
                        }`}
                      >
                        {isPublicOpen ? '공개 단원' : '관리자 전용'}
                      </span>
                    </div>
                    <h2 className="text-base font-extrabold text-[#102340] mt-1 truncate">
                      {activeUnitInfo.unit.fullName}
                    </h2>
                  </div>
                </div>

                {/* Mode Switch */}
                <div className="flex items-center justify-between gap-2 flex-wrap pt-1 border-t border-[#E8EFF8]">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        setPreviewMode('cumulative');
                        setPreviewIsConcept(false);
                      }}
                      className={`h-7 px-2 rounded-[4px] text-[11px] font-bold inline-flex items-center gap-1 border cursor-pointer ${
                        !previewIsConcept && previewMode === 'cumulative'
                          ? 'bg-[#132B4F] border-[#0E213D] text-white'
                          : 'bg-white border-[#CBD8EA] text-[#132B4F] hover:bg-[#EDF3FB]'
                      }`}
                    >
                      <Layers className="w-3 h-3" />
                      <span>누적연산</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPreviewMode('drill');
                        setPreviewIsConcept(false);
                      }}
                      className={`h-7 px-2 rounded-[4px] text-[11px] font-bold inline-flex items-center gap-1 border cursor-pointer ${
                        !previewIsConcept && previewMode === 'drill'
                          ? 'bg-[#132B4F] border-[#0E213D] text-white'
                          : 'bg-white border-[#CBD8EA] text-[#132B4F] hover:bg-[#EDF3FB]'
                      }`}
                    >
                      <Repeat className="w-3 h-3" />
                      <span>반복연산</span>
                    </button>
                    {activeUnitInfo.conceptSheet && (
                      <button
                        type="button"
                        onClick={() => {
                          setPreviewIsConcept(true);
                          setMobilePane('preview');
                        }}
                        className={`h-7 px-2 rounded-[4px] text-[11px] font-bold inline-flex items-center gap-1 border cursor-pointer ${
                          previewIsConcept
                            ? 'bg-[#132B4F] border-[#0E213D] text-white'
                            : 'bg-white border-[#CBD8EA] text-[#132B4F] hover:bg-[#EDF3FB]'
                        }`}
                      >
                        <BookOpen className="w-3 h-3" />
                        <span>개념 1장</span>
                      </button>
                    )}
                  </div>

                  <span className="text-[11px] font-bold text-[#5A708D] tabular-nums">
                    총 {activeUnitInfo.orderedSteps.length}차시
                  </span>
                </div>
              </div>

              {/* Scrollable Step Items List */}
              <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
                {activeUnitInfo.orderedSteps.map((step, idx) => {
                  const isSelected = !previewIsConcept && activeStep.id === step.id;
                  const orderedStepIds = activeUnitInfo.orderedSteps.map(s => s.id);
                  const isSpecial = step.title.includes('[특화]');
                  const isComp = step.title.includes('[종합]');

                  return (
                    <div
                      key={step.id}
                      onClick={() => {
                        setSelectedStepId(step.id);
                        setPreviewIsConcept(false);
                        setMobilePane('preview');
                      }}
                      className={`rounded-[5px] p-2.5 border transition-all cursor-pointer flex items-center justify-between gap-2.5 ${
                        isSelected
                          ? 'bg-white border-[#132B4F] ring-2 ring-[#132B4F]/15 shadow-xs'
                          : 'bg-white border-[#DCE6F3] hover:border-[#94B4D8] hover:bg-[#FAFCFF]'
                      }`}
                    >
                      {/* Index + Title + Example */}
                      <div className="flex items-start gap-2.5 min-w-0 flex-1">
                        <span
                          className={`w-6 h-6 rounded-[4px] text-[11px] font-extrabold font-mono tabular-nums flex items-center justify-center shrink-0 mt-0.5 ${
                            isSelected
                              ? 'bg-[#132B4F] text-white'
                              : 'bg-[#EDF3FB] text-[#132B4F]'
                          }`}
                        >
                          {idx + 1}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-[13px] leading-snug font-bold truncate text-[#102340]">
                              {step.title}
                            </span>
                            {isSpecial && (
                              <span className="px-1.5 py-[1px] rounded-[3px] bg-[#FEF3C7] text-[#92400E] text-[10px] font-bold shrink-0">
                                특화
                              </span>
                            )}
                            {isComp && (
                              <span className="px-1.5 py-[1px] rounded-[3px] bg-[#EDE9FE] text-[#5B21B6] text-[10px] font-bold shrink-0">
                                종합
                              </span>
                            )}
                          </div>
                          {step.example && (
                            <p className="text-[11px] text-[#64748B] truncate mt-0.5">
                              {step.example}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Order Arrows */}
                      <div
                        className="flex items-center gap-1.5 shrink-0"
                        onClick={e => e.stopPropagation()}
                      >
                        <div className="flex items-center gap-0.5">
                          <button
                            type="button"
                            disabled={idx === 0}
                            aria-label={`${step.title} 위로 이동`}
                            title="순서 위로"
                            onClick={() =>
                              onUpdateAdminConfig(
                                moveStepOrderConfig(
                                  adminConfig,
                                  activeUnitInfo.unitKey,
                                  orderedStepIds,
                                  idx,
                                  'up'
                                )
                              )
                            }
                            className="w-6 h-6 rounded-[3px] border border-[#CBD8EA] bg-white hover:bg-[#E6EEF8] text-[#3E5573] flex items-center justify-center disabled:opacity-25 disabled:cursor-not-allowed cursor-pointer"
                          >
                            <ChevronUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === activeUnitInfo.orderedSteps.length - 1}
                            aria-label={`${step.title} 아래로 이동`}
                            title="순서 아래로"
                            onClick={() =>
                              onUpdateAdminConfig(
                                moveStepOrderConfig(
                                  adminConfig,
                                  activeUnitInfo.unitKey,
                                  orderedStepIds,
                                  idx,
                                  'down'
                                )
                              )
                            }
                            className="w-6 h-6 rounded-[3px] border border-[#CBD8EA] bg-white hover:bg-[#E6EEF8] text-[#3E5573] flex items-center justify-center disabled:opacity-25 disabled:cursor-not-allowed cursor-pointer"
                          >
                            <ChevronDown className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* --------------------------------------------------------------- */}
            {/* [3단 우측 패널]: 실제 학생 화면 실시간 미리보기                    */}
            {/* --------------------------------------------------------------- */}
            <section
              className={`${
                mobilePane === 'preview' ? 'flex' : 'hidden'
              } lg:flex flex-col bg-[#E5EDF7] lg:overflow-hidden`}
            >
              {/* Preview Top Bar */}
              <div className="px-3.5 py-2.5 bg-white border-b border-[#CBD8EA] flex items-center justify-between gap-2 flex-wrap shrink-0">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] font-extrabold text-[#132B4F]">
                      실시간 학생 화면 미리보기
                    </span>
                    <span
                      className={`px-1.5 py-0.5 rounded-[3px] text-[10px] font-bold ${
                        isPublicOpen
                          ? 'bg-[#DCFCE7] text-[#166534] border border-[#BBF7D0]'
                          : 'bg-[#EEF2F6] text-[#475569] border border-[#CBD5E1]'
                      }`}
                    >
                      {isPublicOpen
                        ? '학생 화면 공개'
                        : '관리자 미리보기'}
                    </span>
                  </div>
                  <p className="text-[11.5px] font-bold text-[#3E5573] truncate mt-0.5">
                    {previewIsConcept && activeUnitInfo.conceptSheet
                      ? `${selectedGradeTerm}학기 ${activeUnitInfo.unit.shortName} · 개념 1장`
                      : `${selectedGradeTerm}학기 ${activeUnitInfo.unit.shortName} · ${activeStep.title}`}
                  </p>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  {!previewIsConcept && (
                    <>
                      <button
                        type="button"
                        onClick={() => setPreviewShowAnswers(prev => !prev)}
                        className={`h-7 px-2 rounded-[4px] border text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                          previewShowAnswers
                            ? 'bg-[#E11D48] border-[#BE123C] text-white'
                            : 'bg-white border-[#CBD8EA] text-[#1E3F70] hover:bg-[#EFF6FF]'
                        }`}
                      >
                        {previewShowAnswers ? (
                          <EyeOff className="w-3 h-3" />
                        ) : (
                          <Eye className="w-3 h-3 text-[#2563EB]" />
                        )}
                        <span>{previewShowAnswers ? '숨김' : '정답'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPreviewSeed(s => s + 1)}
                        className="h-7 px-2 rounded-[4px] border border-[#BFDBFE] bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1D4ED8] text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <RefreshCw className="w-3 h-3" />
                        <span>바꾸기</span>
                      </button>
                    </>
                  )}

                  <button
                    type="button"
                    disabled={!isPublicOpen}
                    title={
                      isPublicOpen
                        ? '이 차시로 학습자 화면 바로 이동'
                        : '코드에 공개 등록된 단원만 학생 화면으로 열 수 있습니다'
                    }
                    onClick={() => {
                      if (!isPublicOpen) return;
                      onOpenInLearnerView(selectedGradeTerm, activeStep, previewMode);
                      onClose();
                    }}
                    className="h-7 px-2.5 rounded-[4px] bg-[#132B4F] hover:bg-[#0E213D] disabled:bg-[#CBD5E1] disabled:text-[#64748B] disabled:cursor-not-allowed text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <ExternalLink className="w-3 h-3" />
                    <span>학생 화면 열기</span>
                  </button>
                </div>
              </div>

              {/* Scaled Live Worksheet / Concept Sheet Preview Canvas */}
              <div
                ref={previewContainerRef}
                className="flex-1 overflow-y-auto overflow-x-hidden p-3 flex justify-center items-start"
              >
                <div
                  style={{
                    width: `${Math.round(804 * previewScale)}px`,
                    minHeight: `${Math.round(1130 * previewScale)}px`,
                  }}
                  className="relative shrink-0"
                >
                  <div
                    style={{
                      width: '804px',
                      transform: `scale(${previewScale})`,
                      transformOrigin: 'top left',
                    }}
                    className="pointer-events-auto shadow-[0_8px_28px_rgba(19,43,79,0.16)] rounded-[4px] bg-white overflow-hidden"
                  >
                    {previewIsConcept && activeUnitInfo.conceptSheet ? (
                      <ConceptSheetView
                        sheet={activeUnitInfo.conceptSheet}
                        headerConfig={headerConfig}
                      />
                    ) : (
                      <WorksheetView
                        problems={previewData.problems}
                        target={activeStep}
                        showAllAnswers={previewShowAnswers}
                        setShowAllAnswers={setPreviewShowAnswers}
                        includeTeacherAnswerPrint={false}
                        setIncludeTeacherAnswerPrint={() => {}}
                        onRegenerate={() => setPreviewSeed(s => s + 1)}
                        onPrint={() => {}}
                        onDownloadPdf={() => {}}
                        isExportingPdf={false}
                        worksheetMode={previewMode}
                        headerConfig={headerConfig}
                        pregeneratedGrade2Worksheet={previewData.grade2Worksheet}
                      />
                    )}
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 2: ADMIN SETTINGS JSON BACKUP / RESTORE                           */}
      {/* ===================================================================== */}
      {activeTab === 'backup' && (
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="max-w-3xl mx-auto bg-white border border-[#B8C9DF] rounded-[6px] shadow-xs p-5 space-y-5">
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#DCE6F3]">
              <div>
                <h2 className="text-base font-extrabold text-[#102340] flex items-center gap-2">
                  <DatabaseBackup className="w-4.5 h-4.5 text-[#132B4F]" />
                  관리자 설정 JSON 백업 · 복원
                </h2>
                <p className="text-xs text-[#5A708D] mt-1">
                  단원·차시 노출 순서 설정을 JSON으로 복사하거나 파일로 저장해 다른 기기에 옮길 수 있습니다. 공개 단원 범위는 코드에서 고정 관리됩니다.
                </p>
              </div>
              <div className="text-right shrink-0 text-[11px] font-bold text-[#3E5573]">
                <div>단원 순서: {Object.keys(adminConfig.unitOrderByGrade).length}개 학기</div>
                <div>차시 순서: {Object.keys(adminConfig.stepOrderByUnit).length}개 단원</div>
              </div>
            </div>

            {backupFeedback && (
              <div
                className={`px-3.5 py-2.5 rounded-[4px] border text-xs font-bold ${
                  backupFeedback.type === 'ok'
                    ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
                    : 'bg-[#FFF1F2] border-[#FECDD3] text-[#BE123C]'
                }`}
              >
                {backupFeedback.msg}
              </div>
            )}

            {/* Step 1: Export / Copy */}
            <section className="space-y-2.5">
              <h3 className="text-xs font-extrabold text-[#132B4F] flex items-center gap-1.5">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                1. 현재 설정 내보내기 (백업)
              </h3>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyBackupJson}
                  className="h-9 px-3.5 rounded-[4px] bg-[#132B4F] hover:bg-[#0E213D] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>설정 JSON 복사</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadBackupJson}
                  className="h-9 px-3.5 rounded-[4px] border border-[#B8C9DF] bg-[#F4F7FC] hover:bg-[#E6EEF8] text-[#132B4F] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>.json 파일 저장</span>
                </button>
              </div>
              <pre className="p-3 rounded-[4px] bg-[#F8FAFD] border border-[#DCE6F3] text-[11px] font-mono text-[#334155] overflow-x-auto max-h-40">
                {JSON.stringify(adminConfig, null, 2)}
              </pre>
            </section>

            {/* Step 2: Import / Restore */}
            <section className="space-y-2.5 pt-3 border-t border-[#DCE6F3]">
              <h3 className="text-xs font-extrabold text-[#132B4F] flex items-center gap-1.5">
                <Upload className="w-3.5 h-3.5" />
                2. 다른 기기 설정 불러오기 (복원)
              </h3>
              <textarea
                value={jsonImportText}
                onChange={e => setJsonImportText(e.target.value)}
                rows={4}
                placeholder='복사해 둔 JSON 텍스트를 여기에 붙여넣으세요... (예: {"version":1,...})'
                className="w-full p-2.5 rounded-[4px] border border-[#B8C9DF] focus:border-[#132B4F] focus:outline-none text-xs font-mono bg-white"
              />
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleImportBackupJson}
                  className="h-9 px-3.5 rounded-[4px] bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>붙여넣은 JSON 적용</span>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json,.json"
                  onChange={handleUploadBackupFile}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="h-9 px-3.5 rounded-[4px] border border-[#B8C9DF] bg-white hover:bg-[#F4F7FC] text-[#132B4F] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>.json 파일 불러오기</span>
                </button>
              </div>
            </section>

            {/* Step 3: Safe Reset */}
            <section className="pt-3 border-t border-[#DCE6F3] flex items-center justify-between gap-3 flex-wrap">
              <div className="text-xs text-[#64748B]">
                모든 단원·차시 순서 변경을 해제하고 기본 순서로 되돌립니다.
              </div>
              <button
                type="button"
                onClick={handleResetAllConfig}
                className={`h-8.5 px-3 rounded-[4px] border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                  confirmResetArmed
                    ? 'bg-[#E11D48] border-[#BE123C] text-white'
                    : 'bg-white border-[#FCA5A5] text-[#BE123C] hover:bg-[#FFF1F2]'
                }`}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>
                  {confirmResetArmed ? '한 번 더 누르면 초기화 실행' : '모든 설정 기본값 초기화'}
                </span>
              </button>
            </section>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 3: EXISTING A4 PDF EXPORT + PIN SETTINGS (PRESERVED 100%)         */}
      {/* ===================================================================== */}
      {activeTab === 'pdf' && (
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="max-w-3xl mx-auto bg-white border border-[#B8C9DF] rounded-[6px] shadow-xs p-5 space-y-5">
            <section className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-[#102340]">A4 PDF 저장</h3>
                <span className="text-xs text-[#5A708D] truncate">
                  {currentWorksheetLabel}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  { variant: 'blank' as const, title: '빈 문제지', desc: '학생용 A4 1장' },
                  { variant: 'filled_answers' as const, title: '정답 포함', desc: '교사용 원본' },
                  { variant: 'bottom_strip' as const, title: '하단 1줄 정답', desc: '작은 글씨 정답' },
                ].map(item => (
                  <button
                    key={item.variant}
                    type="button"
                    disabled={isExportingPdf}
                    onClick={() => onExportPdf(item.variant)}
                    className="p-3 rounded-[4px] border border-[#D0DCEB] bg-[#F4F7FC] hover:bg-[#E6EEF8] hover:border-[#132B4F] text-left flex items-center justify-between gap-2 cursor-pointer transition-colors disabled:opacity-50"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#102340] truncate">
                        {item.title}
                      </div>
                      <div className="text-[11px] text-[#5A708D] truncate">
                        {item.desc}
                      </div>
                    </div>
                    <span className="h-7 px-2.5 rounded-[3px] border border-[#0E213D] bg-[#132B4F] text-white text-[11px] font-bold inline-flex items-center gap-1 shrink-0">
                      <Download className="w-3 h-3" />
                      {isExportingPdf ? '...' : 'PDF'}
                    </span>
                  </button>
                ))}
              </div>
            </section>

            <section className="pt-4 border-t border-[#D0DCEB] space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#3E5573]">
                <KeyRound className="w-3.5 h-3.5 text-[#1E3F70]" />
                <span>비밀번호 변경</span>
              </div>
              <form onSubmit={handleSaveNewPin} className="flex items-center gap-1.5 max-w-sm">
                <input
                  type="password"
                  inputMode="numeric"
                  value={newPin}
                  onChange={e => setNewPin(e.target.value)}
                  placeholder="새 비밀번호 (4자리+)"
                  className="flex-1 h-8.5 px-2.5 rounded-[3px] border border-[#B8C9DF] text-xs font-mono focus:border-[#132B4F] focus:outline-none bg-white"
                />
                <button
                  type="submit"
                  className="h-8.5 px-3 rounded-[3px] border border-[#B8C9DF] bg-[#F4F7FC] hover:bg-[#E6EEF8] text-xs font-semibold text-[#132B4F] cursor-pointer shrink-0 transition-colors"
                >
                  변경
                </button>
              </form>
              {pinSavedMsg && (
                <p className="text-[11px] font-semibold text-[#1E3F70]">{pinSavedMsg}</p>
              )}
            </section>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 4: EXISTING BLOG EXPORT TAB (PRESERVED 100%)                      */}
      {/* ===================================================================== */}
      {activeTab === 'blog' && (
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 lg:p-5">
          <div className="w-full max-w-[1640px] mx-auto bg-white border border-[#B8C9DF] rounded-[6px] shadow-xs p-4 sm:p-5">
            <CreatorBlogTab
              defaultGradeTerm={selectedGradeTerm}
              defaultUnitId={selectedUnitId}
              onSelectUnit={(gt, uid) => {
                setSelectedGradeTerm(gt);
                setSelectedUnitId(uid);
              }}
              onExportUnitPdf={onExportUnitPdf}
              isExportingUnitPdf={isExportingUnitPdf}
              unitPdfProgress={unitPdfProgress}
            />
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 5: EXISTING ROADMAP PLAN (PRESERVED 100%)                         */}
      {/* ===================================================================== */}
      {activeTab === 'plan' && (
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="max-w-3xl mx-auto bg-white border border-[#B8C9DF] rounded-[6px] shadow-xs p-5 space-y-3 text-xs text-[#243B5A] leading-relaxed">
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#D0DCEB]">
              <h3 className="text-sm font-bold text-[#102340]">
                해볼 에듀 운영·배포 기획안
              </h3>
              <button
                type="button"
                onClick={handleCopyPlan}
                className="h-7.5 px-2.5 rounded-[3px] border border-[#0E213D] bg-[#132B4F] hover:bg-[#0E213D] text-white text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0 transition-colors"
              >
                {copiedPlan ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedPlan ? '복사됨' : '복사'}</span>
              </button>
            </div>

            <section className="p-3 rounded-[4px] bg-[#F4F7FC] border border-[#D0DCEB] space-y-2">
              <h4 className="font-bold text-[#102340] flex items-center gap-1.5">
                <Link2 className="w-3.5 h-3.5 text-[#1E3F70] shrink-0" />
                1. 허브(해볼클래스) 중심 4개 서비스 연결
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                <div className="p-2 rounded-[3px] bg-white border border-[#D0DCEB]">
                  <span className="font-bold text-[#102340]">① 해볼 한국어</span> · 본계정 공식 배포
                </div>
                <div className="p-2 rounded-[3px] bg-white border border-[#D0DCEB]">
                  <span className="font-bold text-[#102340]">② 해볼 누적연산</span> · 본계정 1~6학년 확장
                </div>
                <div className="p-2 rounded-[3px] bg-white border border-[#D0DCEB] sm:col-span-2">
                  <span className="font-bold text-[#102340]">③ J-man한글 + ④ J-man수학</span> · 부계정 1곳 합본 배포
                </div>
              </div>
            </section>

            <section className="p-3 rounded-[4px] bg-white border border-[#D0DCEB] space-y-1.5">
              <h4 className="font-bold text-[#102340] flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#1E3F70] shrink-0" />
                2. 계정·배포 전략
              </h4>
              <ul className="space-y-1 text-[#3E5573] list-disc pl-4">
                <li><strong>본계정(2슬롯)</strong>: 해볼 한국어 + 해볼 누적연산(허브 겸용)</li>
                <li><strong>부계정(1곳 통합)</strong>: J-man한글 프로젝트 내 J-man수학(개념포카) 합류 · 결제 1곳 최소화</li>
              </ul>
            </section>

            <section className="p-3 rounded-[4px] bg-[#F4F7FC] border border-[#D0DCEB] space-y-1">
              <h4 className="font-bold text-[#102340] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#1E3F70] shrink-0" />
                3. 쇼츠 스튜디오 연계
              </h4>
              <p className="text-[#3E5573]">
                J-man한글 쇼츠 스튜디오로 J-man수학 개념포카 카드까지 쇼츠화 확장
              </p>
            </section>

            <section className="p-3 rounded-[4px] bg-white border border-[#D0DCEB] space-y-1">
              <h4 className="font-bold text-[#102340] flex items-center gap-1.5">
                <GitBranch className="w-3.5 h-3.5 text-[#1E3F70] shrink-0" />
                4. 설계·백업 원칙
              </h4>
              <ul className="space-y-1 text-[#3E5573] list-disc pl-4">
                <li><strong>코드 통일</strong>: 1-1~6-2 학년·단원 번호 일치</li>
                <li><strong>백업/확장</strong>: GitHub Private 백업 · 5개 이상 시 Vercel 정적 배포</li>
              </ul>
            </section>
          </div>
        </div>
      )}
    </div>
  );
};
