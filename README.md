# FastPasswordBot

Telegram Mini App that generates passwords, passphrases and usernames.

Generation happens entirely on the device with `crypto.getRandomValues`.
Nothing is sent to a server and nothing is stored, so generated values never
pass through Telegram's servers or sit in a chat history.

## Tabs

- **Password**: length 5-128 (default 14), upper/lower/digits/symbols toggles, minimum
  numbers and special characters, optional removal of ambiguous
  characters (`0 O 1 l I`).
- **Passphrase**: 3-20 words from the EFF large wordlist (7776 words),
  custom separator, capitalization and an optional trailing digit.
- **Username**: random word, two random words, or random characters,
  with capitalization and an optional number.

An optional app lock (PIN or password) can be set in the app. Only a
PBKDF2 verifier (210000 iterations, random salt) is stored on the device;
unlock state is kept in memory, so the app asks on every open. Five wrong
attempts lock entry for 30 seconds. This is a casual-access gate, not
account security: clearing app data removes it.

The interface follows the Bitwarden generator layout. Options are
remembered in localStorage; generated values are not stored, and the
generator history lives in memory only for the current session.

## Build

```
npm install
npm run build
```

This inlines the EFF wordlist into `dist/index.html` (Telegram Serverless
static hosting) and `index.html` (GitHub Pages). The bot handler in
`tgcloud/handlers/message.js` only points users at the Mini App; it never
generates or sends passwords in chat.

Live Mini App: https://n3vzery.github.io/telegram-password-generator/
Bot: https://t.me/FastPasswordBot
