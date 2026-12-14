function parseInput(body) {
    const w = String(body.weight ?? '').trim();
    const h = String(body.height ?? '').trim();
    if (!w || !h) return { error: 'Both weight and height are required.' };

    const weight = Number(w);
    const height = Number(h);
    if (!Number.isFinite(weight) || !Number.isFinite(height))
        return { error: 'Weight and height must be valid numbers.' };
    if (weight <= 0 || height <= 0)
        return { error: 'Weight and height must be greater than 0.' };

    return { weight, height };
}

function calculateBmi(weight, height) {
    return weight / (height * height);
}

function getCategory(bmi) {
    if (bmi < 18.5) return { label: 'Underweight', cls: 'underweight' };
    if (bmi < 25)   return { label: 'Normal weight', cls: 'normal' };
    if (bmi < 30)   return { label: 'Overweight', cls: 'overweight' };
    if (bmi < 40)   return { label: 'Obese', cls: 'obese' };
    return { label: 'Severe Obesity', cls: 'severeobesity' };
}

module.exports = { parseInput, calculateBmi, getCategory };