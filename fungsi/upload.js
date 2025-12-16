import cloudinary from '../lib/clouidnary.js'

export async function upload(fileId) {
  const response = await cloudinary.uploader.upload(fileId, { access_mode: 'public' })
  return response
}
