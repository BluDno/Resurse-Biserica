import { ref } from 'vue'

// True when the browser refused to play a preview (no click on the page yet).
// HoverCard sets it, MainView shows the "enable music" button while it is true.
export const audioBlocked = ref(false)
