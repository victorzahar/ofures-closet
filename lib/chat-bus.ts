/**
 * Lets the FAQ search, the size finder and the quiz open the chat bubble
 * with a question already typed, without any of them importing the widget.
 */
export const OPEN_CHAT_EVENT = 'ofures:open-chat'

/** Fired when the bubble becomes visible, so floating bars can step aside. */
export const CHAT_OPENED_EVENT = 'ofures:chat-opened'

export type OpenChatDetail = { question?: string }

export function openChat(question?: string) {
  if (typeof window === 'undefined') return
  window.dispatchEvent(
    new CustomEvent<OpenChatDetail>(OPEN_CHAT_EVENT, {
      detail: { question },
    }),
  )
}
