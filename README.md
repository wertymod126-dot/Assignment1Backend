# Assignment 1
 
**Name:** Shangerey Adilbek

**Group:** SE-2513

 
---
 
 
## Project Structure
 
```
bmi-calculator/
├── server.js          # Express app, middleware and routes
├── bmi.js             # Pure logic: input parsing/validation, BMI calculation, category
├── views/
│   └── page.js        # Function that renders the HTML page (form, error, result)
├── public/
│   └── style.css      # Styling
├── package.json
└── README.md
```
 
##
 
### Step 1: Create a new Node.js project
 
I checked that Node.js was installed, created the project folder and initialized it with `npm init -y`, which generated `package.json`. 
 
```bash
npm init -y
npm install express
```
 
<img width="790" height="522" alt="изображение" src="https://github.com/user-attachments/assets/e9bc8b85-98d5-46b9-a822-da53ef0499fc" />

 
---
 
### Step 2: Create an Express server
 
In `server.js` I created an Express application and made it listen on port 3000. A message in the console confirms that the server has started.
 
 
<img width="630" height="180" alt="изображение" src="https://github.com/user-attachments/assets/fc3c62b5-bd25-4669-942f-2cfcd9287148" />
<img width="640" height="52" alt="изображение" src="https://github.com/user-attachments/assets/563470d3-6fd7-4c1a-aef7-7fa910d982dd" />


 
---
 
### Step 3: Middleware and request parsing
 
I enabled the built-in body-parsing middleware so that data from POST form submissions is available in `req.body`:
 
Without this line `req.body` would be `undefined`. I also added `express.static` so the browser can load `style.css` from the `public` folder:

<img width="474" height="49" alt="изображение" src="https://github.com/user-attachments/assets/2d762066-220b-4dec-88ae-f50421a3802a" />

---
 
### Step 4: BMI calculator endpoints
 
**`GET /`** returns an HTML form where the user enters weight (kg) and height (m).
 
**`POST /calculate-bmi`** receives the form data, validates it, calculates the BMI and returns the result page.
 
**Server-side validation** (in `bmi.js`) checks that:
1. both values are present and not empty,
2. both values are finite numbers,
3. both values are strictly greater than 0.
 
If any check fails, the server responds with status **400** and an error message, and the form is shown again. Server-side validation is necessary because client-side checks (`required`, `min`) can be bypassed.
 
 
<img width="1025" height="250" alt="изображение" src="https://github.com/user-attachments/assets/3dca9421-e0a7-4b85-a8aa-3f66a6ff1bee" />
<img width="638" height="280" alt="изображение" src="https://github.com/user-attachments/assets/6362792e-e973-4d86-b46c-f7524fe8b4c7" />

 
---
 
### Step 5: Return the BMI result
 
The BMI is calculated with `weight / (height * height)` and displayed rounded to one decimal place, together with its category:
 
| Category | BMI range used |
|---|---|
| Underweight | BMI < 18.5 |
| Normal weight | 18.5 ≤ BMI < 25 |
| Overweight | 25 ≤ BMI < 30 |
| Obese | BMI ≥ 30 |

<img width="329" height="65" alt="изображение" src="https://github.com/user-attachments/assets/f2991c72-71ac-4ed6-81b1-a294db66a0db" />
<img width="599" height="139" alt="изображение" src="https://github.com/user-attachments/assets/0883eb65-b63a-406c-8058-978061aacc89" />


 
---
 
### Step 6: User interface and styling
 
I wrote a clean, responsive form in `public/style.css`:
 
- A centered card with `max-width` and `width: 100%`, plus a media query for small screens.
- Styled input fields (padding, rounded borders, visible focus ring) and a button with a hover state.
- A red message box for invalid input.
- **Color-coded results:**
  - Underweight: blue
  - Normal weight: green
  - Overweight: yellow
  - Obese: red
 
The form also has the `required` attribute and `step="any"` on the number inputs for basic client-side feedback, but the server remains the source of truth for validation.

 <img width="541" height="401" alt="изображение" src="https://github.com/user-attachments/assets/4766d5ba-e1cb-4af0-bbf7-5ab9076fbf4c" />
  <img width="480" height="446" alt="изображение" src="https://github.com/user-attachments/assets/a40eb97d-bb3c-42ee-b829-3fa61f62bd6a" />
  <img width="469" height="478" alt="изображение" src="https://github.com/user-attachments/assets/1637e51d-2af1-4993-8aa9-0a0b4ba21805" />
  <img width="527" height="475" alt="изображение" src="https://github.com/user-attachments/assets/c03319f9-e102-4971-8ee8-80a2dc8c4a8a" />
  <img width="580" height="495" alt="изображение" src="https://github.com/user-attachments/assets/da3ccd8c-0ea7-4fbb-be60-f6ff078dc2c2" />

---
 
## Summary of My Work Process
 I started by creating a Node.js project, installing Express and building a server with two routes: GET / for the form and POST /calculate-bmi for the calculation. I kept the BMI logic in a separate file, bmi.js, so the server code stays short and easy to read. The server validates the input on the server side and returns status 400 with an error message if a value is missing, not a number, or not greater than 0. The task's category ranges left small gaps, so I used the standard cutoffs of 25 and 30 to make sure every BMI value has a category. I added CSS to make the page responsive and to color the result by category, then tested normal and invalid inputs and took screenshots. This assignment helped me understand how routing, middleware and request handling work in Express.

 
