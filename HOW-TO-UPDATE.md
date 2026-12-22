# วิธีอัปเดตผลงาน (เว็บ Portfolio + Resume)

ทุกอย่างอยู่ในโฟลเดอร์เดียว: `D:\inetpub\wwwroot\portfolio-github-pages\`

```
portfolio-github-pages/
├── assets/js/data.js        ★ ข้อมูลผลงานทั้งหมด — ใช้ร่วมกันทั้งเว็บและ Resume
├── assets/profile.jpg       รูปโปรไฟล์ (ใช้ทั้งเว็บและ Resume)
├── index.html, style.css    หน้าเว็บ (ปกติไม่ต้องแก้)
└── private/                 ⚠ อยู่ในเครื่องเท่านั้น ไม่ขึ้น GitHub (มีเบอร์โทร)
    ├── resume.html          Resume A4 — เปิดแล้ว Print เป็น PDF
    └── Resume - Sutin Sukcharoen.pdf
```

**แก้ `data.js` ครั้งเดียว ได้ทั้ง 2 ที่:**

| แก้ใน data.js | เว็บ Portfolio | Resume |
|---|---|---|
| เพิ่มโปรเจกต์ใน `projects` | ขึ้นการ์ดใหม่ + ตัวนับ | ตัวเลข "xx ระบบ" อัปเดตเอง |
| เพิ่มใน `resumeHighlights` (สูงสุด 6) | – | ขึ้นในหัวข้อ Selected Projects |
| `profile` (ชื่อ อีเมล GitHub) | ✔ | – (ข้อมูลส่วนตัวของ Resume แก้ใน `private/resume.html`) |

---

## 1. เพิ่มผลงานใหม่ แบบให้ Claude ทำให้ (ง่ายสุด)

เปิด Claude Code ในโฟลเดอร์ `D:\inetpub\wwwroot` แล้วพิมพ์ เช่น

> เพิ่มผลงานใหม่ใน portfolio: `D:\inetpub\wwwroot\ชื่อโปรเจกต์`
> (ถ้าอยากให้ขึ้น Resume ด้วยให้บอก เช่น "ใส่ใน resume แทน Dashboard")

Claude จะ: สแกนโปรเจกต์ → เขียนชื่อ/ฟีเจอร์/สถาปัตยกรรม (ตัดชื่อองค์กร IP รหัสผ่าน ข้อมูลผู้ป่วยออก) →
เพิ่มลง `data.js` → สร้างภาพ placeholder → ตรวจว่า Resume ยังพอดี A4 หน้าเดียว → push ขึ้น GitHub

## 2. เพิ่มผลงานเอง

1. เปิด `assets/js/data.js` คัดลอกโปรเจกต์ที่คล้ายกันใน `projects` 1 ก้อน (ตั้งแต่ `{` ถึง `},`) แล้วแก้
   - `id` ต้องไม่ซ้ำ (ภาษาอังกฤษ ตัวเล็ก ใช้ `-`)
   - `category`: `'web'` หรือ `'desktop'` · `status`: `'online'` หรือ `'internal'`
   - ชื่อใน `stack` ให้สะกดตรงกับรายการใน `stackGroups` (ตัวนับ Tech Stack จะได้ถูก)
2. สร้างภาพ placeholder ของโปรเจกต์ใหม่ (ต้องมี Node.js):
   ```
   node tools/gen-placeholders.js assets/js/data.js assets/placeholders
   ```
3. ถ้าจะขึ้น Resume: เพิ่มใน `resumeHighlights` เช่น
   `{ id: 'my-new-app', name: 'ชื่อสั้นๆ 1 บรรทัด', stack: ['Node.js', 'SQL Server', 'Socket.IO'] },`
   (เกิน 6 รายการให้ลบอันเก่าออก 1 อัน)
4. เปิด `index.html` และ `private/resume.html` ในเบราว์เซอร์เพื่อตรวจ แล้วทำข้อ 3 (เอาขึ้น GitHub)

## 3. เอาขึ้น GitHub เอง

### วิธี A — Git Bash (แนะนำ)

เปิดเมนู Start พิมพ์ **Git Bash** แล้วรันทีละบรรทัด:

```bash
cd /d/inetpub/wwwroot/portfolio-github-pages
git status                         # ดูว่ามีไฟล์ไหนเปลี่ยน
git add -A                         # เลือกทุกไฟล์ที่เปลี่ยน (โฟลเดอร์ private/ ถูกข้ามอัตโนมัติ)
git commit -m "เพิ่มผลงาน ระบบ XXX"   # บันทึกพร้อมข้อความ
git push                           # ส่งขึ้น GitHub
```

### วิธี B — PowerShell

ในเครื่องนี้ `git` ไม่ได้อยู่ใน PATH ให้เรียกด้วย path เต็ม:

```powershell
cd D:\inetpub\wwwroot\portfolio-github-pages
$git = "$env:LOCALAPPDATA\Programs\Git\cmd\git.exe"
& $git add -A
& $git commit -m "เพิ่มผลงาน ระบบ XXX"
& $git push
```

(ถ้าอยากพิมพ์แค่ `git` ได้เลย: เพิ่ม `%LOCALAPPDATA%\Programs\Git\cmd` ใน Environment Variables > Path ของ User แล้วเปิด terminal ใหม่)

### วิธี C — ผ่านหน้าเว็บ GitHub (ไม่ต้องใช้คำสั่ง)

github.com/missyou321/portfolio → เข้าโฟลเดอร์ที่ต้องการ → **Add file → Upload files** → ลากไฟล์ใส่ → **Commit changes**
(เหมาะกับแก้ไฟล์ทีละไฟล์ เช่น `assets/js/data.js` หรือเพิ่มภาพใน `assets/screenshots/`)

### หลัง push

- รอ 1–2 นาที แล้วเปิด https://missyou321.github.io/portfolio/ (กด **Ctrl+F5** ถ้ายังเห็นของเก่า)
- ดูสถานะได้ที่แท็บ **Actions** ของ repo (งาน "pages build and deployment" ต้องเป็นสีเขียว)

### ปัญหาที่เจอบ่อย

| ข้อความ | แก้ |
|---|---|
| `rejected ... (fetch first)` | มีคนแก้บน GitHub ก่อน → `git pull --rebase` แล้ว `git push` ใหม่ |
| `Author identity unknown` | `git config user.name "Sutin Sukjaroen"` และ `git config user.email "missyou321@users.noreply.github.com"` |
| ถามรหัสผ่าน / เด้งหน้าล็อกอิน | ล็อกอิน GitHub ในหน้าต่างที่เด้งขึ้นมา (ครั้งแรกครั้งเดียว) |
| `nothing to commit` | ยังไม่มีไฟล์เปลี่ยน หรือแก้ไฟล์ผิดโฟลเดอร์ |

ใช้เครื่องอื่น: `git clone https://github.com/missyou321/portfolio.git` แล้วแก้ในโฟลเดอร์ที่ได้
(โฟลเดอร์ `private/` จะไม่มีมาด้วย ต้องคัดลอกไปเอง)

## 4. Export Resume เป็น PDF

1. เปิด `private/resume.html` ด้วย Chrome หรือ Edge
2. กด **Ctrl+P** → Destination: **Save as PDF**
3. More settings: Paper **A4**, Margins **None**, ติ๊ก **Background graphics**
4. Save — ต้องได้ 1 หน้าพอดี

## ⚠ ก่อน push ทุกครั้ง

- ไม่มีชื่อโรงพยาบาล/องค์กรจริง, IP ภายใน, รหัสผ่าน, connection string, API key
- ภาพหน้าจอไม่มีชื่อ/HN ผู้ป่วยหรือพนักงาน (ดู `assets/screenshots/README.md`)
- `git status` ต้องไม่มีไฟล์ใน `private/`
