# FastPasswordBot

Telegram Mini App that generates passwords, passphrases and usernames.

Generation happens entirely on the device with `crypto.getRandomValues`.
Nothing is sent to a server and nothing is stored, so generated values never
pass through Telegram's servers or sit in a chat history.

## Tabs

- **Password**: length 8-64, upper/lower/digits/symbols toggles, optional
  removal of ambiguous characters (`0 O 1 l I`).
- **Passphrase**: 3-10 words from the EFF large wordlist (7776 words),
  separator, capitalization and an optional trailing digit.
- **Username**: one word, two words, or random letters, with an optional
  number.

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
