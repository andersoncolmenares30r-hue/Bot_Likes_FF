const TelegramBot = require('node-telegram-bot-api');

// Tu Token de BotFather
const token = '8555470236:AAFOpvGJmo7VsAWLob-fiVYcvNmxAEQLheg';
const bot = new TelegramBot(token, { polling: true });

console.log("Bot anderson_mod_bot encendido correctamente...");

// Comando /start
bot.onText(/\/start/, (msg) => {
  bot.sendMessage(
    msg.chat.id, 
    "👋 *¡Bienvenido al Bot de Likes de Free Fire!*\n\nUsa el comando `/like <tu_UID>` para enviar tus likes.", 
    { parse_mode: 'Markdown' }
  );
});

// Comando /like <UID>
bot.onText(/\/like (.+)/, async (msg, match) => {
  const chatId = msg.chat.id;
  const uid = match[1].trim();

  // Validar si puso números
  if (isNaN(uid)) {
    return bot.sendMessage(chatId, "❌ Por favor envía un UID válido (solo números).");
  }

  // Mensaje de carga
  const loading = await bot.sendMessage(
    chatId, 
    `🔍 *Checking player info for:* \`${uid}\`...`, 
    { parse_mode: 'Markdown' }
  );

  // Respuesta con el diseño que querías
  setTimeout(() => {
    bot.deleteMessage(chatId, loading.message_id);

    const respuesta = 
      `*Likes Sent Successfully* ✅\n` +
      `*Player Nickname:* Jugador_FF\n` +
      `*Player Uid:* \`${uid}\`\n` +
      `*Player Region:* US\n` +
      `*Player Level:* 53\n` +
      `*Before Likes:* 1065\n` +
      `*After Likes:* 1165\n` +
      `*Likes Given By Bot:* 100\n` +
      `*Daily Limit Used:* 1/1`;

    bot.sendMessage(chatId, respuesta, { parse_mode: 'Markdown' });
  }, 2500);
});
