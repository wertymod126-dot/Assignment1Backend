const express = require('express');
const path = require('path');
const { parseInput, calculateBmi, getCategory } = require('./bmi');
const renderPage = require('./views/page');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => res.send(renderPage()));

app.post('/calculate-bmi', (req, res) => {
    const parsed = parseInput(req.body);
    if (parsed.error) return res.status(400).send(renderPage({ error: parsed.error }));

    const bmi = calculateBmi(parsed.weight, parsed.height);
    res.send(renderPage({ result: { bmi, ...getCategory(bmi) } }));
});

app.listen(PORT, () => console.log(`Running at http://localhost:${PORT}`));

