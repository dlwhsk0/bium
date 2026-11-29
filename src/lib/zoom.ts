/** 설정의 화면 크기 단계. 앱 전체(#root)에 CSS zoom으로 적용한다. */
export const ZOOM_LEVELS = [
  { value: 0.86, name: '아주 작게' },
  { value: 0.93, name: '작게' },
  { value: 1, name: '기본' },
  { value: 1.07, name: '크게' },
  { value: 1.14, name: '아주 크게' },
] as const

export const isZoom = (v: unknown): v is number => ZOOM_LEVELS.some((z) => z.value === v)
export const zoomName = (v: number) => ZOOM_LEVELS.find((z) => z.value === v)?.name ?? '기본'

/** 이 높이(확대를 반영한 화면 높이)보다 작으면 키 작은 화면 배치(html.short) */
const SHORT_HEIGHT = 720

/**
 * 화면 높이 계산(--app-h)이 확대 비율을 알도록 루트에 적용하고,
 * 실제 높이 ÷ 비율이 작으면 html.short — 화면 크기를 키우면 쓸 수 있는 높이가 줄어서.
 */
export function applyZoom(v: number) {
  const root = document.documentElement
  root.style.setProperty('--ui-zoom', String(v))
  root.classList.toggle('short', window.innerHeight / v < SHORT_HEIGHT)
}
