import { botCekData, botPosting } from '../../alat/bot.js'
import { toPost } from '../../lib/post.js'
import prisma from '../../lib/prisma.js'
import { sesi } from '../bot/sesi.js'

export function callback(type) {
  if (type === 'cek') {
    botCekData.action(/post/, async (msg) => {
      const id = msg.callbackQuery.data.replace(`post`, '')
      const response = await prisma.bahan.findUnique({ where: { id: parseInt(id) } })
      if (response) {
        await toPost({ url: response.imageUrl }, response.caption)
      }
    })
  } else if (type === 'posting') {
    botPosting.on('callback_query', async (msg) => {
      const callback_data = msg.callbackQuery.data
      await msg.deleteMessage()
      sesi.set(msg.from.id, callback_data)
      switch (callback_data) {
        case 'posting':
          msg.reply(
            `Pilih posisi anda sekarang ${msg.from.first_name}\nIngin jual / beli ?`,
            {
              reply_markup: {
                inline_keyboard: [
                  [
                    { text: 'Jual AKUN', callback_data: `jual_akun` },
                    { text: 'Beli AKUN', callback_data: 'beli_akun' },
                  ],
                ],
              },
            },
          )
          break
        case 'jual_akun':
          sesi.set('sesi', `jual_akun`)
          msg.reply(
            `<blockquote>Oke lanjut ke  pengisian formulir.</>\n<blockquote><b>Perlu di ingat jika post disini wajib menggunakan rekber setempat</b></>` +
              `Contoh pengisian yang tepat:` +
              `<blockquote>Keterangan : Monsep allkos nominus ,harga 500 k </>` +
              `Copy format dibawah ini dan kirim Tanpa media dulu ya`,
            {
              parse_mode: 'HTML',
              reply_markup: {
                inline_keyboard: [
                  [
                    {
                      text: 'Copy FORMAT',
                      copy_text: { text: 'Keterangan : \n#REKBER_SETEMPAT' },
                    },
                  ],
                ],
              },
            },
          )
          break
      }
    })
  }
}
botCekData.catch((err) => console.log(err))
botPosting.catch((err) => console.log(err))
