// Pastikan kamu isi ENV berikut di .env:
// CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET
import { v2 as cloudinary } from 'cloudinary'
cloudinary.config({
  cloud_name: 'dckbegwgp',
  api_key: '348954618436859',
  api_secret: 'UqbfzqTS5UZE8cKL172rBmXnJyw',
})

export default cloudinary
