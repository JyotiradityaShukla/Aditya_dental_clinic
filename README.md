# Aditya Dental Clinic — React App

A full static React website for **Aditya Dental Clinic, Kannauj**.

## Pages
- `/` — Home (Hero, Services preview, Why Us, CTA)
- `/services` — All 8 dental services
- `/doctor` — Dr. Rahul Shukla's profile & qualifications
- `/reviews` — 9 patient reviews with summary stats
- `/location` — Embedded Google Map (actual clinic pin) + hours & directions
- `/contact` — Appointment booking form + emergency contact

## Project Structure

```
aditya-dental-clinic/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.jsx / Navbar.css
│   │   ├── Footer.jsx / Footer.css
│   │   ├── ServiceCard.jsx
│   │   └── ReviewCard.jsx
│   ├── pages/
│   │   ├── Home.jsx    / Home.css
│   │   ├── Services.jsx
│   │   ├── Doctor.jsx  / Doctor.css
│   │   ├── Reviews.jsx / Reviews.css
│   │   ├── Location.jsx / Location.css
│   │   └── Contact.jsx / Contact.css
│   ├── data.js          ← all content & coordinates
│   ├── App.jsx          ← React Router setup
│   ├── index.js         ← entry point
│   └── index.css        ← global styles & CSS variables
├── package.json
└── README.md
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

## Customisation
- **Doctor name / bio** → `src/pages/Doctor.jsx`
- **Services** → `src/data.js` → `SERVICES` array
- **Reviews** → `src/data.js` → `REVIEWS` array
- **Map coordinates** → `src/data.js` → `CLINIC_COORDS`
- **Contact details** → `src/pages/Contact.jsx` and `src/components/Footer.jsx`
- **Colors / fonts** → `src/index.css` CSS variables under `:root`
