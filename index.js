import TelegramBot from 'node-telegram-bot-api';
import http from 'http';

// Токен бота
const token = '8053676675:AAG-BA2tHYYvC2FD9WRT1wXUpsLT5QrPqII';

// Инициализация
const bot = new TelegramBot(token, { polling: true });

// Ответ на /start
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  const name = msg.from.first_name || 'друг';

  bot.sendMessage(
    chatId,
    `👋 Привет, ${name}!\n\nЯ бот-визитка progarma_bot.\n\n💻 Web (HTML/CSS/JS)\n🎨 3D (Blender)\n🎬 Видеомонтаж`
  );
});

// Ответ на /portfolio
bot.onText(/\/portfolio/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(chatId, '📂 Мои работы вы можете посмотреть здесь...');
});

// Веб-сервер для порта Render
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Bot is running!');
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
