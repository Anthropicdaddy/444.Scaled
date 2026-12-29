/**
 * Optional Telegram alert when a client submits the quiz or contact form.
 * Set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in .env.local to enable.
 * Failures are logged and never block the submission.
 */
export async function notifyTelegram(text: string): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return;

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: text.slice(0, 4000),
      }),
    });
    if (!res.ok) {
      console.error("Telegram notification error:", res.status, await res.text().catch(() => ""));
    }
  } catch (error) {
    console.error("Telegram notification failed:", error);
  }
}
