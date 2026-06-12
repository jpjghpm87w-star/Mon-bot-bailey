const { default: makeWASocket, useMultiFileAuthState } = require('@whiskeysockets/baileys');
const pino = require('pino');

async function start() {
    const { state, saveCreds } = await useMultiFileAuthState('./auth_session');
    const sock = makeWASocket({
        logger: pino({ level: 'silent' }),
        auth: state,
        printQRInTerminal: true,
    });
    sock.ev.on('creds.update', saveCreds);
    sock.ev.on('connection.update', (u) => u.connection === 'open' ? console.log('Connecté !') : null);
}
start();
