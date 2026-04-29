# 🌟 LAVISH UNISEX SALON & ACADEMY
## Website Documentation & Setup Guide

---

### 📁 Folder Structure

```
lavish-salon/
│
├── index.html          ← Main website file (open this in browser)
│
├── css/
│   └── style.css       ← All styles (premium gold theme, responsive)
│
├── js/
│   └── main.js         ← All interactions & WhatsApp form logic
│
├── images/             ← 📌 Replace placeholder images here
│   └── (add your photos here)
│
└── README.md           ← This file
```

---

### 🚀 How to Use

1. **Open `index.html`** in any web browser — it works offline.
2. **To deploy:** Upload the entire `lavish-salon/` folder to any web hosting.
3. **Images:** Replace Unsplash URLs in `index.html` with your own photos.

---

### 📲 WhatsApp Integration

All forms send directly to **+91 7708412377** via WhatsApp with formatted messages.

#### Appointment Booking Message Format:
```
✨ LAVISH SALON – APPOINTMENT REQUEST
━━━━━━━━━━━━━━━━━━━━
👤 Name: [Customer Name]
📞 Phone: [Phone Number]
💇 Service: [Selected Service]
📅 Date: [Preferred Date]
⏰ Time: [Preferred Time]
💬 Notes: [Special Requests]
━━━━━━━━━━━━━━━━━━━━
```

#### Academy Enrollment Message Format:
```
🎓 LAVISH ACADEMY – ENROLLMENT ENQUIRY
━━━━━━━━━━━━━━━━━━━━
👤 Name: [Student Name]
📞 Phone: [Phone Number]
📧 Email: [Email Address]
📚 Course: [Selected Course]
🗓️ Experience: [Experience Level]
💬 Message: [Additional Notes]
━━━━━━━━━━━━━━━━━━━━
```

---

### 🖼️ Replacing Images

Search for `https://images.unsplash.com/` in `index.html` and replace with your own:

| Section | Suggested Size |
|---------|---------------|
| Hero background | 1600×900px |
| Service cards | 600×400px |
| Gallery items | 500×500px |
| About main image | 700×520px |
| Academy image | 700×460px |

**Place images in the `images/` folder and update src attributes:**
```html
<!-- Before -->
<img src="https://images.unsplash.com/photo-xyz..." />

<!-- After -->
<img src="images/your-photo.jpg" />
```

---

### 🎨 Customization

#### Change Colors (in `css/style.css`):
```css
:root {
  --gold:       #C9A84C;   /* Primary gold */
  --gold-light: #E8C97A;   /* Light gold */
  --gold-dark:  #8B6914;   /* Dark gold */
  --black:      #0A0A0A;   /* Background */
}
```

#### Change WhatsApp Number (in `js/main.js`):
```js
const WHATSAPP_NUMBER = '917708412377'; // Change this
```

---

### ✅ Features Included

- [x] Sticky header (transparent → frosted on scroll)
- [x] Mobile hamburger menu with animations
- [x] Hero section with parallax background
- [x] Animated ticker / marquee banner
- [x] Pongal offer cards (6 offers)
- [x] Services grid (6 service categories)
- [x] Photo gallery (hover overlays)
- [x] About section with dual images
- [x] Academy section + enrollment form
- [x] Customer testimonials
- [x] Appointment booking form → WhatsApp
- [x] Academy enrollment form → WhatsApp
- [x] Google Maps integration
- [x] WhatsApp floating chat button
- [x] Notification popup (auto-dismiss)
- [x] Scroll reveal animations
- [x] Active nav link highlighting
- [x] Fully responsive (mobile + tablet + desktop)
- [x] Premium gold & black luxury theme
- [x] Cinzel + Cormorant Garamond fonts
- [x] Custom scrollbar
- [x] Footer with all links

---

### 📞 Contact Details in Website

- **Phone:** +91 7708412377
- **Email:** Udhayasaranu@gmail.com
- **Address:** No. 106/1, Kavery South Extension, RR Nagar, Pudukkottai Main Road, Thanjavur – 613005

---

*Built with pure HTML, CSS & JavaScript — no frameworks required.*
