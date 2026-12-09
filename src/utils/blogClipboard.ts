/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * URL 및 대표 도메인(math.haebol.com, jm.haebol.com, haebol.com)을 네이버 블로그 붙여넣기용 링크로 변환
 */
function linkifyEscaped(escaped: string): string {
  // 1) http(s)://... 명시적 URL 링크화
  const withFullUrls = escaped.replace(
    /(https?:\/\/[^\s<)]+)/g,
    '<a href="$1" target="_blank" rel="noopener noreferrer" style="color:#1D4ED8;text-decoration:underline;">$1</a>'
  );

  // 2) 프로토콜 없이 표기된 해볼 도메인(math.haebol.com / jm.haebol.com / haebol.com) 링크화
  return withFullUrls.replace(
    /(^|[\s(])((?:math|jm)\.haebol\.com|haebol\.com)(?=[\s).,]|$)/g,
    '$1<a href="https://$2" target="_blank" rel="noopener noreferrer" style="color:#1D4ED8;text-decoration:underline;">$2</a>'
  );
}

function formatLineInnerHtml(line: string, isFirstLineOfBlock: boolean, blockLineCount: number): string {
  const trimmed = line.trim();
  const escaped = escapeHtml(trimmed);

  // 목차 줄: "1. 곱셈 (1~2쪽) : ..." 또는 "• 1. 곱셈 (1~2쪽) : ..."
  const tocMatch = trimmed.match(/^([•‒-]?\s*\d+\.\s+[^:]+?)\s*:\s*(.+)$/);
  if (tocMatch) {
    return `<strong style="color:#102340;font-weight:700;">${escapeHtml(tocMatch[1])}</strong> : ${linkifyEscaped(escapeHtml(tocMatch[2]))}`;
  }

  // 루틴/리스트 라벨 강조: "‒ 권장 완주 기간 : ..." 또는 "• 권장 완주 기간 : ..."
  const labelMatch = trimmed.match(/^([‒•-]\s*[^:]{2,26}?)\s*:\s*(.+)$/);
  if (labelMatch) {
    return `<strong style="color:#102340;font-weight:700;">${escapeHtml(labelMatch[1])}</strong> : ${linkifyEscaped(escapeHtml(labelMatch[2]))}`;
  }

  // 번호 소제목 강조 (여러 줄 문단의 첫 줄이 "1. ...", "2. ...", "1) ...", "① ..." 인 경우)
  if (
    isFirstLineOfBlock &&
    blockLineCount > 1 &&
    /^(?:\d+[.)]|[①-⑩])\s+/.test(trimmed)
  ) {
    return `<strong style="color:#132B4F;font-weight:700;font-size:15.5px;">${linkifyEscaped(escaped)}</strong>`;
  }

  // 첨부파일 안내 강조
  if (/^(?:\[첨부파일|첨부파일\s*:)/.test(trimmed)) {
    return `<strong style="color:#132B4F;font-weight:700;">${linkifyEscaped(escaped)}</strong>`;
  }

  return linkifyEscaped(escaped);
}

/**
 * 블로그 텍스트(소제목·문단·목차·사진 자리표시자·강조 문구)를
 * 네이버 블로그 스마트에디터 ONE에 그대로 붙여넣어 서식이 살아나는 HTML로 변환합니다.
 */
