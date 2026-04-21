import winston from 'winston'

export const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    winston.format.json()
  ),
  transports: [
    new winston.transports.Console({
        format: winston.format.combine(
            winston.format.colorize(),
            winston.format.printf(({ level, timestamp, message, ...metadata }) => {
                let msg = `${timestamp} [${level}]: ${message}`
                if (Object.keys(metadata).length) {
                    msg += JSON.stringify(metadata, null, 2)
                }
                return msg
            })
        )
    })
  ],
})

export default {
    logger
}
