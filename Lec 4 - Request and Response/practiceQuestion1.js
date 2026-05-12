const http = require("http");

const server = http.createServer((req, res) => {
    console.log(req.url, req.method);

    res.setHeader("Content-Type", "text/html");
    res.write("<html>");
    res.write("<head><title>Complete Backend Journey</title></head>");
    res.write("<body>");

    // Navigation Bar (Common for all pages)
    res.write(`
        <nav style="background:#333; padding:15px; text-align:center;">
            <a href="/" style="color:white; margin:0 15px; text-decoration:none;">Home</a>
            <a href="/men" style="color:white; margin:0 15px; text-decoration:none;">Men</a>
            <a href="/women" style="color:white; margin:0 15px; text-decoration:none;">Women</a>
            <a href="/kids" style="color:white; margin:0 15px; text-decoration:none;">Kids</a>
            <a href="/cart" style="color:white; margin:0 15px; text-decoration:none;">Cart</a>
        </nav>
    `);

    // Routing Logic
    if (req.url === '/' || req.url === '/home') {
        res.write('<h1>Welcome to Home Page</h1>');
    } 
    else if (req.url === '/men') {
        res.write('<h1>Welcome to Men Page</h1>');
    } 
    else if (req.url === '/women') {
        res.write('<h1>Welcome to Women Page</h1>');
    } 
    else if (req.url === '/kids') {
        res.write('<h1>Welcome to Kids Page</h1>');
    } 
    else if (req.url === '/cart') {
        res.write('<h1>Welcome to Cart Page</h1>');
    } 
    else {
        res.write('<h1>404 - Page Not Found</h1>');
    }

    res.write("</body>");
    res.write("</html>");
    res.end();
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});