const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const PORT = 8080;
const FILE = 'us-city-finder.html';
const DIR = __dirname;

const MIME = {
  '.html': 'text/html',
  '.css':  'text/css',
  '.js':   'application/javascript',
  '.json': 'application/json',
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
};

const server = http.createServer((req, res) => {
  const filePath = path.join(DIR, req.url === '/' ? FILE : req.url);
  const ext = path.extname(filePath);
  const contentType = MIME[ext] || 'text/plain';

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  });
});

server.listen(PORT, () => {
  const url = `http://localhost:${PORT}/${FILE}`;

  console.log(`
╔══════════════════════════════════════════╗
║     US City Finder — Local Server        ║
╠══════════════════════════════════════════╣
║  Server running at:                      ║
║  ${url.padEnd(42)}║
║                                          ║
║  Your browser will open automatically.   ║
║  Press CTRL+C to stop the server.        ║
╚══════════════════════════════════════════╝
  `);

  // Open browser cross-platform
  const opener =
    process.platform === 'darwin' ? `open "${url}"` :
    process.platform === 'win32'  ? `start "${url}"` :
                                    `xdg-open "${url}"`;
  exec(opener);
});

process.on('SIGINT', () => {
  console.log('\nServer stopped.');
  process.exit();
});
