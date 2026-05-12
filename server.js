console.log('This is day 1 of Backend Journey')

const fs = require('fs');

fs.writeFile('output.txt', 'This is simple txt file', (err) => {
    if (err) console.log('error occured');
    else console.log('File written succesfully');
    
    
})