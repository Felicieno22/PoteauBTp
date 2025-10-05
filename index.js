const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

const MIME_TYPES = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif'
};

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        serveFile(res, path.join(__dirname, 'pages', 'home.html'));
    } else {
        const filePath = path.join(__dirname, req.url);
        const ext = path.extname(filePath);
        
        if (MIME_TYPES[ext]) {
            serveFile(res, filePath, MIME_TYPES[ext]);
        } else {
            res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('Page non trouvée');
        }
    }

    function serveFile(res, filePath, contentType = 'text/html') {
        fs.readFile(filePath, (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
                res.end('Erreur interne du serveur');
            } else {
                res.writeHead(200, { 'Content-Type': `${contentType}; charset=utf-8` });
                res.end(data);
            }
        });
    }
});
server.listen(PORT, () => {
    console.log(`Le serveur sur http://localhost:${PORT}`);
});