/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  ArrowLeft,
  Lock,
  Download,
  FileText,
  Copy,
  Check,
  PenTool,
  RotateCcw,
  X,
  Eye,
  EyeOff,
  RefreshCw,
  BookOpen,
  Layers,
  Repeat,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  SearchCheck,
  PanelLeftOpen,
  PanelLeftClose,
  ClipboardList,
  FileCheck2,
  Printer,
  List,
} from 'lucide-react';
import {
  GRADE_TERM_TABS,
  getUnitsForGrade,
  QuickUnitConfig,
} from '../services/unitCatalog';
import {
  computeMasterCurriculumStats,
  getMasterCurriculumBySemester,
} from '../services/masterCurriculum';
import {
  AdminCatalogConfig,
  isPublicUnitOpen,
} from '../services/adminConfig';
import {
  ADMIN_SESSION_STORAGE_KEY,
  clearStoredAdminToken,
  fetchAdminAuthStatus,
  getStoredAdminToken,
  loginAdminPasscode,
  logoutAdminSession,
  purgeLegacyLocalAdminSecrets,
  saveStoredAdminToken,
} from '../services/adminAuth';
import { generateProblemsByMode, WorksheetMode } from '../services/generator';
import {
  getGrade2Worksheet,
  Grade2WorksheetData,
} from '../services/multiplicationGrade2';
import {
  getUnitConceptSheet,
  getG2DrillSplitConceptSheet,
  UnitConceptSheetConfig,
} from '../services/conceptSheets';
import { DEFAULT_HEADER_CONFIG, WorksheetHeaderConfig } from '../services/teacherPrefs';
import { Problem, TargetAnalysis } from '../types/math';
import { CreatorBlogTab, UnitPdfProgress } from './CreatorBlogTab';
import {
  VacationBundleExportPayload,
  VacationBundleTab,
} from './VacationBundleTab';
import { saveSelectedVacationGradeTerm } from '../services/vacationBundle';
import { WorksheetView } from './WorksheetView';
import { ConceptSheetView } from './ConceptSheetView';
import { CurriculumMasterPaper } from './CurriculumMasterPaper';
import { SemesterSummaryTab } from './SemesterSummaryTab';
import { triggerMultiPagePrint } from '../services/printService';
import { DecodedQrAnswerKey } from '../services/qrAnswerKey';

export type PdfExportVariant = 'blank' | 'filled_answers' | 'bottom_strip';
type AdminTabId = 'preview' | 'vacation' | 'summary' | 'blog' | 'pdf' | 'plan';
type G2ConceptVariant = 'default' | '2-5' | '6-9';
type PlanSubTabId = 'paper' | 'memo';

interface AdminPreviewState {
  gradeTerm: string;
  unitId: number;
  mode: WorksheetMode;
  stepId: string;
  isConcept: boolean;
  g2ConceptVariant: G2ConceptVariant;
}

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
    includeAnswers: boolean,
    bundleLabel?: string,
    customConceptSheet?: UnitConceptSheetConfig
  ) => void;
  isExportingUnitPdf: boolean;
  unitPdfProgress: UnitPdfProgress | null;
  adminConfig?: AdminCatalogConfig;
  onUpdateAdminConfig?: (next: AdminCatalogConfig) => void;
  headerConfig?: WorksheetHeaderConfig;
  onOpenInLearnerView?: (gradeTerm: string, target: TargetAnalysis, mode: WorksheetMode) => void;
  onPrintVacationBundle?: (payload: VacationBundleExportPayload) => void;
  onExportVacationBundlePdf?: (payload: VacationBundleExportPayload) => void;
  onOpenAnswerQr?: (data: DecodedQrAnswerKey) => void;
}

const ADMIN_ACTIVE_TAB_KEY = 'hb_admin_active_tab_v2';
const ADMIN_PREVIEW_STATE_KEY = 'hb_admin_preview_state_v1';
const ADMIN_PREVIEW_MENU_OPEN_KEY = 'hb_admin_preview_menu_open_v1';
const ADMIN_PLAN_SUBTAB_KEY = 'hb_admin_plan_subtab_v1';
const ADMIN_PLAN_MEMO_KEY = 'hb_admin_plan_memo_v1';

