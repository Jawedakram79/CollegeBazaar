# CollegeBazaar — Greater Noida
### College Friendly Buy & Sell Marketplace

A fully working local marketplace web app for students in Greater Noida to buy and sell used books, gadgets, appliances, and more.

---

## How to Run in VS Code

### Option 1: Open Directly in Browser (Easiest)
1. Extract the ZIP file
2. Open the `collegebazaar` folder
3. Double-click `index.html` → it opens in your browser instantly!

### Option 2: Live Server (Recommended for Development)
1. Open VS Code
2. Go to **Extensions** (Ctrl+Shift+X)
3. Search for **"Live Server"** by Ritwick Dey and install it
4. Open the `collegebazaar` folder in VS Code
5. Right-click on `index.html` → **"Open with Live Server"**
6. The app opens at `http://127.0.0.1:5500`

### Option 3: VS Code + Terminal
```bash
# Navigate to folder
cd collegebazaar

# If you have Python installed:
python -m http.server 8080

# Then open: http://localhost:8080
```

---

## Project Structure
```
collegebazaar/
├── index.html    → Main HTML structure
├── style.css     → All styles and responsive design
├── app.js        → All functionality and data
└── README.md     → This file
```

---

## Features
- Browse 16 sample listings from 8 Greater Noida colleges
- Search, filter by category, condition, price range
- Filter by college (GNIOT, GL Bajaj, Sharda, Galgotias, NIET, etc.)
- Post new listings with category, condition, photos
- WhatsApp direct seller integration
- Save items to wishlist
- Responsive — works on mobile and desktop
- Urgent sale badges, discount % display

---

## Colleges Supported
- GNIOT, GL Bajaj, Sharda University, Galgotias
- NIET, Bennett University, Amity, IMS Noida

---

## Tech Stack
- Pure HTML5, CSS3, Vanilla JavaScript
- Google Fonts (Syne + DM Sans)
- No frameworks, no dependencies, no install needed!
