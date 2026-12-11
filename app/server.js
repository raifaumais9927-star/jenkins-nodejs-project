
const http = require('node:http');

function createServer() {
    return http.createServer((req, res) => {

        if (req.url === '/health') {
            res.writeHead(200, {
                'Content-Type': 'application/json'
            });

            res.end(JSON.stringify({
                status: 'healthy',
                application: 'Jenkins Node.js Demo'
            }));

            return;
        }

        res.writeHead(200, {
            'Content-Type': 'text/html'
        });

        res.end(`
            <h1>Hello from Jenkins CI/CD!</h1>
            <p>Node.js application is running.</p>
            <p>Deployed using Docker.</p>
        `);
    });
}

if (require.main === module) {
    const PORT = process.env.PORT || 3000;

    createServer().listen(PORT, '0.0.0.0', () => {
        console.log(`Server running on port ${PORT}`);
    });
}

module.exports = { createServer };

