// Members who can still read the chat rooms but can't post in them. Betty's call, member by member.
// Checked on the server in /api/chat/send; the rest of the member's access is untouched.
// To unmute, remove the id and push.
const CHAT_MUTED_USER_IDS = new Set<string>([
  "44d3032a-6ebf-450d-a8a2-fb12bafdd814", // muted 11 Dec 2026
]);

export function isChatMuted(userId: string): boolean {
  return CHAT_MUTED_USER_IDS.has(userId);
}
