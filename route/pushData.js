import qrcode from 'qrcode-terminal'
import pkg from 'whatsapp-web.js'
import prisma from '../lib/prisma.js'
const { Client, LocalAuth } = pkg
const client = new Client({
  authStrategy: new LocalAuth({ dataPath: '/session/pushData' }),
  puppeteer: {
    args: [`--no-sandbox`],
    executablePath: '/root/.cache/puppeteer/chromium/linux-1045629/chrome-linux/chrome',
  },
})

client.initialize()
client.on('qr', (qr) => {
  qrcode.generate(qr, { small: true })
})
client.on('ready', async () => {
  console.log('WhatsApp ready...')

  const chats = await client.getChats()

  for (const chat of chats) {
    try {
      const messages = await chat.fetchMessages({ limit: 10 })
      for (const msg of messages) {
        let user = await prisma.user.findUnique({
          where: { number: msg.from.toString() },
        })
        if (!user) {
          user = await prisma.user.create({ data: { number: msg.from } })
        }
        await prisma.chat
          .create({ data: { text: msg.body, userId: user.id } })
          .then(() => console.log('Berhasil push', user))
      }
    } catch (err) {
      console.error(`Error pada chat ${chat.id._serialized}`, err)
    } finally {
    }
  }
})
