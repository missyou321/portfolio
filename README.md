# Portfolio — Web & Desktop Systems

เว็บ Portfolio แบบ Static (HTML + Tailwind CSS CDN + Vanilla JS) ไม่ต้องใช้ build, PHP หรือ Database
อัปโหลดขึ้น GitHub Pages ได้ทันที

## โครงสร้าง

```
portfolio-github-pages/
├── index.html                 โครงหน้าเว็บ
├── style.css                  สไตล์คอมโพเนนต์ + หน้าพิมพ์ A4 (Print / Save as PDF)
├── .nojekyll                  ให้ GitHub Pages เสิร์ฟไฟล์ตามจริง
├── HOW-TO-UPDATE.md           ★ วิธีเพิ่มผลงาน / เอาขึ้น GitHub / Export Resume (ภาษาไทย ทีละขั้น)
├── tools/gen-placeholders.js  สร้างภาพ placeholder จาก data.js (ใช้ตอนเพิ่มโปรเจกต์)
├── private/                   Resume (เก็บในเครื่องเท่านั้น — อยู่ใน .gitignore ไม่ขึ้น GitHub)
└── assets/
    ├── favicon.svg
    ├── js/
    │   ├── data.js            ★ ข้อมูลทั้งหมด (โปรไฟล์ ความเชี่ยวชาญ โปรเจกต์ + resumeHighlights) ใช้ร่วมกับ Resume
    │   └── app.js             render, filter, ค้นหา, modal, print
    ├── placeholders/          ภาพ placeholder (SVG) ของแต่ละโปรเจกต์
    └── screenshots/           วางภาพหน้าจอจริงที่นี่ (อ่าน README ข้างใน)
```

## แก้ไขข้อมูล

เปิด `assets/js/data.js`

1. **โปรไฟล์** (`profile`): ชื่อ, ตัวย่อ (`initials`), ตำแหน่ง, อีเมล, GitHub, LINE, เบอร์โทร (เว้นว่างได้ = ไม่แสดง)
2. **โปรเจกต์** (`projects`): แก้ข้อความ, ตั้ง `featured: true` เพื่อขึ้นก่อนและติดป้าย ★
3. **ลิงก์**: `links: { github: 'https://github.com/...', demo: 'https://...' }` (เว้นว่าง = แสดงว่า Private)
4. **ภาพหน้าจอ**: ดู `assets/screenshots/README.md`

ถ้าเพิ่มหรือแก้โปรเจกต์ ให้ใช้ชื่อเทคโนโลยีใน `stack` ให้ตรงกับรายการใน `stackGroups` เพื่อให้ตัวนับจำนวนโปรเจกต์ในส่วน Tech Stack ถูกต้อง

เมื่อเพิ่มโปรเจกต์ใหม่ (ที่ยังไม่มีภาพจริง) ให้สร้างภาพ placeholder ใหม่ด้วย Node.js:

```bash
node tools/gen-placeholders.js assets/js/data.js assets/placeholders
```

## ดูบนเครื่อง

เปิด `index.html` ด้วยเบราว์เซอร์ได้เลย (ต้องต่ออินเทอร์เน็ตเพื่อโหลด Tailwind CDN และฟอนต์)

## อัปโหลดขึ้น GitHub Pages

```bash
cd portfolio-github-pages
git init
git add .
git commit -m "Portfolio site"
git branch -M main
git remote add origin https://github.com/<username>/<repo>.git
git push -u origin main
```

จากนั้นใน GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**
รอประมาณ 1 นาที เว็บจะอยู่ที่ `https://<username>.github.io/<repo>/`
(ถ้าตั้งชื่อ repo เป็น `<username>.github.io` จะได้ URL `https://<username>.github.io/`)

## ฟีเจอร์

- Dark mode, responsive ทุกขนาดจอ
- กรอง `ทั้งหมด / Web App / Desktop App` + ค้นหาจากชื่อ ฟีเจอร์ และเทคโนโลยี (คลิก chip ในส่วน Tech Stack เพื่อกรองได้)
- Modal รายละเอียด: ปัญหาที่แก้, ฟีเจอร์หลัก, Architecture, Tech stack, ลิงก์ GitHub/Demo, ภาพหน้าจอ, โปรเจกต์ที่ทำงานร่วมกัน
  ปุ่ม ← → เลื่อนดูโปรเจกต์ถัดไป, Esc ปิด, ลิงก์ตรงได้ด้วย `#project/<id>`
- **Print / PDF**: ปุ่มบนเมนูจะพิมพ์เป็นเอกสาร A4 ตามตัวกรองที่เลือก ปุ่มพิมพ์ใน modal จะพิมพ์เฉพาะโปรเจกต์นั้น
  (เลือก "Save as PDF" ในหน้าต่างพิมพ์ของเบราว์เซอร์)

## ความปลอดภัยของข้อมูล

เว็บนี้เป็นสาธารณะ ห้ามใส่ชื่อองค์กร IP/โดเมนภายใน connection string รหัสผ่าน หรือข้อมูลผู้ป่วย/พนักงาน
ทั้งในไฟล์ข้อมูลและในภาพหน้าจอ
