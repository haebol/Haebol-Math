/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ProblemStage = 1 | 2 | 3 | 4 | 5;

export type ProblemType = 'subtraction' | 'multiplication' | 'division' | 'addition' | 'text-quiz' | 'wordProblem';

export type ProblemFormat = 'vertical' | 'horizontal' | 'text';

export interface DivisionStep {
  placeName: string; // '백의 자리' | '십의 자리' | '일의 자리'
  currentValue: number;
  quotientDigit: number;
  product: number;
  remainder: number;
}

export interface Problem {
  id: number; // 1 to 10
  stage: ProblemStage;
  stageName: string; // e.g. "① 뺄셈", "② 곱셈구구", "③ 구구단 나눗셈", "④ 이전 단계 나눗셈", "⑤ 오늘의 연산"
  stageSubtitle: string; // Brief educational purpose
  stageColor: string; // Soft educational accent color
  type: ProblemType;
  format: ProblemFormat;
  num1?: number; // minuend, factor1, or dividend (피제수)
  num2?: number; // subtrahend, factor2, or divisor (제수)
  answer?: number; // difference, product, or quotient (몫)
  remainder?: number; // remainder (0 if none)
  hasRemainder?: boolean;
  hasBorrowing?: boolean; // borrowing in subtraction or long-division subtraction
  hasCarrying?: boolean; // carrying in addition or multiplication
  displayStr: string;
  answerStr: string;
  steps?: DivisionStep[];
  questionText?: string; // 천재교육 3-2 3단원 약속하기 기반 텍스트 퀴즈 지문
  acceptedAnswers?: string[]; // 복수 허용 정답 목록 (예: ["원의 중심", "원의중심"])
  unitStr?: string; // 세로셈 단위 표시 (예: "kg", "g", "L", "mL")
  horizontalExpr?: string; // 가로셈 표현식 (예: "2 kg 400 g + 1 kg 300 g = ")
  compoundMath?: CompoundMath; // 복합 단위 세로셈 (예: kg g, L mL)
  decimalMath?: DecimalVerticalMath; // 소수점 자리 맞춤 세로셈 (4-2 3단원)
  conversion?: VerticalConversion; // 단위 변환 세로셈
  isChallenge?: boolean; // 도전 문항 여부 (<도전>)
  blankPos?: 'num1' | 'num2' | 'ans'; // 빈칸 위치 (3-1 3단원 빈칸 구구단 등)
  subEquation?: string; // 부가 식 (예: (3 × □ = 12))
  prefixText?: string; // 전치 텍스트 또는 전제 식 (예: 4 × 7 = 28)
  miniTable?: { divisor: number; cols: number[] }; // 3-1 3단원 5단계 전용 미니 곱셈구구표 (4x2 규격)
  tableHtml?: string; // 미니 표 HTML 문자열
  customSvg?: string; // 3-1 5단원 시계 SVG 등 인라인 비주얼 HTML/SVG
  fractionVisual?: FractionVisualSpec; // 3-2 4단원 분수 낱개·묶음 간단 도식
  numberLine?: NumberLineSpec; // 3-2 4단원 [특화] 분수와 수직선 문제 스펙
  mathVisual?: MathVisualSpec; // 전 단원 공통 교과서형 도형·수모형·도식 SVG 스펙
  choiceItems?: string[]; // 보기 목록 (예: 가분수/대분수 모두 찾기 보기)
  answerTemplate?: {
    prefix?: string;
    slots: { prefix?: string; unit: string; answer: string }[];
  };
  largeInlineBlank?: boolean; // 저학년 필기용 문장 속 빈칸 가로·세로 1.5배 확대
  wideAnswerBox?: boolean; // 한글 쓰기 등 긴 텍스트 답안용 가로 확장 답안 칸
}

