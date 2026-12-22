# ภาพหน้าจอจริง

วางภาพหน้าจอของแต่ละโปรเจกต์ไว้ในโฟลเดอร์นี้ (แนะนำ `.png` / `.webp` อัตราส่วน 16:10 เช่น 1600×1000)
แล้วกรอก path ใน `assets/js/data.js` ของโปรเจกต์นั้น:

```js
image: 'assets/screenshots/e-supply.png',            // ภาพปกการ์ด + modal
screenshots: [
  { src: 'assets/screenshots/e-supply-approve.png', caption: 'หน้าอนุมัติคำขอเบิก' },
  { src: 'assets/screenshots/e-supply-stock.png',   caption: 'สต็อกหอผู้ป่วย' }
],
```

ถ้ายังไม่กรอก ระบบจะใช้ภาพ placeholder จาก `assets/placeholders/<id>.svg` ให้อัตโนมัติ

## ก่อนอัปโหลดภาพ ตรวจทุกครั้ง

- ไม่มีชื่อ-นามสกุล HN เลขบัตรประชาชน หรือข้อมูลผู้ป่วย/พนักงานจริง (ใช้ข้อมูลทดสอบ หรือเบลอ)
- ไม่มีชื่อ/โลโก้องค์กร URL หรือ IP ภายใน ในแถบที่อยู่และหัวโปรแกรม
- ไม่มี connection string หน้าตั้งค่า หรือ token ติดมาในภาพ
