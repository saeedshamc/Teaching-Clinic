// Serial port access via the `serialport` npm package (Node native binding).
// Requires: npm install && npx electron-rebuild -f -w serialport
const { SerialPort, listPorts } = require("serialport");
const { ReadlineParser } = require("@serialport/parser-readline");

async function listAvailable() {
  return listPorts();
}

/** Open a port and collect lines for `durationMs`. */
function readLines(path, { baudRate = 9600, durationMs = 5000 } = {}) {
  return new Promise((resolve, reject) => {
    const port = new SerialPort({ path, baudRate, autoOpen: false });
    const parser = port.pipe(new ReadlineParser({ delimiter: "\n" }));
    const lines = [];

    parser.on("data", (line) => lines.push(line));
    port.on("error", reject);

    port.open((err) => {
      if (err) return reject(err);
      setTimeout(() => {
        port.close(() => resolve(lines));
      }, durationMs);
    });
  });
}

/** Send data and read one line response. */
function transact(path, data, { baudRate = 9600, timeoutMs = 3000 } = {}) {
  return new Promise((resolve, reject) => {
    const port = new SerialPort({ path, baudRate });
    const parser = port.pipe(new ReadlineParser({ delimiter: "\n" }));

    const timer = setTimeout(() => {
      port.close();
      reject(new Error("serial timeout"));
    }, timeoutMs);

    parser.once("data", (line) => {
      clearTimeout(timer);
      port.close(() => resolve(line));
    });
    port.on("error", (e) => { clearTimeout(timer); reject(e); });
    port.write(data + "\n");
  });
}

module.exports = { listAvailable, readLines, transact };