export type MathVisualSpec =
  | {
      kind: 'number-bond';
      whole: number;
      left: number;
      right: number;
      missing: 'whole' | 'left' | 'right';
    }
  | {
      kind: 'add-sub-relation';
      whole: number;
      partA: number;
      partB: number;
      direction: 'add-to-sub' | 'sub-to-add';
    }
  | {
      kind: 'ten-frame';
      total: number;
      secondCount?: number;
      crossedOut?: number;
      mode?: 'make10' | 'add' | 'sub';
    }
  | {
      kind: 'grouped-items';
      groups: number;
      perGroup: number;
      shape?: 'circle' | 'apple' | 'star' | 'candy';
    }
  | {
      kind: 'multiplication-rows';
      rows: number;
      perRow: number;
      shape?: 'apple' | 'circle' | 'star';
      showRowLabel?: boolean;
    }
  | {
      kind: 'plane-figure';
      figure:
        | 'segment'
        | 'ray'
        | 'line'
        | 'angle'
        | 'right-angle'
        | 'acute-angle'
        | 'obtuse-angle'
        | 'right-triangle'
        | 'rectangle'
        | 'square'
        | 'trapezoid'
        | 'rect-sides'
        | 'square-sides';
      labels?: string[];
      sideA?: number;
      sideB?: number;
      missingSide?: 'a' | 'b';
    }
  | {
      kind: 'circle-diagram';
      variant:
        | 'parts-center'
        | 'parts-radius'
        | 'parts-diameter'
        | 'radius-to-diameter'
        | 'diameter-to-radius'
        | 'circle-in-square'
        | 'two-circles'
        | 'compass';
      radiusCm?: number;
      diameterCm?: number;
      ask?: 'radius' | 'diameter' | 'square-side' | 'total-length';
    }
  | {
      kind: 'ruler';
      totalMm: number;
      itemLabel?: string;
      /** Grade 2 cm ruler options (optional; defaults to 0-start mm/cm ruler for Grade 3) */
      startCm?: number;
      endCm?: number;
      cmOnly?: boolean;
    }
  | {
      kind: 'clock';
      hour: number;
      minute: number;
      second?: number;
      blankHands?: boolean;
      enlarged?: boolean;
      /** Enlarged clock inside a 3x3 cell while preserving all 60 1-minute tick marks */
      enlargedInCell?: boolean;
    }
  | {
      kind: 'clock-pair';
      startHour: number;
      startMinute: number;
      endHour: number;
      endMinute: number;
      startLabel?: string;
      endLabel?: string;
    }
  | {
      kind: 'decimal-number-line';
      minWhole: number;
      maxWhole: number;
      targetTenths: number; // relative to minWhole * 10
    }
  | {
      kind: 'fraction-compare-bars';
      leftDenom: number;
      leftNum: number;
      rightDenom: number;
      rightNum: number;
    }
  | {
      kind: 'beaker';
      liters: number;
      ml: number; // 0..900 in steps of 100
      maxLiters?: number;
    }
  | {
      kind: 'scale';
      kg: number;
      g: number; // 0..900 in steps of 100
      maxKg?: number;
    }
  | {
      kind: 'balance-scale';
      mode: 'tilt' | 'double-count';
      leftLabel: string;
      rightLabel: string;
      heavierSide?: 'left' | 'right';
      leftCount?: number;
      rightCount?: number;
      unitName?: string;
    }
  | {
      kind: 'picture-graph';
      bigValue: number;
      smallValue: number;
      unitName?: string;
      rows: { label: string; value: number }[];
    }
  | {
      kind: 'decimal-hundred-grid';
      filledHundredths: number;
    }
  | {
      kind: 'protractor';
      angleDeg: number;
      /** 'right': baseline points right (0° inner scale); 'left': baseline points left (0° outer scale) */
      direction?: 'right' | 'left';
    }
  | {
      kind: 'angle-figure';
      variant: 'single' | 'straight-split' | 'triangle-angles' | 'quad-angles';
      /** For 'single': exact angle degree (e.g. 40, 90, 130) */
      angleDeg?: number;
      /** For 'straight-split': left & right angles summing to 180; missingSide indicates which is □ */
      leftDeg?: number;
      rightDeg?: number;
      missingSide?: 'left' | 'right';
      /** For 'triangle-angles' (3 items) or 'quad-angles' (4 items): number = known deg, null = □ */
      angles?: Array<number | null>;
    }
  | {
      kind: 'polygon-area';
      shape: 'rect' | 'square' | 'parallelogram' | 'triangle' | 'rhombus' | 'trapezoid';
      unit?: 'cm' | 'm';
      /** Primary horizontal measure: width / side / base / diag1 / bottomBase */
      a: number;
      /** Secondary measure: height / diag2 */
      b?: number;
      /** Top base for trapezoid */
      top?: number;
      /** Optional slanted side distractor (height vs slant trap) */
      slant?: number;
      ask?: 'perimeter' | 'area';
    }
  | {
      kind: 'range-numberline';
      /** Start/end ticks displayed on the number line */
      min: number;
      max: number;
      step: number;
      /** Left boundary value (if bounded on left) */
      leftVal?: number;
      /** true: ● (이상), false: ○ (초과) */
      leftInclusive?: boolean;
      /** Right boundary value (if bounded on right) */
      rightVal?: number;
      /** true: ● (이하), false: ○ (미만) */
      rightInclusive?: boolean;
    }
  | {
      kind: 'solid-3d';
      shape: 'box' | 'cube' | 'cylinder' | 'sphere' | 'cone' | 'prism' | 'pyramid';
      baseSides?: 3 | 4 | 5 | 6;
      labels?: {
        w?: string;
        d?: string;
        h?: string;
        r?: string;
        dia?: string;
        slant?: string;
      };
      caption?: string;
      enlarged?: boolean;
    }
  | {
      kind: 'shape-2d-set';
      variant:
        | 'compare-bars'
        | 'area-grid'
        | 'cup-fill'
        | 'shape-gallery'
        | 'triangle-props'
        | 'quad-props'
        | 'grid-transform'
        | 'symmetry'
        | 'regular-polygon';
      /** Compare bars / cups / grids */
      bars?: Array<{ label: string; length: number }>;
      grids?: Array<{ label: string; cols: number; rows: number }>;
      cups?: Array<{ label: string; width: number; height: number; fillRatio?: number }>;
      /** Shape gallery (가, 나, 다, 라) */
      shapes?: Array<{
        label: string;
        type:
          | 'circle'
          | 'triangle'
          | 'square'
          | 'rect'
          | 'pentagon'
          | 'hexagon'
          | 'box'
          | 'cylinder'
          | 'sphere';
      }>;
      /** Triangle / Quad props */
      triType?: 'isosceles' | 'equilateral' | 'right' | 'obtuse' | 'acute';
      triWide?: boolean;
      quadType?: 'perpendicular' | 'parallel' | 'trapezoid' | 'parallelogram' | 'rhombus';
      sideLabels?: string[];
      angleLabels?: string[];
      quadCenterLabel?: string;
      /** Grid transform (4x4 L-shape) */
      transformOp?: 'slide-right' | 'flip-h' | 'flip-v' | 'rotate-90-cw' | 'rotate-180';
      /** Symmetry (line or point) */
      symMode?: 'line' | 'point';
      symShape?: 'flag' | 'rect' | 'isosceles' | 'parallelogram' | 'hex';
      symLabels?: { left?: string; right?: string; top?: string; bottom?: string };
      /** Regular polygon */
      polySides?: 3 | 4 | 5 | 6 | 7 | 8;
      polySideLabel?: string;
      polyCenterLabel?: string;
      showEqualTicks?: boolean;
      showDiagonals?: boolean;
      showDiagonalsFromOneVertex?: boolean;
    }
  | {
      kind: 'chart-mini';
      chartType: 'dot' | 'bar' | 'line' | 'strip' | 'pie';
      title?: string;
      unit?: string;
      yStep?: number;
      items: Array<{ label: string; value: number }>;
    }
  | {
      kind: 'cube-grid-top';
      /** 2D grid of stack heights from top view (row 0 = back, last row = front) */
      grid: number[][];
      showFrontArrow?: boolean;
      caption?: string;
    }
  | {
      kind: 'pattern-table';
      headers: string[];
      rows: Array<Array<string | number | null>>;
      caption?: string;
    }
  | {
      kind: 'base-ten-blocks';
      hundreds?: number;
      tens: number;
      ones: number;
    }
  | {
      kind: 'vertical-skip-count';
      values: [number, number, number];
      blankIndex: 1 | 2;
    };

