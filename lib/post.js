export const grupPOST = -1003088650853
import { botPosting as bot } from '../alat/bot.js'
export async function toPost(media, caption) {
  const text =
    `<blockquote><b>Perhatian</b> !!!\nJika BELI = <b>REKBER</b></blockquote>` +
    `<i>Keterangan :</> ` +
    `<blockquote expandable> ${caption}</blockquote>` +
    `#REKBER_SETEMPAT`
  try {
    const a = await bot.telegram.sendPhoto(grupPOST, media, {
      caption: text,
      parse_mode: 'HTML',
      reply_to_message_id: 72549,
      reply_markup: {
        inline_keyboard: [
          [
            {
              text: 'Beli sekarang',
              url: `https://t.me/dream_str?text=Minta kontak yang post ${caption}`,
            },
          ],
        ],
      },
    })
    return a
  } catch (error) {
    console.log(error)
  }
}
