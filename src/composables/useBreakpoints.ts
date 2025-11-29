import { ref, computed } from "vue"
import { useEventListener } from "./useEventListener"

export type Breakpoints = Record<string, number>

const defaultBreakpoints: Breakpoints = {
  mobile: 768,
  tablet: 1024,
  desktop: 1440
}

export function useBreakpoints(custom?: Breakpoints) {
  const breakpoints = { ...defaultBreakpoints, ...custom }

  const width = ref(window.innerWidth)

  useEventListener(window, "resize", () => {
    width.value = window.innerWidth
  })

  const isMobile = computed(() => width.value < breakpoints?.mobile!)
  const isTablet = computed(() =>
    width.value >= breakpoints?.mobile! &&
    width.value < breakpoints?.tablet!
  )
  const isDesktop = computed(() => width.value >= breakpoints?.desktop!)

  const greater = (name: keyof Breakpoints) =>
    computed(() => width.value >= breakpoints?.[name]!)

  const smaller = (name: keyof Breakpoints) =>
    computed(() => width.value < breakpoints?.[name]!)

  const between = (min: keyof Breakpoints, max: keyof Breakpoints) =>
    computed(
      () =>
        width.value >= breakpoints?.[min]! &&
        width.value < breakpoints?.[max]!
    )

  return {
    width,
    isMobile,
    isTablet,
    isDesktop,
    greater,
    smaller,
    between
  }
}