export interface NumberLineSpec {
  /** 'read': 1~4번 수직선 위 화살표 위치를 분수로 쓰기 | 'mark': 5~8번 주어진 분수를 화살표로 표시하기 */
  mode: 'read' | 'mark';
  /** Number line max whole number (1, 2, or 3) */
  maxWhole: number;
  /** Subdivisions per unit 1 (denominator) */
  denom: number;
  /** Target tick position counted from 0 (total numerator) */
  targetTicks: number;
  /** Target fraction display/answer style */
  fractionType: 'proper' | 'improper' | 'mixed';
  /** Optional dashed jump arc from 0 to whole part (scaffold inspired by card 3-2-4-16) */
  showJumpArc?: boolean;
}

export type FractionVisualShape =
  | 'circle'
  | 'apple'
  | 'strawberry'
  | 'candy'
  | 'pencil'
  | 'doll'
  | 'square';

export interface FractionVisualSpec {
  kind:
    | 'single-row'
    | 'grouped'
    | 'tape-bar'
    | 'fraction-bars'
    | 'fraction-add-bars'
    | 'fraction-sub-bars';
  shape?: FractionVisualShape;
  totalCount: number;
  filledCount: number;
  groupSize?: number;
  totalGroups?: number;
  partGroups?: number;
  showGroupBoxes?: boolean;
  totalValue?: number;
  denom?: number;
  num?: number;
  num1?: number;
  num2?: number;
  subtractCount?: number;
}

export interface VerticalConversion {
  fromText: string;
  targetUnit: string;
  ansText: string;
  isCompoundTarget?: boolean;
  targetMajor?: string;
  targetMinor?: string;
}

export interface CompoundMath {
  op: '+' | '-';
  unitMajor: string;
  unitMinor: string;
  val1Major: number;
  val1Minor: number;
  val2Major: number;
  val2Minor: number;
  ansMajor: number;
  ansMinor: number;
}

export interface DecimalVerticalMath {
  op: '+' | '-' | '×' | '÷';
  topStr: string;
  bottomStr: string;
  ansStr: string;
}

export type DividendForm = 'singleDigit' | 'tens' | 'twoDigit' | 'hundreds' | 'hundredsTens' | 'threeDigit';

export interface TargetAnalysis {
  id: string;
  unitId?: number; // 1: 곱셈, 2: 나눗셈, 3: 원
  chapterNumber?: number; // 1, 2, 3, 4
  title: string;
  shortLabel: string;
  dividendDigits: 1 | 2 | 3;
  dividendForm: DividendForm;
  divisorDigits: 1 | 2;
  remainder: 'none' | 'exists' | 'any';
  borrowing: 'none' | 'exists' | 'any';
  zeroInDividend: boolean;
  zeroInQuotient: boolean;
  description: string;
  example: string;
  prerequisiteDescription: string;
  prerequisiteRule: {
    stage4Type: string;
    stage4Description: string;
    subtractionBorrowing: boolean;
  };
}
