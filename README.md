# 🧮 Calculator — Theme Gallery

A fully functional browser-based calculator built with pure HTML, CSS, and JavaScript — featuring 4 completely different visual themes you can switch between instantly.

---

## 🔗 Links

| | |
|---|---|
| 📁 *GitHub Repository* | [github.com/maitrishivhare/calculator](https://github.com/maitrishivhare/calculator.git) |
| 🌐 *Live Demo* | [maitrishivhare.github.io/calculator](https://maitrishivhare.github.io/calculator/) |

---

## 🚀 Live Features

- Basic arithmetic: Addition, Subtraction, Multiplication, Division
- Decimal point input
- Percentage (%) calculation
- Toggle positive/negative (+/−)
- Operator chaining (e.g. 5 + 3 × 2)
- Divide-by-zero error handling
- Expression history shown above the display
- Flash animation on result
- Full keyboard support
- 4 switchable CSS themes

---

## 🎨 Themes

| Theme | Style | Font | Colors |
|---|---|---|---|
| ⚡ Neon Noir | Dark cyberpunk | Bebas Neue + Share Tech Mono | Black + Cyan glow |
| ✦ Luxury Gold | Elegant & refined | Playfair Display + DM Sans | Warm beige + Gold |
| 👾 Pixel Arcade | Retro 8-bit game | Press Start 2P | Deep purple + Magenta/Green |
| 🫧 Soft Bubble | Pastel glassmorphism | Quicksand | Frosted pastels + Purple |

---

## 📁 File Structure

calculator/
│
├── index.html       → HTML structure & button layout
├── styles.css       → All 4 theme styles + base layout
└── script.js        → Calculator logic + keyboard support


---

## ⚙️ How to Run

1. Download or clone the project files
2. Make sure all 3 files are in the *same folder*
3. Open index.html in any modern browser
4. No installation, no dependencies, no internet required

> If you are using the *single-file version*, just open the .html file directly in your browser.

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
|---|---|
| 0–9 | Input digits |
| . | Decimal point |
| + | Addition |
| - | Subtraction |
| * | Multiplication |
| / | Division |
| Enter or = | Calculate result |
| Backspace | Delete last digit |
| Escape | Clear all (AC) |
| % | Percentage |

---

## 🧠 JavaScript Concepts Used

- *State object* — tracks current number, previous number, active operator, and eval flag
- *Event delegation* — single listener on the button grid handles all clicks via data-action attributes
- *Switch statement* — routes each operator to the correct math operation
- *Error handling* — catches division by zero and displays a styled error message
- *Keyboard mapping* — keyMap object maps keyboard keys to calculator actions
- *String manipulation* — manages number entry, decimal prevention, sign toggling
- *DOM manipulation* — textContent, classList, getElementById for display updates

---

## 🎨 CSS Concepts Used

- *CSS Variables (--var)* — each theme uses custom properties for radius, gap, colors
- *CSS Grid* — grid-template-columns: repeat(4, 1fr) for button layout
- *grid-row: span 2* — equals button spans two rows
- *grid-column: span 2* — zero button spans two columns
- *backdrop-filter: blur()* — glassmorphism effect in Soft Bubble theme
- *text-shadow* — neon glow effects in Neon Noir and Pixel Arcade themes
- *box-shadow* — depth and glow effects across all themes
- *CSS Animations (@keyframes)* — flash animation on equals result
- *Pseudo-elements (::before, ::after)* — decorative corner accents
- *Transitions* — smooth hover and active states on all buttons

---

## 🏗️ HTML Structure
html
<body class="t1">               <!-- Theme class on body (t1–t4) -->

  <div class="theme-bar">       <!-- Theme switcher buttons -->

  <div class="calculator">      <!-- Main calculator wrapper -->
    <div class="display-wrap">  <!-- Screen area -->
      <div id="expression">     <!-- Running expression -->
      <div id="display">        <!-- Main number display -->

    <div class="btn-grid">      <!-- 4-column CSS grid -->
      <button data-action="..."> <!-- Each button with data attributes -->


---

## 🔢 How the Calculator Logic Works

User clicks "7"   → inputNum("7")     → state.current = "7"
User clicks "+"   → inputOp("+")      → state.previous = "7", state.operator = "+"
User clicks "3"   → inputNum("3")     → state.current = "3"
User clicks "="   → calc()            → 7 + 3 = 10 → state.current = "10"


*Operator chaining:*

5 + 3 → (press ×) → evaluates 5+3=8 first → then sets operator to ×


---

## 📌 Browser Compatibility

| Browser | Supported |
|---|---|
| Chrome 80+ | ✅ |
| Firefox 75+ | ✅ |
| Safari 13+ | ✅ |
| Edge 80+ | ✅ |

> backdrop-filter (used in Soft Bubble theme) may not work in older Firefox versions.

---

## 👨‍💻 Built With

- HTML5
- CSS3 (Grid, Variables, Animations, Glassmorphism)
- Vanilla JavaScript (ES6+)
- Google Fonts (Bebas Neue, Share Tech Mono, Playfair Display, DM Sans, Press Start 2P, Quicksand)

---

## 📄 License

This project is open source and free to use for personal and educational purposes.
