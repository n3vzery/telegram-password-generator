# FastPasswordBot

A Telegram Mini App that generates passwords, passphrases and usernames
on your device. Nothing it generates is sent to a server or stored, so
values never pass through Telegram's servers or sit in a chat history.

## Use it

- Bot: [@FastPasswordBot](https://t.me/FastPasswordBot). Open the Mini
  App from the menu button at the bottom left of the chat.
- In a browser: https://n3vzery.github.io/telegram-password-generator/

The bot itself never generates anything in chat. Any message to it gets
a reply pointing at the Mini App, because a password sent in chat would
stay in the chat history.

## What it generates

Three tabs, with a strength meter and an entropy estimate in bits for
passwords and passphrases. The interface follows the Bitwarden
generator layout.

- Password: 5 to 128 characters, 14 by default. Toggles for uppercase,
  lowercase, digits and symbols, a minimum count for numbers and for
  special characters, and an option to drop ambiguous characters
  (`0 O 1 l I`).
- Passphrase: 3 to 20 words, 6 by default, drawn from the EFF large
  wordlist of 7,776 words. Custom separator, optional capitalization
  and an optional trailing digit.
- Username: one random word, two random words, or random characters,
  with optional capitalization and a trailing number.

Generator history holds the last 20 values in memory only. Closing the
app clears it.

## Privacy

Generation runs in the page with `crypto.getRandomValues`, with
rejection sampling so every character and word is picked uniformly.
The page loads no external scripts, makes no network requests, and
sends nothing back to the bot.

Only two things persist in `localStorage`: your generator options, and
the app lock verifier described below. Generated values are never
written to storage.

## App lock

An optional lock asks for a PIN (6 to 8 digits) or a password (8 or
more characters) on every open. Only a PBKDF2 verifier is stored on
the device: 210,000 iterations of SHA-256 with a random salt. The PIN
or password itself is never stored, and unlock state lives in memory.
Five wrong attempts block entry for 30 seconds.

This stops casual access by someone holding your phone. It is not
account security: clearing the app data removes the lock, and other
pages on the same site origin could read or delete the verifier.

## Build it yourself

Requires Node.js. The whole app is one HTML file; the build inlines
the EFF wordlist into it so passphrase generation needs no network.

```bash
git clone https://github.com/n3vzery/telegram-password-generator.git
cd telegram-password-generator
npm install
npm run build
```

That writes two copies of the same built page: `dist/index.html` for
Telegram Serverless static hosting and `index.html` at the root, which
GitHub Pages serves. Open either file in a browser to run the
generator without Telegram.

The rest of the layout:

- `src/index.html`: the app source, with a `__WORDLIST__` placeholder
  the build replaces.
- `build.mjs`: checks the wordlist has exactly 7,776 plain words, then
  inlines it.
- `tgcloud/handlers/message.js`: the bot handler. It only replies with
  a pointer to the Mini App.
- `tgcloud.jsonc`: Telegram Serverless config. Static hosting serves
  `dist/` with a `no-referrer` policy and a frame-ancestors rule that
  allows Telegram Web.

`npm run deploy` builds and pushes to Telegram Serverless with the
tgcloud CLI, and needs the project linked to a bot first. Coding-agent
instructions for the platform live in [AGENTS.md](AGENTS.md), with the
SDK reference in [docs/tgcloud-sdk.md](docs/tgcloud-sdk.md).

## Donations

If this project helped you, you can support its development:

- **Solana**: `E61oCnHN6LX6C8sperR9qwTnfV4LNVAikeUDgduo5fTz`
- **Ethereum**: `0xE842619E0AfF13F6440d6a2813a36273265fd7C8`
- **Bitcoin**: `bc1qajqs67eut9zjm2s07rpxkp0xqynchmhuu4vprs`
- **TON**: `UQBj3WVzC-SpWNS1vVeEk8HTo9m_ZpgQ0aVdHB5CQLRtjYLr`
- **USDT (TRC20)**: `TBDtLigEyPxVyRsbPvbS3Wpq33ZQ3ErrcQ`

## License

This repository has no license file, so default copyright applies: ask the author before reusing the code.
