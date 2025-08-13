const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');
const Handlebars = require('handlebars');

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});


// This is the code that runs when someone fills out our form
app.post('/generate', (req, res) => {
    // Get the information the user submitted
    const userData = req.body;

    // Read our portfolio template file
    const templatePath = path.join(__dirname, 'templates', 'default', 'index.html');
    const source = fs.readFileSync(templatePath, 'utf-8');

    // Prepare the template to be filled with data
    const template = Handlebars.compile(source);

    // Fill the template with the user's data to create the final HTML
    const finalHtml = template(userData);

    // Create a unique filename and save the new file in the 'public' folder
    const fileName = `portfolio-${Date.now()}.html`;
    const outputPath = path.join(__dirname, 'public', fileName);
    fs.writeFileSync(outputPath, finalHtml);

    // Send a message back to the user with a link to their new portfolio
    res.send(`<h1>Success!</h1><p>Your portfolio has been generated. You can view it here: <a href="/${fileName}">My Portfolio</a></p>`);
});

// Start the server and listen for requests
app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});
