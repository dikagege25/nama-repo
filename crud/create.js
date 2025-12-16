import prisma from '../lib/prisma.js'

const createData = async (type, data) => {
  if (type === 'bahan') {
    const response = await prisma.bahan.create({ data: data })
    return response
  }
}
export { createData }
