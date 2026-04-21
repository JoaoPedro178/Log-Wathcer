import path from 'node:path'
import lw from './LogWatcher.js'

const logPath = path.join(import.meta.dirname, 'log_1.tsv')
const logWatch = await lw.LogWatcher.create(logPath)
logWatch.start()
