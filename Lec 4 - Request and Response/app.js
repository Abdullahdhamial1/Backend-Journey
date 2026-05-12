const http = require('http');

const server = http.createServer((req, res) => {
    console.log(req.url, req.method, req.headers); // ya hmary kam ki cheezyn hain in ki bases per hum na differnt differnt kam karny hain
    
    // Abhi response Bi dene ha browser ko 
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
    
});