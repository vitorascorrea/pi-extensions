# pi-extensions

A collection of [pi](https://github.com/nichochar/pi-coding-agent) extensions for safer AI-assisted development.

## Extensions

### `no-gh-impersonation.ts`

Blocks the AI agent from posting comments, reviews, or approvals on GitHub on your behalf. Acts as a safety net to prevent unintended impersonation.

**Blocked actions:**
- `gh issue comment`
- `gh pr comment`
- `gh pr review --approve`
- `gh api` write calls to comment/review endpoints

## Usage

Copy the extensions you want into `~/.pi/agent/extensions/` and restart pi.
