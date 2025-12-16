import qrcode from 'qrcode-terminal'
import pkg from 'whatsapp-web.js'
import { botPosting } from '../alat/bot.js'
import { grupPOST, toPost } from '../lib/post.js'
const { Client, LocalAuth } = pkg
export default function whatsapp(path) {
  const wa = new Client({
    authStrategy: new LocalAuth({ dataPath: path }),
    puppeteer: {
      args: [`--no-sandbox`],
      executablePath: '/root/.cache/puppeteer/chromium/linux-1045629/chrome-linux/chrome',
    },
  })
  wa.on('qr', (qr) => {
    qrcode.generate(qr, { small: true })
  })
  wa.on('ready', (msg) => {
    console.log('READy')
  })
  wa.on('message', async (msg) => {
    if (
      msg.body &&
      msg.body.length > 5 &&
      !msg.body.includes('https') &&
      !msg.body.includes('wa.me')
    ) {
      if (msg.hasMedia) {
        try {
          const buffer = await msg.downloadMedia()
          if (buffer) {
            const bf = Buffer.from(buffer.data, 'base64')
            await toPost({ source: bf }, msg.body.replaceAll('*', ''))
          }
        } catch (error) {
          console.log(error)
        }
      } else {
        try {
          const filter = msg.body.toLowerCase()
          console.log(filter)
          if (
            filter.includes('need') ||
            filter.includes('cari') ||
            filter.includes('wtb')
          ) {
            const textt = `<b>Ada yang lagi nyari nih</>\n Keterangan :<blockquote>\n <i>${msg.body}</i></>`
            await botPosting.telegram.sendMessage(grupPOST, textt, {
              parse_mode: 'HTML',
              reply_markup: {
                inline_keyboard: [
                  [
                    {
                      text: 'Minta kontak yang post ',
                      url: `tg://resolve?domain=dream_store_2&text=Minta kontak yang post ${msg.body}`,
                    },
                  ],
                ],
              },
            })
          }
        } catch (error) {
          console.log(error)
        }
      }
    }
  })
  wa.initialize()
}