const DEFAULT_PLAN_TEXT = `[해볼 에듀 통합 제작·배포 기획안]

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

function loadActiveTab(): AdminTabId {
  try {
    const saved = localStorage.getItem(ADMIN_ACTIVE_TAB_KEY);
    if (
      saved === 'preview' ||
      saved === 'vacation' ||
      saved === 'summary' ||
      saved === 'blog' ||
      saved === 'pdf' ||
      saved === 'plan'
    ) {
      return saved;
    }
    return 'preview';
  } catch {
    return 'preview';
  }
}

function loadPreviewState(fallbackGrade: string, fallbackUnitId: number): AdminPreviewState {
  const defaults: AdminPreviewState = {
    gradeTerm: fallbackGrade,
    unitId: fallbackUnitId,
    mode: 'cumulative',
    stepId: '',
    isConcept: false,
    g2ConceptVariant: 'default',
  };
  try {
    const raw = localStorage.getItem(ADMIN_PREVIEW_STATE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<AdminPreviewState>;
    const validGrade = GRADE_TERM_TABS.some(t => t.id === parsed.gradeTerm)
      ? (parsed.gradeTerm as string)
      : fallbackGrade;
    const validMode: WorksheetMode = parsed.mode === 'drill' ? 'drill' : 'cumulative';
    const validVariant: G2ConceptVariant =
      parsed.g2ConceptVariant === '2-5' || parsed.g2ConceptVariant === '6-9'
        ? parsed.g2ConceptVariant
        : 'default';
    return {
      gradeTerm: validGrade,
      unitId: typeof parsed.unitId === 'number' ? parsed.unitId : fallbackUnitId,
      mode: validMode,
      stepId: typeof parsed.stepId === 'string' ? parsed.stepId : '',
      isConcept: Boolean(parsed.isConcept),
      g2ConceptVariant: validVariant,
    };
  } catch {
    return defaults;
  }
}

function savePreviewState(state: AdminPreviewState): void {
  try {
    localStorage.setItem(ADMIN_PREVIEW_STATE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage errors
  }
}

function loadPlanMemo(): string {
  try {
    const saved = localStorage.getItem(ADMIN_PLAN_MEMO_KEY);
    return saved !== null ? saved : DEFAULT_PLAN_TEXT;
  } catch {
    return DEFAULT_PLAN_TEXT;
  }
}

const ADMIN_TABS: Array<{
  id: AdminTabId;
  label: string;
  mobileLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'preview', label: '학습지 검수', mobileLabel: '검수', icon: SearchCheck },
  { id: 'vacation', label: '방학용 묶음', mobileLabel: '방학', icon: BookOpen },
  { id: 'summary', label: '학기 총정리', mobileLabel: '총정리', icon: FileCheck2 },
  { id: 'blog', label: '블로그', mobileLabel: '블로그', icon: PenTool },
  { id: 'pdf', label: 'PDF 저장', mobileLabel: 'PDF', icon: Download },
  { id: 'plan', label: '현황·메모', mobileLabel: '현황', icon: ClipboardList },
];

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
  headerConfig = DEFAULT_HEADER_CONFIG,
  onOpenInLearnerView,
  onPrintVacationBundle,
  onExportVacationBundlePdf,
  onOpenAnswerQr,
}) => {
  const [adminToken, setAdminToken] = useState<string | null>(() => getStoredAdminToken());
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);
  const [authLoading, setAuthLoading] = useState<boolean>(true);
  const [cfManagedNotice, setCfManagedNotice] = useState<boolean>(false);
  const [authStatusRefreshTick, setAuthStatusRefreshTick] = useState<number>(0);
  const [isSubmittingAuth, setIsSubmittingAuth] = useState<boolean>(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  const [activeTab, setActiveTab] = useState<AdminTabId>(() => loadActiveTab());
  const [summaryJumpGradeTerm, setSummaryJumpGradeTerm] = useState<string | null>(null);
  const [vacationJumpTick, setVacationJumpTick] = useState<number>(0);
  const previewSheetContainerRef = useRef<HTMLDivElement>(null);

  const handlePrintAdminPreview = () => {
    const container = previewSheetContainerRef.current;
    if (!container) return;
    const sheetEls = Array.from(
      container.querySelectorAll('.worksheet-page')
    ) as HTMLElement[];
    if (sheetEls.length === 0) return;
    triggerMultiPagePrint(
      sheetEls.map(sheetEl => ({
        html: sheetEl.innerHTML,
        hasTeacherAnswers: sheetEl.classList.contains('has-teacher-answers'),
        isUnifiedWorksheet: sheetEl.classList.contains('unified-worksheet-sheet'),
      }))
    );
  };

  const [planMemo, setPlanMemo] = useState<string>(() => loadPlanMemo());
  const [copiedPlan, setCopiedPlan] = useState(false);
  const [planSubTab, setPlanSubTab] = useState<PlanSubTabId>(() => {
    try {
      return localStorage.getItem(ADMIN_PLAN_SUBTAB_KEY) === 'memo' ? 'memo' : 'paper';
    } catch {
      return 'paper';
    }
  });
  const [previewMenuOpen, setPreviewMenuOpen] = useState<boolean>(() => {
    try {
      return localStorage.getItem(ADMIN_PREVIEW_MENU_OPEN_KEY) === '1';
    } catch {
      return false;
    }
  });

  const masterSemesters = useMemo(() => getMasterCurriculumBySemester(), []);
  const masterStats = useMemo(
    () => computeMasterCurriculumStats(masterSemesters),
    [masterSemesters]
  );

  // Clean 1-Column Worksheet & Concept Sheet Inspector (All 1-1 ~ 6-2 units including locked/unreleased)
  const initialPreview = useMemo(
    () => loadPreviewState(currentGradeTerm, currentUnitId),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );
  const [previewGradeTerm, setPreviewGradeTerm] = useState<string>(initialPreview.gradeTerm);
  const [previewUnitId, setPreviewUnitId] = useState<number>(initialPreview.unitId);
  const [previewMode, setPreviewMode] = useState<WorksheetMode>(initialPreview.mode);
  const [previewStepId, setPreviewStepId] = useState<string>(initialPreview.stepId);
  const [previewIsConcept, setPreviewIsConcept] = useState<boolean>(initialPreview.isConcept);
  const [g2ConceptVariant, setG2ConceptVariant] = useState<G2ConceptVariant>(
    initialPreview.g2ConceptVariant
  );
  const [previewShowAnswers, setPreviewShowAnswers] = useState<boolean>(false);
  const [previewContinuous, setPreviewContinuous] = useState<boolean>(false);
  const [previewSeed, setPreviewSeed] = useState<number>(0);

  // Persist active tab, left menu toggle & plan subtab across refreshes & learner round-trips
  useEffect(() => {
    try {
      localStorage.setItem(ADMIN_ACTIVE_TAB_KEY, activeTab);
    } catch {
      // ignore storage errors
    }
  }, [activeTab]);

  useEffect(() => {
    try {
      localStorage.setItem(ADMIN_PREVIEW_MENU_OPEN_KEY, previewMenuOpen ? '1' : '0');
    } catch {
      // ignore storage errors
    }
  }, [previewMenuOpen]);

  // Purge any legacy PIN remnants and verify stored 12h signed token against server on open
  useEffect(() => {
    purgeLegacyLocalAdminSecrets();
    if (!isOpen) return;
    let cancelled = false;
    const tokenToVerify = getStoredAdminToken() ?? adminToken;
    setAuthLoading(true);
    setPinError('');
    fetchAdminAuthStatus(tokenToVerify)
      .then(status => {
        if (cancelled) return;
        setCfManagedNotice(Boolean(status.cfManagedNotice));
        if (status.configured && status.authenticated && tokenToVerify) {
          setAdminToken(tokenToVerify);
          setIsUnlocked(true);
        } else {
          setIsUnlocked(false);
          if (tokenToVerify && !status.authenticated) {
            clearStoredAdminToken();
            setAdminToken(null);
          }
        }
      })
      .catch(() => {
        if (cancelled) return;
        setIsUnlocked(false);
        setCfManagedNotice(false);
        setPinError('서버 인증 상태를 확인하지 못했습니다. 잠시 후 다시 시도해 주세요.');
      })
      .finally(() => {
        if (!cancelled) setAuthLoading(false);
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, authStatusRefreshTick]);

  // Sync immediate lock across tabs if '관리자 잠금' is clicked in another tab
  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key !== ADMIN_SESSION_STORAGE_KEY) return;
      if (!e.newValue) {
        setAdminToken(null);
        setIsUnlocked(false);
        if (isOpen) {
          onClose();
        }
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [isOpen, onClose]);

  useEffect(() => {
    try {
      localStorage.setItem(ADMIN_PLAN_SUBTAB_KEY, planSubTab);
    } catch {
      // ignore storage errors
    }
  }, [planSubTab]);

  // Clear transient unlock input errors when closing
  useEffect(() => {
    if (!isOpen) {
      setPinInput('');
      setPinError('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  // Resolved Preview Unit, Steps & Concept Sheet
  const previewGradeUnits = useMemo(
    () => getUnitsForGrade(previewGradeTerm, previewMode),
    [previewGradeTerm, previewMode]
  );

  const previewUnit = useMemo(() => {
    return previewGradeUnits.find(u => u.id === previewUnitId) || previewGradeUnits[0];
  }, [previewGradeUnits, previewUnitId]);

  const previewSteps = previewUnit.steps;

  const activePreviewStepIndex = useMemo(() => {
    const idx = previewSteps.findIndex(s => s.id === previewStepId);
    return idx >= 0 ? idx : 0;
  }, [previewSteps, previewStepId]);

  const activePreviewStep = previewSteps[activePreviewStepIndex] || previewSteps[0];

  const isPreviewUnitPublic = isPublicUnitOpen(previewGradeTerm, previewUnit.id);
  const isG2MulUnit = previewGradeTerm === '2-2' && previewUnit.id === 2;

  const activeConceptSheet = useMemo<UnitConceptSheetConfig | null>(() => {
    if (isG2MulUnit && g2ConceptVariant !== 'default') {
      return getG2DrillSplitConceptSheet(g2ConceptVariant);
    }
    return getUnitConceptSheet(previewGradeTerm, previewUnit.id);
  }, [previewGradeTerm, previewUnit.id, isG2MulUnit, g2ConceptVariant]);

  const hasAnyConceptSheet = Boolean(getUnitConceptSheet(previewGradeTerm, previewUnit.id));

  // Auto-fallback out of concept mode if switching to a unit without a concept sheet
  useEffect(() => {
    if (previewIsConcept && !hasAnyConceptSheet) {
      setPreviewIsConcept(false);
    }
  }, [previewIsConcept, hasAnyConceptSheet]);

  // Persist preview inspector state
  useEffect(() => {
    savePreviewState({
      gradeTerm: previewGradeTerm,
      unitId: previewUnit.id,
      mode: previewMode,
      stepId: activePreviewStep?.id || '',
      isConcept: previewIsConcept && hasAnyConceptSheet,
      g2ConceptVariant,
    });
  }, [
    previewGradeTerm,
    previewUnit.id,
    previewMode,
    activePreviewStep?.id,
    previewIsConcept,
    hasAnyConceptSheet,
    g2ConceptVariant,
  ]);

  // Generate live preview worksheet only when on preview tab and not in concept view
  const previewData = useMemo<{
    problems: Problem[];
    grade2Worksheet?: Grade2WorksheetData;
  }>(() => {
    if (activeTab !== 'preview' || previewIsConcept || previewContinuous || !activePreviewStep) {
      return { problems: [] };
    }
    void previewSeed;
    const isG2 = activePreviewStep.id.startsWith('g2_');
    return {
      problems: generateProblemsByMode(activePreviewStep, previewMode),
      grade2Worksheet: isG2 ? getGrade2Worksheet(activePreviewStep.id) : undefined,
    };
  }, [activeTab, previewIsConcept, previewContinuous, activePreviewStep, previewMode, previewSeed]);

  // Generate all steps of the currently selected unit when continuous view is active
  const previewContinuousSheets = useMemo<
    Array<{
      step: TargetAnalysis;
      index: number;
      problems: Problem[];
      grade2Worksheet?: Grade2WorksheetData;
    }>
  >(() => {
    if (activeTab !== 'preview' || previewIsConcept || !previewContinuous) {
      return [];
    }
    void previewSeed;
    return previewSteps.map((step, index) => {
      const isG2 = step.id.startsWith('g2_');
      return {
        step,
        index,
        problems: generateProblemsByMode(step, previewMode),
        grade2Worksheet: isG2 ? getGrade2Worksheet(step.id) : undefined,
      };
    });
  }, [activeTab, previewIsConcept, previewContinuous, previewSteps, previewMode, previewSeed]);

  if (!isOpen) return null;

  const handleUnlockSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmittingAuth) return;
    const trimmed = pinInput.trim();
    if (!trimmed) {
      setPinError('비밀번호를 입력해 주세요.');
      return;
    }
    setIsSubmittingAuth(true);
    setPinError('');
    try {
      const result = await loginAdminPasscode(trimmed);
      if (result.ok) {
        saveStoredAdminToken(result.token);
        setAdminToken(result.token);
        setCfManagedNotice(false);
        setIsUnlocked(true);
        setPinInput('');
        setPinError('');
      } else {
        if (result.code === 'CF_ENV_MISSING') {
          setCfManagedNotice(true);
        }
        setPinError(result.error);
        setPinInput('');
      }
    } catch {
      setPinError('서버 인증 요청에 실패했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setIsSubmittingAuth(false);
    }
  };

  const handleLock = async () => {
    const tokenToClear = adminToken ?? getStoredAdminToken();
    clearStoredAdminToken();
    setAdminToken(null);
    setIsUnlocked(false);
    setPinInput('');
    setPinError('');
    await logoutAdminSession(tokenToClear);
    onClose();
  };

  const handlePlanMemoChange = (val: string) => {
    setPlanMemo(val);
    try {
      localStorage.setItem(ADMIN_PLAN_MEMO_KEY, val);
    } catch {
      // ignore storage errors
    }
  };

  const handleResetPlanMemo = () => {
    setPlanMemo(DEFAULT_PLAN_TEXT);
    try {
      localStorage.removeItem(ADMIN_PLAN_MEMO_KEY);
    } catch {
      // ignore storage errors
    }
  };

  const handleCopyPlan = async () => {
    try {
      await navigator.clipboard.writeText(planMemo);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = planMemo;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedPlan(true);
    setTimeout(() => setCopiedPlan(false), 2000);
  };

  const handlePreviewGradeChange = (nextGrade: string) => {
    setPreviewGradeTerm(nextGrade);
    const units = getUnitsForGrade(nextGrade, previewMode);
    if (units[0]) {
      setPreviewUnitId(units[0].id);
      setPreviewStepId(units[0].steps[0]?.id || '');
    }
    setPreviewIsConcept(false);
    setG2ConceptVariant('default');
  };

  const handlePreviewUnitChange = (nextUnitId: number) => {
    setPreviewUnitId(nextUnitId);
    const unit = previewGradeUnits.find(u => u.id === nextUnitId);
    setPreviewStepId(unit?.steps[0]?.id || '');
    setPreviewIsConcept(false);
    setG2ConceptVariant('default');
  };

  const handleSelectUnitFromMasterList = (
    targetGradeTerm: string,
    targetUnitId: number,
    closeMobileDrawer = false
  ) => {
    const units = getUnitsForGrade(targetGradeTerm, previewMode);
    const matched = units.find(u => u.id === targetUnitId);
    if (!matched) return;
    setPreviewGradeTerm(targetGradeTerm);
    setPreviewUnitId(matched.id);
    setPreviewStepId(matched.steps[0]?.id || '');
    setPreviewIsConcept(false);
    setG2ConceptVariant('default');
    setActiveTab('preview');
    if (closeMobileDrawer && typeof window !== 'undefined' && window.innerWidth < 1024) {
      setPreviewMenuOpen(false);
    }
  };

  const isPlanCustomized = planMemo !== DEFAULT_PLAN_TEXT;

  // ---------------------------------------------------------------------------
  // Locked View: Cloudflare Workers ADMIN_PASSCODE Gate
  // ---------------------------------------------------------------------------
  if (!isUnlocked) {
    return (
      <div
        className="min-h-screen w-full bg-[#EEF3FA] flex flex-col no-print"
        role="region"
        aria-label="해볼 수학 관리자 로그인"
      >
        <header className="h-12 bg-[#132B4F] text-white px-3 sm:px-5 flex items-center justify-between shadow-xs">
          <button
            type="button"
            onClick={onClose}
            className="h-9 px-3 rounded-[5px] bg-white text-[#132B4F] hover:bg-[#E6EEF8] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>학습자 화면</span>
          </button>
          <span className="text-xs font-bold text-[#C7DCF6]">해볼 수학 관리자</span>
        </header>

        <div className="flex-1 flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-white border border-[#B8C9DF] rounded-[6px] shadow-[0_8px_24px_rgba(19,43,79,0.1)] overflow-hidden">
            <div className="px-4 py-3 bg-[#132B4F] text-white flex items-center gap-2">
              <Lock className="w-4 h-4 text-[#BFD4F0]" />
              <h2 className="text-sm font-bold">
                {authLoading
                  ? '인증 상태 확인 중'
                  : cfManagedNotice
                    ? '환경 변수 설정 필요'
                    : '관리자 잠금 해제'}
              </h2>
            </div>

            {authLoading ? (
              <div className="p-6 text-center">
                <p className="text-xs font-semibold text-[#5A708D]">
                  관리자 인증 상태를 확인하고 있습니다...
                </p>
              </div>
            ) : cfManagedNotice ? (
              <div className="p-5 space-y-4">
                <div className="space-y-1.5">
                  <p className="text-sm font-bold text-[#102340]">
                    관리자 비밀번호가 설정되지 않았습니다
                  </p>
                  <p className="text-xs text-[#3E5573] leading-relaxed">
                    Cloudflare <span className="font-bold text-[#132B4F]">설정 → 변수 및 비밀</span>
                    에 <span className="font-mono font-bold text-[#132B4F]">ADMIN_PASSCODE</span>를
                    추가해 주세요.
                  </p>
                </div>
                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={onClose}
                    className="h-10 px-4 rounded-[5px] border border-[#B8C9DF] bg-white hover:bg-[#F4F7FC] text-xs font-semibold text-[#3E5573] cursor-pointer whitespace-nowrap"
                  >
                    돌아가기
                  </button>
                  <button
                    type="button"
                    onClick={() => setAuthStatusRefreshTick(t => t + 1)}
                    className="flex-1 h-10 px-4 rounded-[5px] bg-[#132B4F] hover:bg-[#0E213D] text-white text-xs font-bold cursor-pointer transition-colors whitespace-nowrap"
                  >
                    다시 확인
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleUnlockSubmit} className="p-5 space-y-4">
                <div className="space-y-0.5">
                  <p className="text-sm font-bold text-[#102340]">비밀번호 입력</p>
                  <p className="text-xs text-[#5A708D]">
                    관리자 비밀번호를 입력하고 열기를 눌러 주세요
                  </p>
                </div>
                <div className="space-y-1.5">
                  <input
                    type="password"
                    autoComplete="current-password"
                    autoFocus
                    maxLength={64}
                    value={pinInput}
                    onChange={e => {
                      setPinInput(e.target.value);
                      if (pinError) setPinError('');
                    }}
                    placeholder="비밀번호 입력 후 Enter"
                    className="w-full h-11 px-3 rounded-[5px] border border-[#B8C9DF] focus:border-[#132B4F] focus:outline-none text-base font-mono tracking-[0.2em] text-center text-[#102340] bg-white"
                  />
                  {pinError && (
                    <p className="text-xs font-semibold text-rose-600">{pinError}</p>
                  )}
                </div>
                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={onClose}
                    className="h-10 px-4 rounded-[5px] border border-[#B8C9DF] bg-white hover:bg-[#F4F7FC] text-xs font-semibold text-[#3E5573] cursor-pointer whitespace-nowrap"
                  >
                    돌아가기
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmittingAuth}
                    className="flex-1 h-10 px-4 rounded-[5px] bg-[#132B4F] hover:bg-[#0E213D] disabled:opacity-60 text-white text-xs font-bold cursor-pointer transition-colors whitespace-nowrap"
                  >
                    {isSubmittingAuth ? '확인 중...' : '열기'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // Unlocked View: Streamlined Mobile & PC Admin Workspace
  // ---------------------------------------------------------------------------
  return (
    <div
      className="min-h-screen w-full bg-[#EEF3FA] text-[#102340] flex flex-col no-print"
      role="region"
      aria-label="해볼 수학 관리자 콘솔"
    >
      {/* Compact Sticky Top Navigation (1 crisp row on PC, 1 row + clean 4-col tab strip on Mobile) */}
      <header className="sticky top-0 z-30 bg-[#132B4F] text-white border-b border-[#0B1C36] shadow-xs">
        <div className="max-w-[1480px] mx-auto h-12 px-3 sm:px-5 flex items-center justify-between gap-3">
          {/* Left: Return to Learner Screen */}
          <div className="flex items-center gap-3 min-w-0 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="h-9 px-3 rounded-[5px] bg-white text-[#132B4F] hover:bg-[#E6EEF8] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap shrink-0 active:scale-95"
            >
              <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
              <span className="sm:hidden">학습자</span>
              <span className="hidden sm:inline">학습자 화면</span>
            </button>
            <span className="hidden lg:inline text-sm font-bold text-[#DCE8F8] whitespace-nowrap">
              해볼 수학 관리자
            </span>
          </div>

          {/* Center (Desktop md+): Clean 4-Tab Switcher */}
          <nav
            aria-label="관리자 메뉴"
            className="hidden md:flex items-center gap-1 bg-white/10 p-1 rounded-[5px] border border-white/15"
          >
            {ADMIN_TABS.map(tab => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`h-7.5 px-3 rounded-[4px] text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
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
          </nav>

          {/* Right: Explicit Admin Lock (for shared PCs) */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleLock}
              className="h-9 px-2.5 sm:px-3 rounded-[5px] border border-white/25 bg-white/10 hover:bg-white/20 text-xs font-semibold text-white inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap shrink-0"
              title="관리자 인증을 즉시 해제하고 학습자 화면으로 이동"
            >
              <Lock className="w-3.5 h-3.5 shrink-0" />
              <span>관리자 잠금</span>
            </button>
          </div>
        </div>

        {/* Mobile 6-Column Tab Strip (zero clipping, 44px touch targets) */}
        <nav
          aria-label="관리자 모바일 메뉴"
          className="md:hidden grid grid-cols-6 bg-white border-t border-[#CBD8EA]"
        >
          {ADMIN_TABS.map(tab => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`h-11 px-1 text-xs font-bold inline-flex items-center justify-center gap-1 border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'border-[#132B4F] text-[#132B4F] bg-[#F4F8FD]'
                    : 'border-transparent text-[#64748B]'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{tab.mobileLabel}</span>
              </button>
            );
          })}
        </nav>

      </header>

      {/* Main Content Viewport */}
      <main className="flex-1 w-full max-w-[1480px] mx-auto px-3 sm:px-5 py-4 sm:py-5">
        {/* TAB 1: FULL-CATALOG WORKSHEET & CONCEPT SHEET INSPECTOR (Including Unreleased Units + Left All-Units Menu) */}
        {activeTab === 'preview' && (
          <div className="flex items-start gap-4">
            {/* Desktop Sticky Left Sidebar (1-1-1 through 6-2-6 Unit Titles + ✓ Checkmarks) */}
            {previewMenuOpen && (
              <aside
                aria-label="전 학기 단원 목록"
                className="hidden lg:flex flex-col w-[264px] shrink-0 sticky top-[64px] max-h-[calc(100vh-84px)] bg-white border border-[#D0DCEB] rounded-[6px] overflow-hidden"
              >
                <div className="px-3 py-2.5 bg-[#F4F7FC] border-b border-[#D8E2F0] flex items-center justify-between gap-2 shrink-0">
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-[#132B4F] truncate">
                      전 학기 단원 ({masterStats.builtUnits}/{masterStats.totalUnits})
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setPlanSubTab('paper');
                        setActiveTab('plan');
                      }}
                      title="전 학기 현황표(A4 1장) 열기"
                      className="h-7 px-2 rounded-[4px] border border-[#CBD8EA] bg-white hover:bg-[#EAF1FB] text-[10.5px] font-bold text-[#1D4ED8] cursor-pointer whitespace-nowrap"
                    >
                      1장 현황표
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewMenuOpen(false)}
                      aria-label="메뉴 접기"
                      title="메뉴 접기"
                      className="w-7 h-7 rounded-[4px] hover:bg-[#E2EAF4] text-[#475569] inline-flex items-center justify-center cursor-pointer"
                    >
                      <PanelLeftClose className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto divide-y divide-[#EEF3FA]">
                  {masterSemesters.map(sem => (
                    <div key={sem.gradeTerm}>
                      <div className="sticky top-0 z-10 px-3 py-1 bg-[#F8FAFD] border-b border-[#E8EFF8] flex items-center justify-between text-[10.5px] font-extrabold text-[#3E5573]">
                        <span>{sem.gradeTerm} ({sem.label})</span>
                        <span className="tabular-nums text-[#64748B]">
                          {sem.builtCount}/{sem.totalCount}
                        </span>
                      </div>
                      <ul className="py-0.5">
                        {sem.units.map(u => {
                          const isCurrent =
                            u.isBuilt &&
                            previewGradeTerm === u.gradeTerm &&
                            previewUnit.id === u.unitId;
                          if (u.isBuilt) {
                            return (
                              <li key={`${u.gradeTerm}-${u.unitId}`}>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleSelectUnitFromMasterList(u.gradeTerm, u.unitId, false)
                                  }
                                  className={`w-full px-3 py-1.5 text-left flex items-center gap-2 transition-colors cursor-pointer ${
                                    isCurrent
                                      ? 'bg-[#EAF1FB] text-[#132B4F] font-extrabold border-l-[3px] border-[#132B4F] pl-[9px]'
                                      : 'text-[#102340] font-semibold hover:bg-[#F4F8FD]'
                                  }`}
                                >
                                  <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[2.8] shrink-0" />
                                  <span className="text-xs truncate">
                                    {u.unitId}. {u.title}
                                  </span>
                                </button>
                              </li>
                            );
                          }
                          return (
                            <li
                              key={`${u.gradeTerm}-${u.unitId}`}
                              className="px-3 py-1.5 flex items-center gap-2 text-[#94A3B8] select-none"
                              title="미제작 단원"
                            >
                              <span className="w-3.5 h-3.5 shrink-0 inline-block" aria-hidden="true" />
                              <span className="text-xs truncate">
                                {u.unitId}. {u.title}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              </aside>
            )}

            {/* Mobile Slide-Over Left Drawer (< lg) */}
            {previewMenuOpen && (
              <div
                className="lg:hidden fixed inset-0 z-50 flex"
                role="dialog"
                aria-modal="true"
                aria-label="전 학기 단원 목록"
              >
                <div
                  className="fixed inset-0 bg-[#0F172A]/45"
                  onClick={() => setPreviewMenuOpen(false)}
                />
                <aside className="relative z-10 w-[285px] max-w-[85vw] h-full bg-white shadow-xl flex flex-col">
                  <div className="px-3.5 py-3 bg-[#132B4F] text-white flex items-center justify-between gap-2 shrink-0">
                    <div>
                      <div className="text-xs font-extrabold">
                        전 학기 단원 목록 ({masterStats.builtUnits}/{masterStats.totalUnits})
                      </div>
                      <div className="text-[10.5px] text-[#BFD4F0]">
                        ✓ 표시 단원을 누르면 바로 검수합니다
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPreviewMenuOpen(false)}
                      aria-label="메뉴 닫기"
                      className="w-8 h-8 rounded-[4px] bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex-1 overflow-y-auto divide-y divide-[#EEF3FA]">
                    {masterSemesters.map(sem => (
                      <div key={sem.gradeTerm}>
                        <div className="sticky top-0 z-10 px-3.5 py-1.5 bg-[#F4F7FC] border-b border-[#E2EAF4] flex items-center justify-between text-[11px] font-extrabold text-[#3E5573]">
                          <span>{sem.gradeTerm} ({sem.label})</span>
                          <span className="tabular-nums text-[#64748B]">
                            {sem.builtCount}/{sem.totalCount}
                          </span>
                        </div>
                        <ul className="py-0.5">
                          {sem.units.map(u => {
                            const isCurrent =
                              u.isBuilt &&
                              previewGradeTerm === u.gradeTerm &&
                              previewUnit.id === u.unitId;
                            if (u.isBuilt) {
                              return (
                                <li key={`${u.gradeTerm}-${u.unitId}`}>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleSelectUnitFromMasterList(u.gradeTerm, u.unitId, true)
                                    }
                                    className={`w-full px-3.5 py-2 text-left flex items-center gap-2 transition-colors cursor-pointer ${
                                      isCurrent
                                        ? 'bg-[#EAF1FB] text-[#132B4F] font-extrabold border-l-[3px] border-[#132B4F] pl-[11px]'
                                        : 'text-[#102340] font-semibold hover:bg-[#F4F8FD]'
                                    }`}
                                  >
                                    <Check className="w-4 h-4 text-emerald-600 stroke-[2.8] shrink-0" />
                                    <span className="text-[13px] truncate">
                                      {u.unitId}. {u.title}
                                    </span>
                                  </button>
                                </li>
                              );
                            }
                            return (
                              <li
                                key={`${u.gradeTerm}-${u.unitId}`}
                                className="px-3.5 py-2 flex items-center gap-2 text-[#94A3B8] select-none"
                              >
                                <span className="w-4 h-4 shrink-0 inline-block" aria-hidden="true" />
                                <span className="text-[13px] truncate">
                                  {u.unitId}. {u.title}
                                </span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ))}
                  </div>
                </aside>
              </div>
            )}

            {/* Main Inspector Column */}
            <div className="flex-1 min-w-0 max-w-[920px] mx-auto space-y-3.5">
              {/* Compact Top Selector Bar with Left '메뉴 펼치기' Toggle */}
              <section className="bg-white border border-[#D0DCEB] rounded-[6px] p-3.5 sm:p-4 space-y-3">
                {/* Row 0: Left Menu Toggle + Quick Master Paper Jump */}
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#E2EAF4]">
                  <button
                    type="button"
                    onClick={() => setPreviewMenuOpen(prev => !prev)}
                    className={`h-9 px-3 rounded-[5px] border text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
                      previewMenuOpen
                        ? 'bg-[#132B4F] border-[#0E213D] text-white'
                        : 'bg-[#F4F7FC] border-[#B8C9DF] text-[#132B4F] hover:bg-[#E6EEF8]'
                    }`}
                  >
                    {previewMenuOpen ? (
                      <>
                        <PanelLeftClose className="w-4 h-4 shrink-0" />
                        <span>메뉴 접기</span>
                      </>
                    ) : (
                      <>
                        <PanelLeftOpen className="w-4 h-4 shrink-0" />
                        <span>메뉴 펼치기</span>
                        <span className="text-[11px] font-bold text-[#1D4ED8] tabular-nums">
                          ({masterStats.builtUnits}/{masterStats.totalUnits})
                        </span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setPlanSubTab('paper');
                      setActiveTab('plan');
                    }}
                    className="h-9 px-3 rounded-[5px] border border-[#CBD8EA] bg-white hover:bg-[#F4F7FC] text-xs font-bold text-[#3E5573] inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
                  >
                    <ClipboardList className="w-3.5 h-3.5 text-[#132B4F]" />
                    <span>전 학기 1장 현황표</span>
                  </button>
                </div>

                {/* Row 1: Grade · Unit · Step/Concept Variant Selectors */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                  <div className="sm:col-span-3">
                    <label className="block text-[11px] font-bold text-[#3E5573] mb-1">
                      학년 · 학기 (전체 12학기)
                    </label>
                    <select
                      value={previewGradeTerm}
                      onChange={e => handlePreviewGradeChange(e.target.value)}
                      className="w-full h-10 px-2.5 rounded-[5px] border border-[#B8C9DF] bg-white text-[13px] font-semibold text-[#102340] focus:border-[#132B4F] focus:outline-none"
                    >
                      {GRADE_TERM_TABS.map(tab => (
                        <option key={tab.id} value={tab.id}>
                          {tab.id} ({tab.top} {tab.sub})
                        </option>
                      ))}
                    </select>
                  </div>

                <div className="sm:col-span-4">
                  <label className="block text-[11px] font-bold text-[#3E5573] mb-1">
                    단원 ({isPreviewUnitPublic ? '공개 중' : '미공개 검수용'})
                  </label>
                  <select
                    value={previewUnit.id}
                    onChange={e => handlePreviewUnitChange(Number(e.target.value))}
                    className="w-full h-10 px-2.5 rounded-[5px] border border-[#B8C9DF] bg-white text-[13px] font-semibold text-[#102340] focus:border-[#132B4F] focus:outline-none"
                  >
                    {previewGradeUnits.map(u => {
                      const open = isPublicUnitOpen(previewGradeTerm, u.id);
                      const hasConcept = Boolean(getUnitConceptSheet(previewGradeTerm, u.id));
                      return (
                        <option key={u.id} value={u.id}>
                          {open ? '[공개] ' : '[미공개] '}
                          {u.shortName} ({u.steps.length}차시{hasConcept ? '·개념' : ''})
                        </option>
                      );
                    })}
                  </select>
                </div>

                <div className="sm:col-span-5">
                  {previewIsConcept && isG2MulUnit ? (
                    <>
                      <label className="block text-[11px] font-bold text-[#3E5573] mb-1">
                        개념 1장 종류
                      </label>
                      <select
                        value={g2ConceptVariant}
                        onChange={e => setG2ConceptVariant(e.target.value as G2ConceptVariant)}
                        className="w-full h-10 px-2.5 rounded-[5px] border border-[#B8C9DF] bg-white text-[13px] font-semibold text-[#102340] focus:border-[#132B4F] focus:outline-none"
                      >
                        <option value="default">기본 개념 1장 (대표 6장)</option>
                        <option value="2-5">2~5단 합본용 개념 1장</option>
                        <option value="6-9">6~9단 합본용 개념 1장</option>
                      </select>
                    </>
                  ) : (
                    <>
                      <label className="block text-[11px] font-bold text-[#3E5573] mb-1 tabular-nums">
                        차시 ({activePreviewStepIndex + 1} / {previewSteps.length})
                      </label>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          disabled={previewIsConcept || activePreviewStepIndex <= 0}
                          onClick={() => {
                            const prev = previewSteps[activePreviewStepIndex - 1];
                            if (prev) {
                              setPreviewStepId(prev.id);
                              if (previewContinuous) {
                                document
                                  .getElementById(`admin-continuous-step-${prev.id}`)
                                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                              }
                            }
                          }}
                          aria-label="이전 차시"
                          className="w-9 h-10 rounded-[5px] border border-[#B8C9DF] bg-white hover:bg-[#EDF3FB] text-[#132B4F] flex items-center justify-center shrink-0 disabled:opacity-35 cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <select
                          disabled={previewIsConcept}
                          value={activePreviewStep?.id || ''}
                          onChange={e => {
                            const nextId = e.target.value;
                            setPreviewStepId(nextId);
                            setPreviewIsConcept(false);
                            if (previewContinuous) {
                              document
                                .getElementById(`admin-continuous-step-${nextId}`)
                                ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                            }
                          }}
                          className="flex-1 min-w-0 h-10 px-2.5 rounded-[5px] border border-[#B8C9DF] bg-white text-[13px] font-semibold text-[#102340] focus:border-[#132B4F] focus:outline-none disabled:bg-[#F1F5F9] disabled:text-[#64748B]"
                        >
                          {previewSteps.map((s, idx) => (
                            <option key={s.id} value={s.id}>
                              {idx + 1}차시 · {s.title}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          disabled={
                            previewIsConcept ||
                            activePreviewStepIndex >= previewSteps.length - 1
                          }
                          onClick={() => {
                            const next = previewSteps[activePreviewStepIndex + 1];
                            if (next) {
                              setPreviewStepId(next.id);
                              if (previewContinuous) {
                                document
                                  .getElementById(`admin-continuous-step-${next.id}`)
                                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                              }
                            }
                          }}
                          aria-label="다음 차시"
                          className="w-9 h-10 rounded-[5px] border border-[#B8C9DF] bg-white hover:bg-[#EDF3FB] text-[#132B4F] flex items-center justify-center shrink-0 disabled:opacity-35 cursor-pointer"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Row 2: Mode Switch (누적 / 반복 / 개념 1장) + Quick Actions */}
              <div className="pt-2.5 border-t border-[#E2EAF4] flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewMode('cumulative');
                      setPreviewIsConcept(false);
                    }}
                    className={`h-9 px-3 rounded-[5px] border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
                      !previewIsConcept && previewMode === 'cumulative'
                        ? 'bg-[#132B4F] border-[#0E213D] text-white'
                        : 'bg-white border-[#CBD8EA] text-[#3E5573] hover:bg-[#EDF3FB]'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>누적연산</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setPreviewMode('drill');
                      setPreviewIsConcept(false);
                    }}
                    className={`h-9 px-3 rounded-[5px] border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
                      !previewIsConcept && previewMode === 'drill'
                        ? 'bg-[#132B4F] border-[#0E213D] text-white'
                        : 'bg-white border-[#CBD8EA] text-[#3E5573] hover:bg-[#EDF3FB]'
                    }`}
                  >
                    <Repeat className="w-3.5 h-3.5" />
                    <span>반복연산</span>
                  </button>

                  {hasAnyConceptSheet && (
                    <button
                      type="button"
                      onClick={() => setPreviewIsConcept(true)}
                      className={`h-9 px-3 rounded-[5px] border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
                        previewIsConcept
                          ? 'bg-[#132B4F] border-[#0E213D] text-white'
                          : 'bg-white border-[#CBD8EA] text-[#1D4ED8] hover:bg-[#EFF6FF]'
                      }`}
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>개념 1장</span>
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-1.5 flex-wrap">
                  {!previewIsConcept && (
                    <>
                      <button
                        type="button"
                        onClick={() => setPreviewShowAnswers(prev => !prev)}
                        className={`h-9 px-3 rounded-[5px] border text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap ${
                          previewShowAnswers
                            ? 'bg-[#E11D48] border-[#BE123C] text-white'
                            : 'bg-white border-[#CBD8EA] text-[#1E3F70] hover:bg-[#EFF6FF]'
                        }`}
                      >
                        {previewShowAnswers ? (
                          <EyeOff className="w-3.5 h-3.5" />
                        ) : (
                          <Eye className="w-3.5 h-3.5 text-[#2563EB]" />
                        )}
                        <span>{previewShowAnswers ? '정답 숨김' : '정답 보기'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPreviewContinuous(prev => !prev)}
                        className={`h-9 px-3 rounded-[5px] border text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap ${
                          previewContinuous
                            ? 'bg-[#132B4F] border-[#0E213D] text-white'
                            : 'bg-white border-[#CBD8EA] text-[#1E3F70] hover:bg-[#EFF6FF]'
                        }`}
                      >
                        {previewContinuous ? (
                          <FileText className="w-3.5 h-3.5" />
                        ) : (
                          <List className="w-3.5 h-3.5 text-[#132B4F]" />
                        )}
                        <span>{previewContinuous ? '한장씩보기' : '연속보기'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPreviewSeed(s => s + 1)}
                        className="h-9 px-3 rounded-[5px] border border-[#BFDBFE] bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1D4ED8] text-xs font-bold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>새 문제</span>
                      </button>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={handlePrintAdminPreview}
                    className="h-9 px-3 rounded-[5px] border border-[#0E213D] bg-[#132B4F] hover:bg-[#1E3F70] text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>인쇄</span>
                  </button>

                  {isPreviewUnitPublic && onOpenInLearnerView && activePreviewStep && (
                    <button
                      type="button"
                      onClick={() => {
                        onOpenInLearnerView(previewGradeTerm, activePreviewStep, previewMode);
                        onClose();
                      }}
                      className="h-9 px-3 rounded-[5px] border border-[#B8C9DF] bg-white hover:bg-[#F4F7FC] text-[#132B4F] text-xs font-bold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>학생 화면 열기</span>
                    </button>
                  )}
                </div>
              </div>
            </section>

            {/* Full-Width Crisp A4 Live Worksheet or Concept Sheet Preview (uses ScaledA4Sheet natively) */}
            <div ref={previewSheetContainerRef} className="w-full">
              {previewIsConcept && activeConceptSheet ? (
                <ConceptSheetView
                  sheet={activeConceptSheet}
                  headerConfig={headerConfig}
                />
              ) : previewContinuous ? (
                <div className="space-y-6">
                  <div className="bg-[#EEF4FC] border border-[#C6D6EA] rounded-[6px] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
                    <div className="text-xs font-bold text-[#132B4F]">
                      {previewGradeTerm} · {previewUnit.shortName} 전체 {previewSteps.length}차시 연속보기
                      <span className="ml-2 font-medium text-[#4A6282]">
                        (아래로 스크롤하며 전 차시를 한 번에 검수할 수 있습니다)
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPreviewContinuous(false)}
                      className="h-8 px-2.5 rounded-[4px] border border-[#B8C9DF] bg-white hover:bg-[#F4F7FC] text-[#132B4F] text-xs font-bold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>한장씩보기로 돌아가기</span>
                    </button>
                  </div>

                  {previewContinuousSheets.map(item => (
                    <div
                      key={item.step.id}
                      id={`admin-continuous-step-${item.step.id}`}
                      className="space-y-2 scroll-mt-4"
                    >
                      <div className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-[5px] bg-white border border-[#D0DCEB]">
                        <span className="text-xs font-extrabold text-[#132B4F] tabular-nums">
                          {item.index + 1}차시 / {previewSteps.length} · {item.step.title}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setPreviewStepId(item.step.id);
                            setPreviewContinuous(false);
                          }}
                          className="h-7 px-2.5 rounded-[4px] border border-[#CBD8EA] bg-[#F8FAFD] hover:bg-[#EDF3FB] text-[11px] font-bold text-[#1E3F70] cursor-pointer whitespace-nowrap"
                        >
                          이 차시만 보기
                        </button>
                      </div>
                      <WorksheetView
                        problems={item.problems}
                        target={item.step}
                        showAllAnswers={previewShowAnswers}
                        setShowAllAnswers={setPreviewShowAnswers}
                        includeTeacherAnswerPrint={false}
                        setIncludeTeacherAnswerPrint={() => {}}
                        onRegenerate={() => setPreviewSeed(s => s + 1)}
                        onPrint={handlePrintAdminPreview}
                        onDownloadPdf={() => {}}
                        isExportingPdf={false}
                        worksheetMode={previewMode}
                        headerConfig={headerConfig}
                        pregeneratedGrade2Worksheet={item.grade2Worksheet}
                        onOpenAnswerQr={onOpenAnswerQr}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                activePreviewStep && (
                  <WorksheetView
                    problems={previewData.problems}
                    target={activePreviewStep}
                    showAllAnswers={previewShowAnswers}
                    setShowAllAnswers={setPreviewShowAnswers}
                    includeTeacherAnswerPrint={false}
                    setIncludeTeacherAnswerPrint={() => {}}
                    onRegenerate={() => setPreviewSeed(s => s + 1)}
                    onPrint={handlePrintAdminPreview}
                    onDownloadPdf={() => {}}
                    isExportingPdf={false}
                    worksheetMode={previewMode}
                    headerConfig={headerConfig}
                    pregeneratedGrade2Worksheet={previewData.grade2Worksheet}
                    onOpenAnswerQr={onOpenAnswerQr}
                  />
                )
              )}
            </div>
            </div>
          </div>
        )}

        {/* TAB 2: VACATION WORKBOOK BUNDLE STUDIO (All 12 Grade-Terms Auto-Bundle + Live Preview + Add/Remove + Print/PDF) */}
        {activeTab === 'vacation' && (
          <VacationBundleTab
            key={vacationJumpTick}
            initialGradeTerm={currentGradeTerm}
            headerConfig={headerConfig}
            isExportingPdf={isExportingUnitPdf}
            pdfProgress={unitPdfProgress}
            onPrintVacationBundle={payload => {
              if (onPrintVacationBundle) onPrintVacationBundle(payload);
            }}
            onExportVacationBundlePdf={payload => {
              if (onExportVacationBundlePdf) onExportVacationBundlePdf(payload);
            }}
          />
        )}

        {/* TAB 2.5: 12-SEMESTER ONE-PAGE SUMMARY SHEETS + 3×3 EVALUATION WORKSHEETS */}
        {activeTab === 'summary' && (
          <SemesterSummaryTab
            key={summaryJumpGradeTerm || currentGradeTerm}
            initialGradeTerm={summaryJumpGradeTerm || currentGradeTerm}
            headerConfig={headerConfig}
          />
        )}

        {/* TAB 3: BLOG WORKSPACE */}
        {activeTab === 'blog' && (
          <CreatorBlogTab
            defaultGradeTerm={currentGradeTerm}
            defaultUnitId={currentUnitId}
            onExportUnitPdf={onExportUnitPdf}
            isExportingUnitPdf={isExportingUnitPdf}
            unitPdfProgress={unitPdfProgress}
            onOpenVacationTab={gradeTerm => {
              saveSelectedVacationGradeTerm(gradeTerm);
              setVacationJumpTick(t => t + 1);
              setActiveTab('vacation');
            }}
            onOpenSummaryTab={gradeTerm => {
              setSummaryJumpGradeTerm(gradeTerm);
              setActiveTab('summary');
            }}
          />
        )}

        {/* TAB 4: CURRENT WORKSHEET SINGLE A4 PDF EXPORT */}
        {activeTab === 'pdf' && (
          <div className="max-w-2xl mx-auto bg-white border border-[#D0DCEB] rounded-[6px] p-4 sm:p-6 space-y-4">
            <div className="space-y-1 pb-3 border-b border-[#E2EAF4]">
              <h2 className="text-base font-extrabold text-[#102340] whitespace-nowrap">
                현재 학습지 A4 PDF 저장
              </h2>
              <p className="text-xs sm:text-[13px] text-[#5A708D] break-words">
                {currentWorksheetLabel}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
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
                  className="p-3.5 rounded-[5px] border border-[#D0DCEB] bg-[#F8FAFD] hover:bg-[#EDF3FB] hover:border-[#132B4F] text-left flex sm:flex-col items-center sm:items-stretch justify-between gap-3 cursor-pointer transition-colors disabled:opacity-50"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#102340] whitespace-nowrap">
                      {item.title}
                    </div>
                    <div className="text-xs text-[#5A708D] mt-0.5 whitespace-nowrap">
                      {item.desc}
                    </div>
                  </div>
                  <span className="h-9 px-3.5 rounded-[4px] bg-[#132B4F] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shrink-0 whitespace-nowrap">
                    <Download className="w-3.5 h-3.5" />
                    <span>{isExportingPdf ? '저장 중...' : 'PDF 저장'}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: ONE-PAGE MASTER CURRICULUM PAPER + EDITABLE AUTO-SAVING PLAN & MEMO */}
        {activeTab === 'plan' && (
          <div className="space-y-4">
            {/* Clean 2-View Sub-Tab Switcher */}
            <div className="max-w-[844px] mx-auto flex items-center gap-1.5 bg-white border border-[#D0DCEB] rounded-[6px] p-1.5">
              <button
                type="button"
                onClick={() => setPlanSubTab('paper')}
                className={`flex-1 h-9 px-3 rounded-[4px] text-xs sm:text-[13px] font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                  planSubTab === 'paper'
                    ? 'bg-[#132B4F] text-white'
                    : 'text-[#3E5573] hover:bg-[#F4F7FC]'
                }`}
              >
                <ClipboardList className="w-4 h-4 shrink-0" />
                <span>전 학기 현황표 (A4 1장)</span>
              </button>
              <button
                type="button"
                onClick={() => setPlanSubTab('memo')}
                className={`flex-1 h-9 px-3 rounded-[4px] text-xs sm:text-[13px] font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                  planSubTab === 'memo'
                    ? 'bg-[#132B4F] text-white'
                    : 'text-[#3E5573] hover:bg-[#F4F7FC]'
                }`}
              >
                <FileText className="w-4 h-4 shrink-0" />
                <span>운영 기획 · 메모</span>
              </button>
            </div>

            {planSubTab === 'paper' ? (
              <CurriculumMasterPaper
                onJumpToUnit={(grade, unitId) =>
                  handleSelectUnitFromMasterList(grade, unitId, false)
                }
              />
            ) : (
              <div className="max-w-3xl mx-auto bg-white border border-[#D0DCEB] rounded-[6px] p-4 sm:p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E2EAF4]">
                  <div>
                    <h2 className="text-sm sm:text-base font-extrabold text-[#102340]">
                      운영 기획 · 관리자 메모
                    </h2>
                    <p className="text-xs text-[#5A708D] mt-0.5">
                      입력한 내용은 자동 저장되며 새로고침하거나 학습자 화면을 다녀와도 유지됩니다.
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {isPlanCustomized && (
                      <button
                        type="button"
                        onClick={handleResetPlanMemo}
                        className="h-8.5 px-2.5 rounded-[4px] border border-[#CBD8EA] bg-white hover:bg-[#F4F7FC] text-xs font-semibold text-[#3E5573] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>기본안 복원</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={handleCopyPlan}
                      className={`h-8.5 px-3 rounded-[4px] text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap ${
                        copiedPlan
                          ? 'bg-emerald-600 text-white'
                          : 'bg-[#132B4F] hover:bg-[#0E213D] text-white'
                      }`}
                    >
                      {copiedPlan ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>{copiedPlan ? '복사됨' : '전체 복사'}</span>
                    </button>
                  </div>
                </div>

                <textarea
                  value={planMemo}
                  onChange={e => handlePlanMemoChange(e.target.value)}
                  rows={20}
                  placeholder="운영 메모나 블로그 아이디어를 자유롭게 기록하세요..."
                  className="w-full p-3.5 rounded-[5px] border border-[#B8C9DF] bg-[#FCFDFE] text-[13px] sm:text-sm text-[#1D3250] leading-relaxed font-sans resize-y focus:outline-none focus:border-[#132B4F]"
                />
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};
