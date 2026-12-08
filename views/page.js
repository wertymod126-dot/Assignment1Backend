function renderPage({ error, result } = {}) {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>BMI Calculator</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <main class="card">
    <h1>BMI Calculator</h1>
    <form method="POST" action="/calculate-bmi">
      <label>Weight (kg)
        <input type="number" name="weight" step="any" required>
      </label>
      <label>Height (m)
        <input type="number" name="height" step="any" required>
      </label>
      <button type="submit">Calculate</button>
    </form>
    ${error ? `<p class="message error">${error}</p>` : ''}
    ${result ? `<div class="message result ${result.cls}">
      <strong>BMI: ${result.bmi.toFixed(1)}</strong>
      <span>${result.label}</span></div>` : ''}
  </main>
</body>
</html>`;
}
module.exports = renderPage;