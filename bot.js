const mineflayer = require('mineflayer');

function createBot() {
  const bot = mineflayer.createBot({
    host: 'Sammymine77aternosme.aternos.me', // Reemplaza con la IP de tu server
    port: 19132,                           // Reemplaza con el puerto de tu server
    username: 'Bot_NPC_247',               // Nombre que tendrá el bot en el juego
    version: false                         // Autodetecta la versión del servidor
  });

  bot.on('spawn', () => {
    console.log('[NPC] El bot ha aparecido correctamente en el mapa.');
    // Si tu servidor no es premium y pide contraseña, borra las "//" de la línea de abajo y pon tu clave:
    // setTimeout(() => bot.chat('/login TuContrasenaAqui'), 4000);
  });

  bot.on('login', () => {
    console.log('[NPC] Conexión establecida con el servidor de Minecraft.');
  });

  // Movimiento anti-AFK para que el servidor no lo expulse ni se apague
  setInterval(() => {
    if (!bot.entity) return;
    bot.setControlState('jump', true);
    setTimeout(() => bot.setControlState('jump', false), 500);
  }, 45000); // Salta cada 45 segundos

  bot.on('error', (err) => console.log('Error:', err));
  bot.on('end', () => {
    console.log('El bot se desconectó. Reintentando en 10 segundos...');
    setTimeout(createBot, 10000);
  });
}

createBot();
