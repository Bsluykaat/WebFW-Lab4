import { onMounted, onUnmounted, type Ref } from "vue"

export function useEventListener<K extends keyof WindowEventMap>(
  target: Window | Ref<Window | undefined>,
  event: K,
  handler: (this: Window, ev: WindowEventMap[K]) => any
) {
  let element: Window | undefined

  onMounted(() => {
    element = target instanceof Window ? target : target.value
    element?.addEventListener(event, handler)
  })

  onUnmounted(() => {
    element?.removeEventListener(event, handler)
  })
}