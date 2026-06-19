/**
 * Logger utility for structured logging across the test framework
 * Provides different log levels and timestamp formatting
 */

export class Logger {
  static INFO = 'INFO';
  static DEBUG = 'DEBUG';
  static WARN = 'WARN';
  static ERROR = 'ERROR';

  static log(level, message, data = null) {
    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] [${level}] ${message}`;

    if (data) {
      console.log(logMessage, JSON.stringify(data, null, 2));
    } else {
      console.log(logMessage);
    }
  }

  static info(message, data = null) {
    this.log(this.INFO, message, data);
  }

  static debug(message, data = null) {
    this.log(this.DEBUG, message, data);
  }

  static warn(message, data = null) {
    this.log(this.WARN, message, data);
  }

  static error(message, data = null) {
    this.log(this.ERROR, message, data);
  }
}
