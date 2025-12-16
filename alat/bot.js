import dotenv from 'dotenv'
import { Telegraf } from 'telegraf'
dotenv.config()
export const botPosting = new Telegraf(process.env.BOT_POSTING)
export const botCekData = new Telegraf(process.env.BOT_CEK)
