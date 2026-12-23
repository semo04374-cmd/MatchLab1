const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const root = __dirname;
const port = Number(process.env.PORT || 3000);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webmanifest': 'application/manifest+json',
};

const server = http.createServer((req, res) => {
  const requestPath = decodeURIComponent((req.url || '/').split('?')[0]);
  let relative = requestPath === '/' ? 'index.html' : requestPath.replace(/^\/+/, '');
  const knownRoute = pagesForServer.find(route => `/${route}` === requestPath);
  if (knownRoute) relative = 'index.html';
  let file = path.resolve(root, relative);
  if (!file.startsWith(root + path.sep)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    file = path.join(root, 'index.html');
  }
  fs.readFile(file, (error, data) => {
    if (error) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    res.writeHead(200, {
      'Content-Type': types[path.extname(file)] || 'application/octet-stream',
      'Cache-Control': file.endsWith('index.html') ? 'no-cache' : 'public, max-age=3600',
    });
    res.end(data);
  });
});

const pagesForServer = [
  'video-analysis','reports','tactical-analysis','audio-analysis','performance-center',
  'player-analysis','team-analysis','team-plan','lineup-analysis','match-simulation','signal-export'
];

server.listen(port, '0.0.0.0', () => {
  console.log(`MatchLab listening on http://0.0.0.0:${port}`);
});
