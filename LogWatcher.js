import fs from 'node:fs'
import events from 'node:events'
import chk from 'chokidar'
import lg from './logger.js'
const PROTECTED_KEY = "UltraSecretPassword"

export class LogWatcher extends events.EventEmitter {
    constructor(filePath, initialSize, key) {
        if (key != PROTECTED_KEY) throw new Error("Utilizar o método create para instânciar")
        super()
        this.filePath = filePath
        this.fileSize = initialSize
    }
    static async create(filePath) {
        const size = (await fs.promises.stat(filePath)).size
        return new LogWatcher(filePath, size, PROTECTED_KEY)
    }
    start() {
        console.log(`Monitorando: ${this.filePath}`);
        chk.watch(this.filePath).on('change', () => this.readNewLines())
    }

    async readNewLines() {
        const stats = (await fs.promises.stat(this.filePath)).size;
        if (stats < this.fileSize) {
            this.fileSize = stats;
            return;
        }
        const stream = fs.createReadStream(this.filePath, {
            start: this.fileSize,
            end: stats,
            encoding: 'utf-8'
        });
        stream.on('data', (chunk) => {
            this.fileSize = stats;
            this.analyse(chunk)
        })
    }
    
    async analyse(content) {
        const regex = /erro/i
        const lines = content.split('\n')
        for await (const line of lines) {
            if (regex.test(line)) {
                lg.logger.error(`ERRO: ${line}`)
            }
        }
    }
}

export default {
    LogWatcher
}