const http = require('http');

const PORT = 3000;

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json');

    if (req.url === '/health') {
        res.writeHead(200);
        res.end(JSON.stringify({
            status: 'healthy',
            application: 'DevOps Task Manager'
        }));
    } else {
        res.writeHead(200);
        res.end(JSON.stringify({
            message: 'Welcome to DevOps Task Manager',
            version: '1.0'
        }));
    }
});

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Application running on port ${PORT}`);
});