export function convertBlogTextToNaverHtml(
  bodyText: string,
  options?: { title?: string; hashtags?: string }
): string {
  const sections: string[] = [];

  if (options?.title?.trim()) {
    sections.push(
      `<p style="margin:0 0 18px 0;font-size:21px;font-weight:700;color:#102340;line-height:1.5;">${escapeHtml(
        options.title.trim()
      )}</p>`
    );
  }

  const normalized = bodyText.replace(/\r\n/g, '\n').trim();
  const blocks = normalized.split(/\n{2,}/);

  // 원본에서 문단 사이가 3줄 이상(\n\n\n)이었는지 추적해 섹션 여백 반영
  const rawSeps = normalized.match(/\n{2,}/g) || [];

  blocks.forEach((block, idx) => {
    const lines = block
      .split('\n')
      .map(l => l.trimEnd())
      .filter(l => l.trim().length > 0);
    if (lines.length === 0) return;

    const first = lines[0].trim();
    const prevSep = idx > 0 ? rawSeps[idx - 1] || '\n\n' : '';
    const isLargeGapBefore = prevSep.length >= 3;

    if (isLargeGapBefore) {
      sections.push('<p style="margin:0;line-height:1.6;"><br></p>');
    }

    // 1) 섹션 소제목 (🌙 / 🎁)
    if (lines.length === 1 && (first.startsWith('🌙') || first.startsWith('🎁'))) {
      sections.push(
        `<p style="margin:0 0 8px 0;font-size:18px;font-weight:700;color:#132B4F;line-height:1.6;">${escapeHtml(
          first
        )}</p>`
      );
      return;
    }

    // 2) 사진 자리표시자 ([사진 1: ...])
    if (lines.length === 1 && /^\[사진\s*\d*/.test(first)) {
      sections.push(
        `<p style="margin:0 0 12px 0;padding:8px 12px;background-color:#F4F7FC;border-left:3px solid #9EB5D4;font-size:14px;color:#5A708D;line-height:1.6;"><em>${escapeHtml(
          first
        )}</em></p>`
      );
      return;
    }

    // 3) 웹앱 안내 강조 (🍀 ...)
    if (first.startsWith('🍀')) {
      const inner = lines.map(l => linkifyEscaped(escapeHtml(l.trim()))).join('<br>');
      sections.push(
        `<p style="margin:0 0 10px 0;font-size:15px;font-weight:700;color:#0F5132;line-height:1.75;">${inner}</p>`
      );
      return;
    }

    // 4) 브랜드 슬로건 강조 ("잊어도 괜찮아, 매일 다시 만나니까.")
    if (first === '잊어도 괜찮아, 매일 다시 만나니까.') {
      const rest = lines.slice(1).map(l => linkifyEscaped(escapeHtml(l.trim())));
      const sloganHtml = `<strong style="font-size:16px;color:#132B4F;font-weight:700;">${escapeHtml(
        first
      )}</strong>`;
      const combined = rest.length > 0 ? `${sloganHtml}<br>${rest.join('<br>')}` : sloganHtml;
      sections.push(
        `<p style="margin:0 0 10px 0;font-size:15px;color:#1F2937;line-height:1.8;">${combined}</p>`
      );
      return;
    }

    // 5) 일반 문단 / 번호 소제목 + 설명 / 목차 / 루틴
    const innerHtml = lines
      .map((line, lineIdx) => formatLineInnerHtml(line, lineIdx === 0, lines.length))
      .join('<br>');

    sections.push(
      `<p style="margin:0 0 10px 0;font-size:15px;color:#1F2937;line-height:1.8;">${innerHtml}</p>`
    );
  });

  if (options?.hashtags?.trim()) {
    sections.push('<p style="margin:0;line-height:1.6;"><br></p>');
    sections.push(
      `<p style="margin:0;font-size:14px;color:#475569;line-height:1.7;">${escapeHtml(
        options.hashtags.trim()
      )}</p>`
    );
  }

  return `<div style="font-family:'Pretendard','Noto Sans KR','Apple SD Gothic Neo',sans-serif;font-size:15px;color:#1F2937;line-height:1.8;">${sections.join(
    ''
  )}</div>`;
}

/**
 * 네이버 블로그 서식(HTML)과 일반 텍스트(Plain Text)를 클립보드에 동시에 복사합니다.
 * - 네이버 스마트에디터 ONE / 워드 / 노션: HTML 서식 그대로 붙여넣기
 * - 메모장 / 일반 입력칸: 깔끔한 일반 텍스트로 붙여넣기
 * - iframe 권한 제한 환경에서는 contentEditable + execCommand('copy')로 서식 복사 폴백
 */
export async function copyBlogWithRichFormat(
  plainText: string,
  htmlContent: string
): Promise<void> {
  // 1) Modern ClipboardItem API (text/html + text/plain 동시 기록)
  if (
    typeof navigator !== 'undefined' &&
    navigator.clipboard &&
    typeof navigator.clipboard.write === 'function' &&
    typeof ClipboardItem !== 'undefined'
  ) {
    try {
      const item = new ClipboardItem({
        'text/html': new Blob([htmlContent], { type: 'text/html' }),
        'text/plain': new Blob([plainText], { type: 'text/plain' }),
      });
      await navigator.clipboard.write([item]);
      return;
    } catch {
      // Fall through to rich DOM selection copy
    }
  }

  // 2) Rich HTML fallback via off-screen contentEditable + execCommand('copy')
  try {
    const container = document.createElement('div');
    container.contentEditable = 'true';
    container.innerHTML = htmlContent;
    container.style.position = 'fixed';
    container.style.left = '-99999px';
    container.style.top = '0';
    container.style.opacity = '0';
    container.style.pointerEvents = 'none';
    document.body.appendChild(container);

    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(container);
    if (selection) {
      selection.removeAllRanges();
      selection.addRange(range);
    }

    const ok = document.execCommand('copy');
    if (selection) {
      selection.removeAllRanges();
    }
    document.body.removeChild(container);
    if (ok) return;
  } catch {
    // Fall through to plain-text fallback
  }

  // 3) Final plain-text fallback
  try {
    await navigator.clipboard.writeText(plainText);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = plainText;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }
}
