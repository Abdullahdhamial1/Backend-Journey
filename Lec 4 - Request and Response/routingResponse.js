const http = require('http');

const server = http.createServer((req, res) => {
    console.log(req.url, req.method, req.headers);
    if (req.url === '/') {
        res.setHeader('Content-Type', 'text/html');
        res.write('<html>');
        res.write('<head><title>Complete Backend Journey</title></head>');
        res.write('<body>');
        res.write('<h1>Wellcome to Home</h1>');
        res.write('<h1>Backend With Abdullah Liaqat</h1>');
        res.write('</body>');
        res.write('</html>');
        return res.end();
    } else if (req.url === '/products') {
        res.setHeader('Content-Type', 'text/html');
        res.write('<html>');
        res.write('<head><title>Complete Backend Journey</title></head>');
        res.write('<body>');
        res.write('<h1>Products Page</h1>');
        res.write('<h1>Checkout our Products</h1>');
        res.write('</body>');
        res.write('</html>');
        return res.end();
    }

    res.setHeader('Content-Type', 'text/html');
    res.write('<html>');
    res.write('<head><title>Complete Backend Journey</title></head>');
    res.write('<body>');
    res.write('<h1>Complete Backend Journey with Abdullah Liaqat</h1>');
    res.write('<h1>Like Share and subscribe </h1>');
    res.write('</body>');
    res.write('</html>');
    res.end();

})

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
})