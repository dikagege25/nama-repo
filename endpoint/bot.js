import { botCekData, botPosting } from '../alat/bot.js'
import { createData } from '../crud/create.js'
import { sesi } from '../fungsi/bot/sesi.js'
import { startBotCek, startBotPosting } from '../fungsi/bot/start.js'
import { callback } from '../fungsi/callback/index.js'
import { upload } from '../fungsi/upload.js'

botCekData.launch()
startBotCek()
callback('cek')
botCekData.on('photo', async (msg) => {
  const photo = msg.message.photo
  const fielId = photo.pop().file_id
  const link = await botCekData.telegram.getFileLink(fielId)
  console.log(link)
  const response = await upload(link.href)
  a
  await createData('bahan', {
    imageUrl: response.secure_url,
    caption: msg.message.caption,
  }).then((dt) => {
    msg.replyWithPhoto(
      { url: dt.imageUrl },
      {
        caption: dt.caption,
        reply_markup: {
          inline_keyboard: [[{ text: 'Post sekarang', callback_data: `post${dt.id}` }]],
        },
      },
    )
  })
})
botPosting.launch()
startBotPosting()
callback('posting')
botPosting.on('text', (msg) => {
  const sesii = sesi.get('sesi')
  if (sesii === 'jual_akun') {
    try {
      if (msg.message.text.includes(`#REKBER_SETEMPAT`)) {
      } else {
        msg.reply(`Wajib akhiri dengan text #REKBER_SETEMPAT`)
      }
    } catch (error) {}
  }
})
