📘 Frontend Quiz App

A modern and interactive Frontend Development Quiz built using HTML, CSS, and Vanilla JavaScript.

This project tests advanced frontend knowledge with dynamic question rendering, score tracking, local storage persistence, and celebration effects.


🚀 Features

🎯 Dynamic question rendering
✅ Instant answer validation (Correct / Wrong styling)
⏭️ Next question navigation
🎉 Confetti animation for full score
💾 LocalStorage support (progress saved on refresh)
🔁 Restart functionality
🎨 Clean and modern UI design using CSS variables


🧠 Topics Covered in the Quiz

JavaScript equality operators (== vs ===)

Array methods (reduce)

Event handling (preventDefault)

CSS stacking context (z-index)

Flexbox alignment (justify-content)

🛠 Technologies Used

HTML5

CSS3 (Custom Properties / Variables)

Vanilla JavaScript (ES6+)

js-confetti (CDN version)

📂 Project Structure
📦 Quiz-App
 ┣ 📄 index.html
 ┣ 📄 style.css
 ┣ 📄 app.js
 ┗ 📄 README.md

💡 How It Works

Questions are stored in a structured JavaScript array.

The UI is dynamically generated using DOM manipulation.

Each answer button stores its correctness using data-* attributes.

The app tracks:

Current question index

User score

Progress is saved in localStorage to prevent data loss on refresh.

When the quiz ends:

The final score is displayed

Confetti animation appears if the user gets a full score.

👩‍💻 Author

Nada Ashraf Ahmed
Frontend Developer