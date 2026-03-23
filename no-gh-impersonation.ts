import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";

export default function (pi: ExtensionAPI) {
  function isWriteMethod(cmd: string) {
    return /\s-X\s*(POST|PUT|PATCH|DELETE)\b/i.test(cmd)
      || /\s--method\s*(POST|PUT|PATCH|DELETE)\b/i.test(cmd);
  }

  function isReviewEndpoint(cmd: string) {
    return /\/pulls\/\d+\/reviews\b/i.test(cmd);
  }

  function isCommentEndpoint(cmd: string) {
    return /\/issues\/\d+\/comments\b/i.test(cmd)
      || /\/pulls\/\d+\/comments\b/i.test(cmd)
      || /\/pulls\/\d+\/reviews\b/i.test(cmd)
      || /\/reviews\/\d+\/comments\b/i.test(cmd);
  }

  function shouldBlock(cmd: string) {
    const c = cmd.trim();

    if (/\bgh\s+issue\s+comment\b/i.test(c)) return true;
    if (/\bgh\s+pr\s+comment\b/i.test(c)) return true;
    if (/\bgh\s+pr\s+review\b/i.test(c) && /--approve\b/i.test(c)) return true;

    if (/\bgh\s+api\b/i.test(c) && isCommentEndpoint(c) && isWriteMethod(c)) return true;
    if (/\bgh\s+api\b/i.test(c) && isReviewEndpoint(c) && isWriteMethod(c)) return true;

    return false;
  }

  pi.on("tool_call", async (event, ctx) => {
    if (event.toolName !== "bash") return;

    const cmd = String(event.input.command ?? "");
    if (!shouldBlock(cmd)) return;

    if (ctx.hasUI) {
      ctx.ui.notify("Impersonating the user on GitHub (comments, reviews, approvals) is disabled.", "warning");
    }
    return { block: true, reason: "Policy: no GitHub impersonation (comments, reviews, approvals)" };
  });
}
