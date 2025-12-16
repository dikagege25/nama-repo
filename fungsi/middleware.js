import { botPosting } from '../alat/bot.js'
import { sesi } from './bot/sesi.js'

export function middleware() {
  try {
    return botPosting.use(async (msg, next) => {
      msg.answerCbQuery(`Data sedang di proses . . .`)
      if (msg.callbackQuery) {
        sesi.set(msg.from.id, msg.callbackQuery.data)
        console.log(sesi)
        try {
          await msg.deleteMessage()
        } catch (error) {}
      }
      next()
    })
  } catch (error) {}
}
