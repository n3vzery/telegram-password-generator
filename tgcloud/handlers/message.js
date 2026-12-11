// The bot itself only points at the Mini App. Generation deliberately does
// not happen here: a password sent in chat would sit in the chat history and
// pass through Telegram's servers. The Mini App generates on the device with
// crypto.getRandomValues and sends nothing anywhere.

import { api } from 'sdk';

export default async function (message) {
  await api.sendMessage({
    chat_id: message.chat.id,
    text:
      'Генератор паролей, пассфраз и юзернеймов.\n\n' +
      'Открой Mini App кнопкой меню внизу слева. Всё генерируется прямо ' +
      'на твоём устройстве и никуда не отправляется, поэтому в чате ' +
      'пароли не присылаю: они остались бы в истории переписки.',
  });
}
