    import { format } from "date-fns";
    import { v4 as uuidv4 } from "uuid";
    import fs from "fs";
    const { promises: fsPromises } = fs;
    import { dirname, join } from "path";
    import { fileURLToPath } from "url";

    // Fix __dirname for ES modules
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = dirname(__filename);

    // Logging utility
    export const logEvents = async (message, logFileName) => {
    const dateTime = format(new Date(), 'yyyyMMdd\tHH:mm:ss');
    const logItem = `${dateTime}\t${uuidv4()}\t${message}\n`;

    try {
        const logsDir = join(__dirname, '..', '..', 'logs');

        // Create "logs" folder if it doesn't exist
        if (!fs.existsSync(logsDir)) {
        await fsPromises.mkdir(logsDir, { recursive: true });
        }

        // Append log message to file
        await fsPromises.appendFile(join(logsDir, logFileName), logItem);
    } catch (err) {
        console.error("Logging error:", err);
    }
    };

    // Express middleware
    export const logger = (req, res, next) => {
    logEvents(`${req.method}\t${req.url}\t${req.headers.origin}`, 'reqLog.log');
    console.log(`${req.method} ${req.path}`);
    next();
    };
