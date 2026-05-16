const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
    console.log(req.url, req.method, req.headers); // ya hmary kam ki cheezyn hain in ki bases per hum na differnt differnt kam karny hain

    // Abhi response Bi dene ha browser ko 
    if (req.url === '/') {
        res.setHeader('Content-Type', 'text/html');
        res.write('<html>');
        res.write('<head><title>Complete Backend Journey</title></head>');
        res.write('<body>');
        res.write('<h1>Complete Backend Journey with Abdullah Liaqat</h1>');
        res.write('<h1>Enter Your Details : </h1>');
        res.write('<form action="/submit-details" method=""POST>');
        res.write('<input type = "text" name = "username" placeholder = "Enter your name : "><br><br>')

        res.write('<label for="gender">Gender : </label><br><br>');
        res.write('<input type = "radio" id="male" name = "gender" value="male"></input>')
        res.write('<label for="male">Male : </label>');
        res.write('<input type = "radio" id="female" name = "gender" value="female"></input>')
        res.write('<label for="female">Female : </label><br><br>');
        res.write('<button type="submit">Submit</button>')
        res.write('</form>');
        res.write('</body>');
        res.write('</html>');
        return res.end();
    } else if (req.method === 'POST' &&
        req.url.toLowerCase() === '/submit-details') {
        fs.writeFileSync('user.txt', 'Abdullah Liaqat');
        res.statusCode = 302;
        res.setHeader('Location', '/');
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

});