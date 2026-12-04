# 12THWAY Website

## Kaise chalayein
`index.html` ko browser mein double-click karke kholo (internet chahiye: GSAP aur Google Fonts online load hote hain).
Ya VS Code ka "Live Server" use karo.

## Files
- `index.html`    page ka structure aur text (headings, paragraphs, buttons)
- `css/style.css` design (colors, sizes, layout)
- `js/config.js`  **yahan images, videos aur logo set hote hain**
- `js/main.js`    saari animations (scroll, 3D gallery, slider)
- `images/`       saari images (naam slot ke hisaab se hain)
- `videos/`       apni mp4 videos yahan rakho

## Images kahan lagani hain (sabse easy tareeqa)
`images/` folder mein file ko **usi naam se replace** kar do. Code badalna nahi padega.

| File ka naam            | Website mein kahan dikhti hai                         | Size (approx)   |
|-------------------------|--------------------------------------------------------|-----------------|
| hero-1.jpg, hero-2.jpg  | Top par do halves (Creative / Technology)              | 1920x1080       |
| expand-creative.jpg     | Creative ki badi image jo scroll par phailti hai       | 1920x1080       |
| expand-technology.jpg   | Technology ki badi image jo scroll par phailti hai     | 1920x1080       |
| gallery-01 ... 14.jpg   | 3D curved gallery ke cards                             | 800x1050 (portrait) |
| ring-01 ... 14.jpg      | "Work that holds up" ka gol photo ring                 | 600x800 (portrait)  |
| wall-01 ... 12.jpg      | "Content worth watching" wall (4 columns x 3)          | ~800 wide       |
| work-01 ... 03.jpg      | "Recent work" ke 3 projects                            | 1200x900        |
| testimonial-01 ... 03.jpg | Testimonial slider ka bada card (video poster bhi)   | 1600x1000       |

Logo: `LOGO` ko `js/config.js` mein set karo, jaise `const LOGO='images/logo.svg';`

## Videos kahan lagani hain
`js/config.js` mein `VIDS` ke andar mp4 ka path likho. Wo image ki jagah muted looping video ban jati hai.
Sabse behtareen jagah:
1. `wall` (Content worth watching), 12 tiles
2. `hero` (top ke dono halves)
3. `tm` (testimonial video card)
4. `ex` (expanding sections) aur `work` (recent work)

Example:
```js
hero:['videos/creative.mp4','videos/tech.mp4'],
wall:['videos/w1.mp4','','videos/w3.mp4', ...],   // '' = image hi rahegi
```
Tip: videos 5 se 8 MB se chhoti rakho (H.264 mp4), warna page slow hoga.

## Text kahan badalna hai
- Zyadatar text `index.html` mein hai. Sample cheezein (numbers 120/38/40+, CLIENT 1-8, Project one/two/three, phone, email, testimonials) badal dena.
- Testimonials ka text `js/main.js` mein `const T=[...]` ke andar hai.
- Division ke naam `js/main.js` mein `CR` (Creative) aur `TC` (Technology) lists mein hain.

## Fonts
Abhi Outfit fallback hai. Garet aur Glacial Indifference ki font files `fonts/` folder mein rakh kar `css/style.css` ke start mein `@font-face` add karo.
