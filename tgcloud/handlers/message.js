// The bot itself only points at the Mini App. Generation deliberately does
// not happen here: a password sent in chat would sit in the chat history and
// pass through Telegram's servers. The Mini App generates on the device with
// crypto.getRandomValues and sends nothing anywhere.

import { api } from 'sdk';

export default async function (message) {
  await api.sendMessage({
    chat_id: message.chat.id,
    text:
      'Password, passphrase and username generator.\n\n' +
      'Open the Mini App from the menu button at the bottom left. ' +
      'Everything is generated on your device and never sent anywhere, ' +
      'so passwords are not sent in chat: they would stay in the ' +
      'chat history.',
  });
}
