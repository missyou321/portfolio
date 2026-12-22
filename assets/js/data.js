/*
 * ข้อมูลทั้งหมดของเว็บ Portfolio อยู่ในไฟล์นี้ไฟล์เดียว
 * แก้ไขข้อความ / เพิ่มลิงก์ / เพิ่มภาพหน้าจอได้ที่นี่ โดยไม่ต้องแตะ index.html
 *
 * ภาพหน้าจอ: วางไฟล์ไว้ที่ assets/screenshots/ แล้วกรอก
 *   image:       'assets/screenshots/e-supply.png'                  (ภาพปกการ์ด)
 *   screenshots: [{ src: 'assets/screenshots/e-supply-2.png', caption: 'หน้าอนุมัติ' }]
 * ลิงก์: links: { github: 'https://github.com/...', demo: 'https://...' }  (เว้นว่าง = แสดงเป็น Private)
 *
 * ข้อห้าม: อย่าใส่ชื่อองค์กร IP ภายใน รหัสผ่าน หรือข้อมูลผู้ป่วย/พนักงานลงในไฟล์นี้หรือในภาพหน้าจอ
 */
window.PORTFOLIO = {
  profile: {
    name: 'Sutin Sukjaroen',
    nameEn: 'Sutin Sukjaroen',
    initials: 'SS',
    role: 'Full-Stack Developer',
    roleDetail: 'Web Application · Windows Desktop · Hospital Information Systems',
    headline: ['ระบบงานจริง', 'ที่องค์กรใช้ทุกวัน'],
    summary:
      'พัฒนาระบบสารสนเทศให้องค์กรครบวงจร ตั้งแต่ Web Application ด้วย PHP และ Node.js ไปจนถึงโปรแกรม Windows ด้วย Delphi ' +
      'เชื่อมต่อระบบ HIS โรงพยาบาล งานการเงินและใบกำกับภาษี คลังเวชภัณฑ์ และ Dashboard สำหรับผู้บริหาร ' +
      'โดยเน้นระบบที่ผู้ใช้หน้างานใช้ได้จริงทุกวัน',
    location: 'Thailand',
    photo: 'assets/profile.jpg',
    email: 'golfsutin@gmail.com',
    github: 'https://github.com/missyou321',
    line: '',
    phone: '',
    contactNote:
      'ผลงานส่วนใหญ่เป็นระบบภายในองค์กร จึงไม่เปิด source code และ demo สู่สาธารณะ ชื่อองค์กรและข้อมูลภายในถูกปิดไว้ทั้งหมด ' +
      'หากต้องการดูการทำงานจริง ติดต่อเพื่อนัดสาธิตได้'
  },

  expertise: [
    {
      icon: 'heart',
      color: '#f472b6',
      title: 'Healthcare & HIS Integration',
      titleTh: 'ระบบโรงพยาบาลและการเชื่อม HIS',
      text: 'ดึงข้อมูลผู้ป่วย visit ผลแล็บ และยาจาก HIS มาต่อยอดเป็นระบบเฉพาะทาง เช่น คลังเวชภัณฑ์ ฉลากยา เวชระเบียนสแกน และ Ward Monitor',
      tags: ['HOSxP', 'MySQL', 'SQL Server']
    },
    {
      icon: 'receipt',
      color: '#fcd34d',
      title: 'Finance, Billing & Tax Invoice',
      titleTh: 'การเงิน แคชเชียร์ และใบกำกับภาษี',
      text: 'ระบบแคชเชียร์ มัดจำ ใบเสร็จ/ใบกำกับภาษี VAT ที่ออกเลขเอกสารไม่ซ้ำ บันทึกใน transaction เดียว และตรวจสอบย้อนหลังได้ทุกรายการ',
      tags: ['Transaction', 'Audit log', 'FastReport']
    },
    {
      icon: 'chart',
      color: '#7dd3fc',
      title: 'Dashboards & Reporting',
      titleTh: 'Dashboard และรายงาน',
      text: 'Dashboard ผู้บริหารแบบ realtime รายงานที่ส่งออก Excel/PDF ได้ และงานพิมพ์ฟอร์มจริง ตั้งแต่ใบ A4 สติกเกอร์ จนถึงบัตร Wi-Fi',
      tags: ['Highcharts', 'ApexCharts', 'Excel']
    },
    {
      icon: 'shield',
      color: '#34d399',
      title: 'Security & Reliability',
      titleTh: 'ความปลอดภัยและความเสถียร',
      text: 'RBAC, CSRF, rate limit, นโยบายรหัสผ่าน, audit log, parameterized SQL และตัวอัปเดตโปรแกรมที่ย้อนเวอร์ชันได้เมื่อเกิดปัญหา',
      tags: ['Helmet', 'JWT', 'RBAC']
    }
  ],

  // ชื่อเทคโนโลยีในแต่ละกลุ่มต้องสะกดตรงกับ stack ของโปรเจกต์ (ใช้นับจำนวนโปรเจกต์)
  stackGroups: [
    { title: 'Languages & Runtime', items: ['PHP', 'JavaScript', 'Node.js', 'Delphi'] },
    { title: 'Frameworks & UI', items: ['Express', 'Fastify', 'React', 'Vite', 'EJS', 'VCL', 'Tailwind CSS', 'Bootstrap'] },
    { title: 'Database & Integration', items: ['SQL Server', 'MySQL', 'HOSxP (HIS)', 'Socket.IO', 'REST API', 'RADIUS'] },
    { title: 'Desktop Components', items: ['UniDAC', 'FireDAC', 'ADO', 'ImageEn (TWAIN)', 'Multi-threading'] },
    { title: 'Reporting & Visualization', items: ['FastReport', 'Highcharts', 'ApexCharts', 'Chart.js', 'DataTables', 'Excel', 'PDF Generation'] },
    { title: 'Deploy & Security', items: ['IIS', 'iisnode', 'JWT', 'Helmet'] }
  ],

  /*
   * ผลงานเด่นที่แสดงในหัวข้อ "Selected Projects" ของ Resume (private/resume.html)
   * - id ต้องตรงกับ id ใน projects ด้านล่าง (ไอคอน Web/Desktop และป้าย Online ดึงจากโปรเจกต์นั้นอัตโนมัติ)
   * - name ใช้ชื่อสั้น ไม่เกิน ~1 บรรทัด, stack 3–4 รายการ
   * - ใส่ได้สูงสุด 6 รายการ เพื่อให้ Resume พอดี A4 หน้าเดียว (เกินจะตัดทิ้งและเตือนใน console)
   * - ตัวเลข "23 ระบบ" ใน Resume นับจากจำนวน projects อัตโนมัติ
   */
  resumeHighlights: [
    { id: 'e-supply', name: 'ระบบคลังพัสดุและเวชภัณฑ์', stack: ['PHP', 'SQL Server', 'HOSxP', 'Socket.IO'] },
    { id: 'cashier', name: 'ระบบการเงินและแคชเชียร์', stack: ['Delphi', 'UniDAC', 'FastReport', 'HOSxP'] },
    { id: 'mansion', name: 'ระบบบริหารห้องพัก', stack: ['Node.js', 'Express', 'SQL Server'] },
    { id: 'opd-card', name: 'e-OPD Card ประวัติผู้ป่วยนอก', stack: ['Node.js', 'Fastify', 'HOSxP', 'JWT'] },
    { id: 'hospital-web', name: 'เว็บไซต์โรงพยาบาล + CMS', stack: ['React', 'Vite', 'Express', 'JWT'] },
    { id: 'revenue-dashboard', name: 'Dashboard รายได้ผู้บริหาร', stack: ['PHP', 'Highcharts', 'SQL Server'], icon: 'fa-chart-line' }
  ],

  /*
   * category: 'web' | 'desktop'
   * status:   'online' (เปิดใช้งานผ่านอินเทอร์เน็ต) | 'internal' (ใช้งานภายในองค์กร)
   * mock:     รูปแบบภาพ placeholder (ไม่มีผลเมื่อใส่ image จริงแล้ว)
   */
  projects: [
    // ───────────────────────────── WEB APPLICATION ─────────────────────────────
    {
      id: 'e-supply',
      category: 'web',
      featured: true,
      status: 'internal',
      accent: '#38bdf8',
      mock: 'dashboard',
      org: 'Internal Hospital System',
      titleTh: 'ระบบเบิก-จ่ายเวชภัณฑ์และคลังพัสดุ',
      titleEn: 'E-Supply · Medical Supply & Inventory',
      tagline: 'เปลี่ยนใบเบิกกระดาษเป็นระบบออนไลน์ ตั้งแต่หน่วยงานกดเบิก คลังอนุมัติและจ่ายของ จนถึงส่งยอดให้การเงิน',
      problem:
        'การเบิกเวชภัณฑ์ด้วยใบเบิกกระดาษทำให้ติดตามสถานะยาก ยอดสต็อกของหอผู้ป่วยไม่ตรงกับของจริง และการจ่ายยาให้ผู้ป่วยต้องคีย์ข้อมูลซ้ำกับ HIS ' +
        'ระบบนี้รวมทุกขั้นตอนไว้ในที่เดียว และแจ้งเตือนผู้เกี่ยวข้องทันทีเมื่อมีคำขอใหม่',
      features: [
        'เบิกผ่านตะกร้า ชุดเบิกประจำ และรายการโปรด ลดการคีย์ซ้ำ',
        'Workflow อนุมัติ → จ่ายของ → ประวัติ อัปเดตสถานะทันทีผ่าน Socket.IO',
        'สต็อกหอผู้ป่วย: รับ-จ่าย โอนย้ายระหว่างหน่วยงาน ตรวจนับ และรายงานตัดจำหน่าย',
        'จ่ายยาให้ผู้ป่วยโดยดึงข้อมูลและประวัติแพ้ยาจาก HIS พิมพ์ใบจ่ายยา/ใบส่งการเงิน A4',
        'Flow คำขอของหน่วยไตเทียมพร้อมแจ้งเตือน, Dashboard สถิติ และ Export Excel ทุกรายงาน'
      ],
      architecture: [
        ['Client', 'PHP server-rendered + Tailwind CSS, Vanilla JS, Chart.js และเมนูล่างสำหรับมือถือ'],
        ['Application', 'PHP บน IIS แยกส่วน Ward / Admin / คลัง, CSRF token ทุกฟอร์ม, สิทธิ์ตามแผนก'],
        ['Realtime', 'Node.js + Socket.IO (iisnode) รับ trigger จาก PHP แล้วส่งต่อไปยังห้องของแต่ละหน่วยงาน'],
        ['Data', 'SQL Server สำหรับข้อมูลเบิก-จ่ายและสต็อก + อ่านข้อมูลผู้ป่วย/แพ้ยาจาก HIS (MySQL)']
      ],
      stack: ['PHP', 'JavaScript', 'Tailwind CSS', 'Chart.js', 'SQL Server', 'MySQL', 'HOSxP (HIS)', 'Node.js', 'Socket.IO', 'Excel', 'IIS', 'iisnode'],
      facts: ['แจ้งเตือนแบบ realtime', 'รองรับมือถือ', 'Export Excel ทุกรายงาน'],
      related: [],
      image: null,
      screenshots: [],
      links: { github: '', demo: '' }
    },
    {
      id: 'mansion',
      category: 'web',
      featured: true,
      status: 'online',
      accent: '#2dd4bf',
      mock: 'rack',
      org: 'Private Serviced Apartment',
      titleTh: 'ระบบบริหารห้องพักและออกใบกำกับภาษี',
      titleEn: 'Mansion Management & Tax Invoice',
      tagline: 'ระบบหน้าเคาน์เตอร์สำหรับที่พักรายวัน-รายเดือนที่เปิดใช้งานออนไลน์จริง ครอบคลุมผังห้อง ใบเสร็จ ใบกำกับภาษี และรายงานบัญชี',
      problem:
        'งานหน้าเคาน์เตอร์ที่ใช้สมุดและ Excel ทำให้เลขใบเสร็จซ้ำ ยอด VAT คำนวณผิด และการสรุปรายได้รายวันใช้เวลานาน ' +
        'ระบบนี้ให้การเช็กอิน การออกใบเสร็จ และการจองเลขเอกสารเกิดขึ้นพร้อมกันใน transaction เดียว พร้อมรายงานที่ฝ่ายบัญชีใช้ได้ทันที',
      features: [
        'ผังห้อง (Room Rack) อัปเดตสถานะพร้อมกันทุกเครื่องผ่าน Socket.IO',
        'จองห้อง เช็กอิน ย้ายห้อง สัญญารายเดือน มัดจำกุญแจ และคืนเงิน',
        'ใบเสร็จ/ใบกำกับภาษี VAT สร้างใน transaction เดียว เลขที่ไม่ซ้ำแม้กดพร้อมกันหลายเครื่อง',
        'รายงาน 13 แบบ เช่น อัตราเข้าพัก รายได้แยก VAT ค้างชำระ รับล่วงหน้า และปิดกะรายวัน (Export Excel)',
        'โมดูลแม่บ้าน: คิวทำความสะอาด แจ้งปัญหาห้อง และติดตามงานรายห้อง'
      ],
      architecture: [
        ['Client', 'EJS server-rendered + Bootstrap, Socket.IO client และหน้าพิมพ์เอกสาร A4/สลิป'],
        ['Application', 'Node.js 22 + Express 5 แยก routes / services / middleware โดย business rule มี unit test'],
        ['Security', 'Helmet + CSP, CSRF ทุกฟอร์ม, bcrypt + ล็อกบัญชี, rate limit, session เก็บใน SQL Server, RBAC Admin/Cashier'],
        ['Data', 'SQL Server: migration อัตโนมัติแบบเพิ่มอย่างเดียว, parameterized query และ audit log ทุกการแก้ไข'],
        ['Deploy', 'IIS + iisnode บน Windows Server พร้อม HTTPS / HSTS และรองรับ Cloudflare proxy']
      ],
      stack: ['Node.js', 'JavaScript', 'Express', 'EJS', 'Bootstrap', 'SQL Server', 'Socket.IO', 'Excel', 'Helmet', 'IIS', 'iisnode'],
      facts: ['เปิดใช้งานออนไลน์จริง', 'Unit test + E2E test', 'รายงาน 13 แบบ'],
      related: [],
      image: null,
      screenshots: [],
      links: { github: '', demo: '' }
    },
    {
      id: 'hospital-web',
      category: 'web',
      featured: true,
      status: 'internal',
      accent: '#818cf8',
      mock: 'website',
      org: 'Private Hospital',
      titleTh: 'เว็บไซต์โรงพยาบาลพร้อมระบบจัดการเนื้อหา',
      titleEn: 'Hospital Website & CMS',
      tagline: 'เว็บไซต์สองภาษาพร้อมหลังบ้าน ให้ทีมการตลาดแก้ไขเนื้อหา เมนู และหน้าเพจได้เองโดยไม่ต้องเขียนโค้ด',
      problem:
        'เว็บไซต์เดิมต้องพึ่งนักพัฒนาทุกครั้งที่แก้ไข ข่าวและแพ็กเกจจึงอัปเดตช้า ' +
        'ระบบใหม่แยก Frontend (React) ออกจาก API (Express) และมี CMS ให้เจ้าหน้าที่จัดการเนื้อหาได้เองทั้งหมด',
      features: [
        'หน้าเว็บ: แพทย์ ศูนย์การแพทย์ บริการ แพ็กเกจ ห้องพัก ข่าว/บทความ และฟอร์มนัดหมาย',
        'CMS: Page Builder, Menu Manager, Rich-text editor และตั้งค่าเว็บไซต์ (โลโก้ favicon tagline)',
        'รองรับ 2 ภาษา (ไทย/อังกฤษ) และแสดงผลดีทุกขนาดหน้าจอ',
        'จัดการคำขอนัดหมาย คำถามลูกค้า รีวิว FAQ และประกาศแบบ popup',
        'API ปลอดภัยด้วย JWT, Helmet, rate limit, express-validator และจำกัดชนิดไฟล์อัปโหลด'
      ],
      architecture: [
        ['Frontend', 'React + Vite, Tailwind CSS, คอมโพเนนต์ UI แบบ shadcn, lazy-loaded routes และ i18n'],
        ['API', 'Node.js + Express 5 REST API แยก route ตามโมดูล (news, doctors, packages, pages, menus …)'],
        ['Auth', 'JWT + bcrypt และ Protected routes สำหรับฝั่ง Admin'],
        ['Data', 'SQL Server, อัปโหลดไฟล์ผ่าน multer และ SQL migration scripts'],
        ['Deploy', 'IIS + iisnode พร้อม compression']
      ],
      stack: ['React', 'Vite', 'JavaScript', 'Tailwind CSS', 'Node.js', 'Express', 'SQL Server', 'JWT', 'Helmet', 'IIS', 'iisnode'],
      facts: ['แยก Frontend / API', '2 ภาษา', 'Page Builder'],
      related: [],
      image: null,
      screenshots: [],
      links: { github: '', demo: '' }
    },
    {
      id: 'opd-card',
      category: 'web',
      featured: true,
      status: 'internal',
      accent: '#22d3ee',
      mock: 'chart',
      org: 'Community Hospital',
      titleTh: 'สมุดประวัติผู้ป่วยนอกอิเล็กทรอนิกส์',
      titleEn: 'e-OPD Card · Patient Visit Viewer',
      tagline: 'ให้แพทย์และพยาบาลเปิดดูประวัติการรักษา ผลแล็บ และแนวโน้มสุขภาพของผู้ป่วยได้ในหน้าเดียว',
      problem:
        'การดูประวัติผู้ป่วยย้อนหลังใน HIS ต้องเปิดหลายหน้าจอ และมองไม่เห็นแนวโน้มของค่าแล็บ ' +
        'ระบบนี้ดึงข้อมูลจาก HIS มาแสดงเป็นไทม์ไลน์และกราฟ พร้อมส่งออกเป็น PDF',
      features: [
        'ค้นหาด้วย HN แล้วดูประวัติการมารับบริการทั้งหมดเป็นไทม์ไลน์',
        'ผลแล็บรายครั้ง/รายกลุ่ม และกราฟแนวโน้ม FBS, HbA1c, eGFR และความดันโลหิต',
        'แสดงประวัติแพ้ยาและการได้รับวัคซีน',
        'สร้างเอกสาร PDF ฝั่งเซิร์ฟเวอร์',
        'ระบบผู้ใช้ด้วย JWT, log การเข้าใช้งาน และแบบประเมินความพึงพอใจ'
      ],
      architecture: [
        ['Client', 'HTML/JS (AdminLTE + Bootstrap), Highcharts และ Tailwind CSS'],
        ['API', 'Node.js + Fastify (autoload routes), JWT, rate limit และ sanitize input'],
        ['Data', 'อ่านข้อมูลผู้ป่วยจาก HIS (MySQL) + SQL Server สำหรับผู้ใช้ log และคะแนนประเมิน'],
        ['Output', 'PDFKit สร้างเอกสาร PDF ฝั่งเซิร์ฟเวอร์']
      ],
      stack: ['Node.js', 'JavaScript', 'Fastify', 'Bootstrap', 'Tailwind CSS', 'Highcharts', 'MySQL', 'HOSxP (HIS)', 'SQL Server', 'JWT', 'PDF Generation'],
      facts: ['กราฟแนวโน้มค่าแล็บ', 'Export PDF', 'JWT auth'],
      related: [],
      image: null,
      screenshots: [],
      links: { github: '', demo: '' }
    },
    {
      id: 'intranet',
      category: 'web',
      featured: false,
      status: 'internal',
      accent: '#a78bfa',
      mock: 'portal',
      org: 'Internal Hospital System',
      titleTh: 'พอร์ทัลอินทราเน็ตองค์กร',
      titleEn: 'Intranet Portal & Intelligence Dashboard',
      tagline: 'ศูนย์รวมเอกสาร ข้อมูลแพทย์ สื่อการเรียนรู้ และทางลัดไปทุกระบบภายใน พร้อม Dashboard ข้อมูลบริการ',
      problem:
        'ข้อมูลภายในกระจายอยู่หลายที่ เจ้าหน้าที่หาเอกสาร เบอร์ภายใน หรือลิงก์เข้าระบบไม่เจอ ' +
        'พอร์ทัลนี้รวมทุกอย่างไว้ที่เดียว และให้แต่ละหน่วยงานดูแลเนื้อหาของตัวเองผ่านหลังบ้าน',
      features: [
        'คลังเอกสาร (อัปโหลด/ดาวน์โหลด) ทำเนียบแพทย์ สื่อการเรียนรู้ และสมุดเบอร์โทรภายใน',
        'เมนูรวมระบบ: ทางลัดไปยังทุก Web App ภายในองค์กร',
        'หลังบ้านแยกโมดูล: เอกสาร แพทย์ แพ็กเกจ/โปรโมชั่น ผู้ใช้ และสถิติการเข้าชมสื่อ',
        'Intelligence Dashboard: ผู้รับบริการ ER แยกระดับ Triage และติดตามการฉีดวัคซีนกลุ่มเสี่ยง'
      ],
      architecture: [
        ['Client', 'PHP + Tailwind CSS, ApexCharts และ Phosphor Icons'],
        ['Application', 'PHP แบบ modular admin (modules/* : index / form / save)'],
        ['Data', 'SQL Server สำหรับเนื้อหาพอร์ทัล + MySQL สำหรับข้อมูลบริการ']
      ],
      stack: ['PHP', 'Tailwind CSS', 'ApexCharts', 'SQL Server', 'MySQL', 'IIS'],
      facts: ['ศูนย์รวมทุกระบบ', 'หลังบ้านแยกโมดูล'],
      related: [],
      image: null,
      screenshots: [],
      links: { github: '', demo: '' }
    },
    {
      id: 'd-lab',
      category: 'web',
      featured: false,
      status: 'internal',
      accent: '#34d399',
      mock: 'dashboard',
      org: 'Internal Hospital System',
      titleTh: 'ระบบรายงานผลแล็บและวิเคราะห์ข้อมูลห้องปฏิบัติการ',
      titleEn: 'D-LAB · Laboratory Report & Analytics',
      tagline: 'ค้นหาและพิมพ์ผลแล็บย้อนหลัง พร้อม Dashboard ประสิทธิภาพห้องแล็บสำหรับผู้บริหาร',
      problem:
        'การค้นหาและพิมพ์ผลแล็บย้อนหลังใน HIS ใช้หลายขั้นตอน และผู้บริหารไม่มีตัวเลขเวลารอผล ' +
        'ระบบนี้รวมการค้นหา การพิมพ์ฟอร์มมาตรฐาน และสถิติไว้ด้วยกัน',
      features: [
        'ประวัติผลแล็บรายผู้ป่วย และพิมพ์ใบรายงานผลขนาด A4',
        'Dashboard ผู้บริหาร: จำนวนงาน สัดส่วนที่รายงานผลแล้ว และเวลาเฉลี่ยต่อเคส',
        'รายงานผลแล็บส่งต่อภายนอก (PDF) และรายงานสำหรับระบบ LIS',
        'ตั้งค่ารายการแล็บ/รูปแบบการแสดงผล และบันทึกประวัติการใช้งาน (Activity Log)'
      ],
      architecture: [
        ['Client', 'PHP + Tailwind CSS, Highcharts / ApexCharts, jQuery และ SweetAlert2'],
        ['Application', 'PHP บน IIS, session auth + security helper และหน้าพิมพ์ A4'],
        ['Data', 'ผลแล็บจาก HIS (MySQL) + SQL Server สำหรับการตั้งค่าและ log']
      ],
      stack: ['PHP', 'Tailwind CSS', 'Highcharts', 'ApexCharts', 'MySQL', 'HOSxP (HIS)', 'SQL Server', 'PDF Generation', 'IIS'],
      facts: ['Dashboard ผู้บริหาร', 'Activity log'],
      related: [],
      image: null,
      screenshots: [],
      links: { github: '', demo: '' }
    },
    {
      id: 'd-reg',
      category: 'web',
      featured: false,
      status: 'internal',
      accent: '#60a5fa',
      mock: 'monitor',
      org: 'Internal Hospital System',
      titleTh: 'Dashboard งานทะเบียนและติดตามหอผู้ป่วย',
      titleEn: 'D-REG · Ward Monitor & Patient Analytics',
      tagline: 'จอ Ward Monitor แสดงสถานะผู้ป่วยในแบบ realtime พร้อมรายงานวิเคราะห์ผู้ป่วยนอกและผู้ป่วยใน',
      problem:
        'ข้อมูลการครองเตียงและผู้ป่วยรับใหม่/จำหน่ายต้องโทรถามทีละหอ ' +
        'ระบบนี้แสดงภาพรวมทั้งโรงพยาบาลบนจอเดียว รีเฟรชอัตโนมัติ และส่งออกรายงานได้ทันที',
      features: [
        'Ward Monitor: ผู้ป่วยในขณะนี้ รับใหม่/จำหน่ายวันนี้ ห้อง/เตียง และอัตราครองเตียง',
        'รีเฟรชอัตโนมัติ โหมดเต็มจอ และโหมดซ่อนชื่อผู้ป่วยเพื่อความเป็นส่วนตัว',
        'วิเคราะห์ผู้ป่วยนอก/ผู้ป่วยใน แยกตามช่วงเวลา แผนก และการวินิจฉัย',
        'Export Excel ทุกรายงาน'
      ],
      architecture: [
        ['Client', 'PHP + Tailwind CSS, ApexCharts, DataTables และ report-kit.js (AJAX)'],
        ['Application', 'PHP + AJAX endpoints แยกชุดข้อมูล OPD / IPD และ XLSX writer'],
        ['Data', 'HIS (MySQL) + SQL Server']
      ],
      stack: ['PHP', 'Tailwind CSS', 'ApexCharts', 'DataTables', 'MySQL', 'HOSxP (HIS)', 'SQL Server', 'Excel', 'IIS'],
      facts: ['โหมดซ่อนชื่อผู้ป่วย', 'รีเฟรชอัตโนมัติ'],
      related: [],
      image: null,
      screenshots: [],
      links: { github: '', demo: '' }
    },
    {
      id: 'win-emp',
      category: 'web',
      featured: false,
      status: 'internal',
      accent: '#c084fc',
      mock: 'table',
      org: 'Internal Hospital System',
      titleTh: 'ระบบบริหารงานบุคคล',
      titleEn: 'Win-EMP · Personnel & Leave Management',
      tagline: 'ทะเบียนบุคลากร ระบบลาพร้อมโควตา และเอกสารสัญญาจ้างในที่เดียว',
      problem:
        'ข้อมูลบุคลากรและวันลาเก็บใน Excel หลายไฟล์ ทำให้ตรวจวันลาคงเหลือและออกเอกสารได้ช้า ' +
        'ระบบนี้คำนวณโควตาให้อัตโนมัติ และพิมพ์เอกสารจากข้อมูลชุดเดียวกัน',
      features: [
        'ทะเบียนบุคลากร ค้นหา/แก้ไข และสร้างรหัสพนักงานอัตโนมัติ',
        'บันทึกการลา และตั้งโควตาวันลารายคนหรือทั้งองค์กร',
        'รายงานการลา และพิมพ์เอกสารสัญญาจ้าง/รายชื่อการจ้างงาน',
        'จัดการข้อมูลหลัก (แผนก ตำแหน่ง) ผ่าน JSON API'
      ],
      architecture: [
        ['Client', 'PHP + Tailwind CSS, SweetAlert2 และ Fetch API'],
        ['Application', 'PHP admin pages + JSON API endpoints (save / get / delete)'],
        ['Data', 'SQL Server']
      ],
      stack: ['PHP', 'JavaScript', 'Tailwind CSS', 'SQL Server', 'IIS'],
      facts: ['คำนวณโควตาวันลา', 'พิมพ์สัญญาจ้าง'],
      related: [],
      image: null,
      screenshots: [],
      links: { github: '', demo: '' }
    },
    {
      id: 'e-time',
      category: 'web',
      featured: false,
      status: 'internal',
      accent: '#93c5fd',
      mock: 'calendar',
      org: 'Internal Hospital System',
      titleTh: 'ระบบจัดตารางเวรปฏิบัติงาน',
      titleEn: 'E-TIME · Duty Roster',
      tagline: 'จัดตารางเวรรายเดือนของหน่วยงาน และลงเวรเป็นกลุ่มได้ในขั้นตอนเดียว',
      problem:
        'การทำตารางเวรด้วยกระดาษหรือ Excel แก้ไขยากและเกิดเวรชนกัน ' +
        'ระบบนี้ให้หัวหน้าหน่วยงานลงเวร กำหนดกะและวันหยุด แล้วพิมพ์ตารางได้ทันที',
      features: [
        'ลงเวรรายบุคคลและแบบกลุ่ม (Batch Assignment) เช่น กลุ่มพยาบาล',
        'กำหนดกะงาน วันหยุด และ OFF',
        'ภาพรวมตารางเวรรายเดือน (Dashboard)',
        'พิมพ์รายงานตารางเวร'
      ],
      architecture: [
        ['Client', 'PHP + Tailwind CSS และ SweetAlert2'],
        ['Application', 'PHP + roster API (AJAX)'],
        ['Data', 'SQL Server']
      ],
      stack: ['PHP', 'Tailwind CSS', 'SQL Server', 'IIS'],
      facts: ['ลงเวรแบบกลุ่ม'],
      related: [],
      image: null,
      screenshots: [],
      links: { github: '', demo: '' }
    },
    {
      id: 'e-ir',
      category: 'web',
      featured: false,
      status: 'internal',
      accent: '#f472b6',
      mock: 'dashboard',
      org: 'Internal Hospital System',
      titleTh: 'ระบบรายงานอุบัติการณ์และบริหารความเสี่ยง',
      titleEn: 'E-IR · Incident Reporting & Risk Analytics',
      tagline: 'รายงานอุบัติการณ์ออนไลน์ ส่งต่อหน่วยงานที่รับผิดชอบ ติดตามจนปิดเรื่อง พร้อม Dashboard ความเสี่ยง',
      problem:
        'รายงานอุบัติการณ์แบบกระดาษส่งถึงผู้รับผิดชอบช้าและวิเคราะห์ภาพรวมไม่ได้ ' +
        'ระบบนี้กำหนด workflow รายงาน → ทบทวน → อนุมัติ และสรุปสถิติให้ทีมบริหารความเสี่ยงทันที',
      features: [
        'แบบฟอร์มรายงาน: ช่วงเวร ประเภทผู้ได้รับผลกระทบ หน่วยงานรับผิดชอบ และการแจ้งแพทย์/หัวหน้า/ญาติ',
        'Workflow ทบทวนและอนุมัติ พร้อมประวัติการดำเนินการ',
        'Dashboard: ระดับความรุนแรง (A–I) แนวโน้ม 6 เดือน แยกตามแผนก และช่วงเวลาที่เกิดเหตุบ่อย',
        'ผู้ดูแลจัดการข้อมูลหลักได้เอง (ประเภทความเสี่ยง หน่วยงาน)'
      ],
      architecture: [
        ['Client', 'PHP + Tailwind CSS, ApexCharts, jQuery และ SweetAlert2'],
        ['Application', 'PHP + Security class (CSRF/XSS helpers) และหน้าตามบทบาทผู้ใช้'],
        ['Data', 'SQL Server']
      ],
      stack: ['PHP', 'Tailwind CSS', 'ApexCharts', 'SQL Server', 'IIS'],
      facts: ['Workflow อนุมัติ', 'Risk dashboard'],
      related: [],
      image: null,
      screenshots: [],
      links: { github: '', demo: '' }
    },
    {
      id: 'e-hcb',
      category: 'web',
      featured: false,
      status: 'internal',
      accent: '#4ade80',
      mock: 'form',
      org: 'Internal Hospital System',
      titleTh: 'ระบบบันทึกผลตรวจสุขภาพหมู่',
      titleEn: 'E-HCB · Health Check-up Book',
      tagline: 'จัดการโครงการตรวจสุขภาพประจำปีของบริษัทคู่สัญญา บันทึกผล และพิมพ์ผลรายบุคคล',
      problem:
        'การตรวจสุขภาพหมู่ครั้งละหลายร้อยคนที่บันทึกผลด้วยมือทำให้ผิดพลาดและออกผลช้า ' +
        'ระบบนี้แยกข้อมูลตามโครงการ ดึงข้อมูลผู้ป่วยจาก HIS และพิมพ์ผลได้ทันที',
      features: [
        'สร้างโครงการตรวจสุขภาพ และกำหนดโครงการที่ใช้งานอยู่',
        'บันทึกผลตรวจ (สายตา ยา วัคซีน ไทรอยด์ ความเห็นแพทย์) โดยดึงข้อมูลผู้ป่วยจาก HIS',
        'ฟอร์มสำหรับพนักงานองค์กรแยกจากฟอร์มปกติ',
        'ค้นหาด่วนด้วยชื่อหรือ HN และพิมพ์ผลรายบุคคล'
      ],
      architecture: [
        ['Client', 'PHP + Tailwind CSS, jQuery และ SweetAlert2'],
        ['Application', 'PHP + AJAX'],
        ['Data', 'SQL Server + HIS (MySQL)']
      ],
      stack: ['PHP', 'Tailwind CSS', 'SQL Server', 'MySQL', 'HOSxP (HIS)', 'IIS'],
      facts: ['แยกตามโครงการ', 'ดึงข้อมูลจาก HIS'],
      related: [],
      image: null,
      screenshots: [],
      links: { github: '', demo: '' }
    },
    {
      id: 'revenue-dashboard',
      category: 'web',
      featured: false,
      status: 'internal',
      accent: '#a3e635',
      mock: 'chart',
      org: 'Internal Hospital System',
      titleTh: 'Dashboard วิเคราะห์รายได้สำหรับผู้บริหาร',
      titleEn: 'Revenue Intelligence Dashboard',
      tagline: 'เทียบยอดเรียกเก็บกับรายรับจริง วัดประสิทธิภาพการจัดเก็บ และคาดการณ์รายได้สิ้นปีงบประมาณ',
      problem:
        'ผู้บริหารต้องรอรายงานรายได้สิ้นเดือนที่รวมจาก Excel หลายไฟล์ ' +
        'Dashboard นี้รวมข้อมูลจากระบบหลักและแสดงตัวชี้วัดสำคัญพร้อมกราฟให้ดูได้ทุกเวลา',
      features: [
        'ยอดเรียกเก็บเทียบรับจริง และประสิทธิภาพการจัดเก็บรายแผนก',
        'คาดการณ์รายได้สิ้นปีงบประมาณจากข้อมูลจริงสะสม',
        'สัดส่วนรายได้ตามแผนก และตารางสรุปรายเดือน',
        'จัดการ/นำเข้าข้อมูล และ Export Excel ตามสิทธิ์ผู้ใช้'
      ],
      architecture: [
        ['Client', 'PHP + Tailwind CSS, Highcharts, Chart.js และ DataTables'],
        ['Application', 'PHP + JSON data endpoint และการเข้าถึงตามสิทธิ์'],
        ['Data', 'SQL Server']
      ],
      stack: ['PHP', 'Tailwind CSS', 'Highcharts', 'Chart.js', 'DataTables', 'SQL Server', 'Excel', 'IIS'],
      facts: ['คาดการณ์รายได้', 'Export Excel'],
      related: [],
      image: null,
      screenshots: [],
      links: { github: '', demo: '' }
    },
    {
      id: 'e-price',
      category: 'web',
      featured: false,
      status: 'internal',
      accent: '#5eead4',
      mock: 'table',
      org: 'Internal Hospital System',
      titleTh: 'ระบบราคาแล็บ แพ็กเกจ และวงเงินประกัน/พ.ร.บ.',
      titleEn: 'E-Price Suite · Lab Pricing & Insurance Limits',
      tagline: 'เครื่องมือสองตัวสำหรับหน้าเคาน์เตอร์ ค้นหาราคาแล็บ/แพ็กเกจ และตรวจวงเงินประกัน/พ.ร.บ. คงเหลือของผู้ป่วย',
      problem:
        'เจ้าหน้าที่ต้องสอบถามราคาแล็บและวงเงิน พ.ร.บ. คงเหลือจากหลายแหล่ง จึงแจ้งค่าใช้จ่ายผู้ป่วยได้ช้า ' +
        'ระบบนี้รวมราคาปัจจุบันและประวัติการใช้วงเงินไว้ในหน้าเดียว',
      features: [
        'ค้นหาราคาแล็บ และตั้งค่าราคาโดยดึงรายการจาก HIS',
        'จัดชุดแพ็กเกจตรวจ พร้อมคำนวณราคารวม',
        'ตรวจวงเงินประกัน/พ.ร.บ.: วงเงิน ยอดที่ใช้ คงเหลือ และประวัติการใช้สิทธิ',
        'บันทึกการเบิกจ่าย อัปเดตยอด และเริ่มรอบวงเงินใหม่'
      ],
      architecture: [
        ['Client', 'PHP + Tailwind CSS, jQuery และ SweetAlert2'],
        ['Application', 'PHP + JSON API (packages, prices, insurances)'],
        ['Data', 'SQL Server + HIS (MySQL)']
      ],
      stack: ['PHP', 'JavaScript', 'Tailwind CSS', 'SQL Server', 'MySQL', 'HOSxP (HIS)', 'IIS'],
      facts: ['2 เครื่องมือในชุดเดียว'],
      related: [],
      image: null,
      screenshots: [],
      links: { github: '', demo: '' }
    },
    {
      id: 'e-stk-phar',
      category: 'web',
      featured: false,
      status: 'internal',
      accent: '#67e8f9',
      mock: 'label',
      org: 'Internal Hospital System',
      titleTh: 'ระบบพิมพ์สติกเกอร์ฉลากยา 2 ภาษา',
      titleEn: 'E-STK-PHAR · Bilingual Drug Label Printing',
      tagline: 'พิมพ์ฉลากยาภาษาไทย/อังกฤษสำหรับผู้ป่วยต่างชาติ โดยดึงข้อมูลผู้ป่วยและรายการยาจาก HIS',
      problem:
        'ผู้ป่วยต่างชาติอ่านฉลากยาภาษาไทยไม่ได้ และการเขียนฉลากด้วยมือเสี่ยงต่อความผิดพลาด ' +
        'ระบบนี้มีคลังวิธีใช้ คำแนะนำ และข้อบ่งใช้ทั้งสองภาษาให้เลือก แล้วพิมพ์ได้ทันที',
      features: [
        'ค้นหาผู้ป่วยจาก HIS (ชื่อ อายุ สิทธิ) และดูประวัติการรับยาเดิม',
        'เลือกยา จำนวน หน่วย ช่วงเวลา คำแนะนำ และข้อบ่งใช้ เป็นภาษาไทยและอังกฤษ',
        'พิมพ์สติกเกอร์ภาษาไทยหรืออังกฤษได้ครั้งละหลายรายการ',
        'จัดการข้อมูลหลัก (ช่วงเวลา คำแนะนำ หน่วยยา) และบันทึกประวัติการพิมพ์'
      ],
      architecture: [
        ['Client', 'PHP + Tailwind CSS, jQuery, SweetAlert2 และ CSS สำหรับพิมพ์สติกเกอร์'],
        ['Application', 'PHP + JSON API (drugs, timings, advices, patient)'],
        ['Data', 'SQL Server + HIS (MySQL)']
      ],
      stack: ['PHP', 'JavaScript', 'Tailwind CSS', 'SQL Server', 'MySQL', 'HOSxP (HIS)', 'IIS'],
      facts: ['ไทย / English', 'ดึงข้อมูลจาก HIS'],
      related: [],
      image: null,
      screenshots: [],
      links: { github: '', demo: '' }
    },
    {
      id: 'e-regscan',
      category: 'web',
      featured: false,
      status: 'internal',
      accent: '#7dd3fc',
      mock: 'viewer',
      org: 'Internal Hospital System',
      titleTh: 'ระบบเรียกดูเวชระเบียนสแกน',
      titleEn: 'E-RegScan · Scanned Medical Records Viewer',
      tagline: 'เปิดดูเอกสารเวชระเบียนที่สแกนไว้ผ่านเว็บเบราว์เซอร์ ค้นตามผู้ป่วยและวันที่รับบริการ',
      problem:
        'เอกสารที่สแกนเก็บอยู่ที่เครื่องจุดสแกน หน่วยงานอื่นจึงเปิดดูไม่ได้ ' +
        'ระบบนี้ให้ทุกจุดบริการเรียกดูเอกสารผ่านเว็บ โดยตรวจสิทธิ์ผู้ใช้ก่อนทุกครั้ง',
      features: [
        'ค้นหาผู้ป่วย และเลือกเอกสารตามวันที่รับบริการ',
        'Image/PDF Viewer ในหน้าเดียว และเปิดเต็มจอได้',
        'ต้องเข้าสู่ระบบก่อนเปิดไฟล์ทุกครั้ง',
        'ทำงานคู่กับโปรแกรม REG-SCAN บน Windows'
      ],
      architecture: [
        ['Client', 'PHP + Tailwind CSS และ SweetAlert2'],
        ['Application', 'PHP ส่งไฟล์ผ่าน view_file / image_viewer หลังตรวจ session'],
        ['Data', 'SQL Server + HIS (MySQL) + พื้นที่จัดเก็บไฟล์สแกน']
      ],
      stack: ['PHP', 'Tailwind CSS', 'SQL Server', 'MySQL', 'HOSxP (HIS)', 'IIS'],
      facts: ['ทำงานคู่กับ REG-SCAN'],
      related: ['reg-scan'],
      image: null,
      screenshots: [],
      links: { github: '', demo: '' }
    },
    {
      id: 'e-certificate',
      category: 'web',
      featured: false,
      status: 'internal',
      accent: '#c4b5fd',
      mock: 'certificate',
      org: 'Internal Hospital System',
      titleTh: 'ระบบออกเกียรติบัตรอัตโนมัติ',
      titleEn: 'E-Certificate · Batch PDF Certificate Generator',
      tagline: 'สร้างเกียรติบัตร PDF จากแม่แบบ ทีละคนหรือหลายร้อยคนในครั้งเดียวจากไฟล์ Excel',
      problem:
        'การทำเกียรติบัตรทีละใบด้วยโปรแกรมกราฟิกใช้เวลามาก และชื่อภาษาไทยมักจัดกึ่งกลางไม่ตรง ' +
        'ระบบนี้สร้าง PDF จากแม่แบบอัตโนมัติ และให้ผู้ดูแลเพิ่มหลักสูตรใหม่ได้เอง',
      features: [
        'เลือกหลักสูตรจากภาพตัวอย่าง แล้วระบบสลับแม่แบบ วันที่ โลโก้ และลายเซ็นให้อัตโนมัติ',
        'สร้างทีละชื่อ หรือลากไฟล์ Excel/CSV มาสร้างเป็นชุด',
        'หน้าแอดมินจัดตำแหน่งข้อความ รูป และเส้นบนตาราง mm พร้อมพรีวิวทันที',
        'แก้บั๊กการวัดความกว้างสระ/วรรณยุกต์ไทยในไลบรารี tFPDF ให้ชื่อไทยอยู่กึ่งกลางพอดี'
      ],
      architecture: [
        ['Client', 'PHP + Tailwind CSS, Drag & Drop upload และ Live preview'],
        ['Application', 'PHP + tFPDF / FPDI (ใช้ PDF เป็นแม่แบบ) และ SimpleXLSX อ่าน Excel'],
        ['Data', 'JSON สำหรับตั้งค่าหลักสูตร + PDF templates โดยไม่ต้องใช้ฐานข้อมูล']
      ],
      stack: ['PHP', 'JavaScript', 'Tailwind CSS', 'PDF Generation', 'Excel', 'IIS'],
      facts: ['แก้ปัญหาฟอนต์ไทยใน PDF', 'สร้างเป็นชุดจาก Excel'],
      related: [],
      image: null,
      screenshots: [],
      links: { github: '', demo: '' }
    },
    {
      id: 'network-monitor',
      category: 'web',
      featured: false,
      status: 'internal',
      accent: '#4ade80',
      mock: 'monitor',
      org: 'Internal IT Tool',
      titleTh: 'ระบบติดตามสถานะอุปกรณ์เครือข่าย',
      titleEn: 'Network Monitor · Realtime Device Health',
      tagline: 'ping อุปกรณ์เครือข่ายทุก 5 วินาที แสดงสถานะออนไลน์/ขัดข้อง และประวัติ latency แบบ realtime',
      problem:
        'ทีม IT มักรู้ว่าอุปกรณ์เครือข่ายล่มจากการแจ้งของผู้ใช้ ' +
        'ระบบนี้ตรวจสอบอุปกรณ์อัตโนมัติ และแสดงผลบน Dashboard ทันทีที่สถานะเปลี่ยน',
      features: [
        'ตรวจสอบอุปกรณ์ทุก 5 วินาที และส่งสถานะไปยัง Dashboard ทันทีผ่าน Socket.IO',
        'สรุปจำนวนอุปกรณ์ปกติ/ขัดข้อง และ latency เฉลี่ย',
        'กราฟประวัติ latency และไทม์ไลน์เหตุการณ์ขัดข้องรายอุปกรณ์',
        'สแกนหาอุปกรณ์ใหม่ในเครือข่าย และเพิ่ม/แก้ไขรายการอุปกรณ์'
      ],
      architecture: [
        ['Client', 'HTML + Tailwind CSS, Chart.js และ Socket.IO client'],
        ['Server', 'Node.js + Express REST API และ background monitor loop (ping)'],
        ['Realtime', 'Socket.IO broadcast เหตุการณ์ statusUpdate / statusChange'],
        ['Data', 'SQL Server เก็บรายการอุปกรณ์ ประวัติ และ log']
      ],
      stack: ['Node.js', 'JavaScript', 'Express', 'Socket.IO', 'Tailwind CSS', 'Chart.js', 'SQL Server', 'IIS', 'iisnode'],
      facts: ['ตรวจทุก 5 วินาที', 'Realtime dashboard'],
      related: [],
      image: null,
      screenshots: [],
      links: { github: '', demo: '' }
    },

    // ─────────────────────────── WINDOWS DESKTOP (.exe) ───────────────────────────
    {
      id: 'cashier',
      category: 'desktop',
      featured: true,
      status: 'internal',
      accent: '#fbbf24',
      mock: 'desktop-pos',
      org: 'Internal Hospital System',
      titleTh: 'ระบบการเงินและแคชเชียร์ผู้ป่วย',
      titleEn: 'Cashier & Billing System',
      tagline: 'โปรแกรม Windows สำหรับจุดชำระเงิน ออกใบแจ้งหนี้ ใบเสร็จ มัดจำ ราคาตามสิทธิ์ และปิดกะ พร้อมเว็บสำหรับตรวจเอกสาร',
      problem:
        'งานการเงินผู้ป่วยต้องจัดการทั้งราคาตามสิทธิ์ เงินมัดจำ การยกเลิกใบเสร็จ และยอดปิดกะ ซึ่งถ้าผิดจะกระทบบัญชีทันที ' +
        'ระบบนี้แยก logic การเงินไว้ใน ledger layer ที่ล็อกการเขียนและออกเลขเอกสารต่อเนื่อง และมีตัวอัปเดตโปรแกรมที่ย้อนเวอร์ชันได้',
      features: [
        'ออกใบแจ้งหนี้/ใบเสร็จ ใส่ส่วนลด และพิมพ์ใบแจ้งค่าใช้จ่ายแยกรายการ (FastReport)',
        'รับและตัดเงินมัดจำ ยกเลิก/กลับรายการใบเสร็จ พร้อมประวัติเอกสาร',
        'ตารางราคาตามสิทธิ์/บริษัทประกัน และจัดการข้อมูลผู้ชำระเงิน',
        'เปิด-ปิดกะ สรุปยอดรายกะ รายงานลูกหนี้ (AR) และ Dashboard รายได้พร้อมกราฟ',
        'CashierLauncher อัปเดตอัตโนมัติแบบสลับ slot ยืนยันเวอร์ชัน และย้อนกลับได้เมื่อมีปัญหา'
      ],
      architecture: [
        ['Desktop UI', 'Delphi VCL (Win32) จัด layout ด้วยโค้ด, DBGrid/StringGrid และ TeeChart'],
        ['Domain', 'แยก unit: Finance Ledger (ล็อกการเขียน ออกเลขเอกสาร ตัดมัดจำ กลับรายการ), Service Catalog และ Cashier Review'],
        ['Data', 'UniDAC → SQL Server (ข้อมูลการเงิน) + ข้อมูลผู้ป่วย/visit จาก HIS (MySQL)'],
        ['Output', 'FastReport (ใบเสร็จ ใบแจ้งหนี้ สรุปกะ) และ QR Code (ZXing)'],
        ['Companion', 'FIN Web (PHP) ให้ฝ่ายบัญชีตรวจใบแจ้งหนี้ ใบเสร็จ มัดจำ และ Statement ผ่านเบราว์เซอร์']
      ],
      stack: ['Delphi', 'VCL', 'UniDAC', 'SQL Server', 'MySQL', 'HOSxP (HIS)', 'FastReport', 'PHP'],
      facts: ['Auto-update + rollback', 'Ledger layer แยกชัด', 'มีเว็บตรวจเอกสารคู่กัน'],
      related: ['excel-import'],
      image: null,
      screenshots: [],
      links: { github: '', demo: '' }
    },
    {
      id: 'excel-import',
      category: 'desktop',
      featured: false,
      status: 'internal',
      accent: '#fb923c',
      mock: 'desktop-grid',
      org: 'Internal Hospital System',
      titleTh: 'ชุดโปรแกรมย้ายข้อมูลการเงินจาก Excel',
      titleEn: 'Excel Data Migration Suite (4 tools)',
      tagline: 'นำเข้าใบแจ้งหนี้ ใบเสร็จ เงินมัดจำ และรายละเอียดบริการ จากรายงาน Excel ของระบบเดิมเข้าฐานข้อมูลใหม่',
      problem:
        'ข้อมูลการเงินย้อนหลังของระบบเดิมมีแต่รายงาน Excel ที่มีหัวตาราง ยอดรวม และบรรทัดขยะปะปน จนคีย์ใหม่ไม่ไหว ' +
        'ชุดโปรแกรมนี้อ่านโครงสร้างรายงาน ทำความสะอาดข้อมูล แล้วบันทึกลงตารางใหม่ให้อัตโนมัติ',
      features: [
        '4 โปรแกรมเฉพาะทาง: Invoice, Receipt, Deposit และ Invoice Detail (3 ระดับ)',
        'แยกหัวเอกสาร รายการ และรายการย่อยออกจากรายงาน พร้อมตัดบรรทัดขยะอัตโนมัติ',
        'ทำความสะอาดวันที่ (พ.ศ./ค.ศ.) เวลา และจำนวนเงิน',
        'จับคู่ผู้ชำระเงินและรายการบริการกับข้อมูลหลัก และเพิ่มรายการใหม่เมื่อไม่พบ',
        'ดูตัวอย่างใน Grid ก่อนนำเข้า พร้อมสถานะและปุ่มหยุดกลางคัน'
      ],
      architecture: [
        ['Desktop UI', 'Delphi VCL, StringGrid preview + custom cell rendering'],
        ['ETL', 'Load sheet → classify rows → clean → map master data → insert header/detail'],
        ['Data', 'ADO / UniDAC → SQL Server']
      ],
      stack: ['Delphi', 'VCL', 'ADO', 'UniDAC', 'SQL Server', 'Excel'],
      facts: ['ETL จากรายงานจริง', '4 โปรแกรม'],
      related: ['cashier'],
      image: null,
      screenshots: [],
      links: { github: '', demo: '' }
    },
    {
      id: 'reg-scan',
      category: 'desktop',
      featured: false,
      status: 'internal',
      accent: '#f59e0b',
      mock: 'desktop-scan',
      org: 'Internal Hospital System',
      titleTh: 'โปรแกรมสแกนเวชระเบียนตาม HN',
      titleEn: 'REG-SCAN · Medical Record Scanner',
      tagline: 'สแกนเอกสารผู้ป่วยจากเครื่องสแกนโดยตรง ผูกกับ HN และวันที่รับบริการ แล้วเรียกดูผ่านเว็บได้ทุกจุด',
      problem:
        'การสแกนเอกสารแล้วตั้งชื่อไฟล์เองทำให้ไฟล์หายและค้นหายาก ' +
        'โปรแกรมนี้ผูกไฟล์กับผู้ป่วยและ visit ให้อัตโนมัติตั้งแต่ขั้นตอนสแกน',
      features: [
        'เลือกเครื่องสแกน (TWAIN) และจำค่าการสแกนแยกตามเครื่อง',
        'ค้นหา HN แล้วเลือกวันที่รับบริการจาก HIS ก่อนสแกน',
        'พรีวิว พิมพ์ และลบไฟล์ที่สแกนได้ภายในโปรแกรม',
        'สร้าง UI ด้วยโค้ดให้หน้าตาทันสมัยบน VCL'
      ],
      architecture: [
        ['Desktop UI', 'Delphi VCL + ImageEn (TWAIN scanning) และ WebBrowser preview'],
        ['Data', 'UniDAC → HIS (visit) + โฟลเดอร์จัดเก็บไฟล์ตาม HN/วันที่'],
        ['Config', 'ไฟล์ INI ตั้งค่าแยกแต่ละเครื่อง'],
        ['Companion', 'E-RegScan (Web) สำหรับเรียกดูเอกสาร']
      ],
      stack: ['Delphi', 'VCL', 'ImageEn (TWAIN)', 'UniDAC', 'MySQL', 'HOSxP (HIS)'],
      facts: ['ทำงานคู่กับ E-RegScan'],
      related: ['e-regscan'],
      image: null,
      screenshots: [],
      links: { github: '', demo: '' }
    },
    {
      id: 'stk-lab',
      category: 'desktop',
      featured: false,
      status: 'internal',
      accent: '#fcd34d',
      mock: 'desktop-label',
      org: 'Internal Hospital System',
      titleTh: 'โปรแกรมพิมพ์สติกเกอร์สิ่งส่งตรวจ',
      titleEn: 'STK-LAB · Specimen Label Printing',
      tagline: 'พิมพ์สติกเกอร์ติดหลอดสิ่งส่งตรวจจาก HN ทีละราย หรือพิมพ์เป็นชุดจากไฟล์ Excel',
      problem:
        'การเขียนชื่อบนหลอดสิ่งส่งตรวจด้วยมือเสี่ยงต่อการสลับตัวอย่าง ' +
        'โปรแกรมนี้ดึงข้อมูลผู้ป่วยและพิมพ์สติกเกอร์ตามชนิดสิ่งส่งตรวจ และรองรับงานตรวจสุขภาพจำนวนมากผ่าน Excel',
      features: [
        'ค้นหา HN ดึงชื่อ และคำนวณอายุอัตโนมัติ',
        'เลือกชนิดสิ่งส่งตรวจได้หลายรายการต่อผู้ป่วย',
        'นำเข้ารายชื่อจาก Excel เพื่อพิมพ์เป็นชุด',
        'เลือกเครื่องพิมพ์ และจำการตั้งค่าไว้ในเครื่อง'
      ],
      architecture: [
        ['Desktop UI', 'Delphi VCL และ StringGrid'],
        ['Data', 'UniDAC → HIS (ข้อมูลผู้ป่วย ชนิดสิ่งส่งตรวจ)'],
        ['Output', 'FastReport label + Excel COM automation'],
        ['Config', 'ไฟล์ INI']
      ],
      stack: ['Delphi', 'VCL', 'UniDAC', 'MySQL', 'HOSxP (HIS)', 'FastReport', 'Excel'],
      facts: ['พิมพ์เป็นชุดจาก Excel'],
      related: [],
      image: null,
      screenshots: [],
      links: { github: '', demo: '' }
    },
    {
      id: 'time-attendance',
      category: 'desktop',
      featured: false,
      status: 'internal',
      accent: '#fb923c',
      mock: 'desktop-grid',
      org: 'Internal Hospital System',
      titleTh: 'ชุดโปรแกรมดึงและซิงก์เวลาเข้า-ออกงาน',
      titleEn: 'Time Attendance Monitor & Sync',
      tagline: 'ดึงข้อมูลจากเครื่องสแกนลายนิ้วมือ ส่งออกรายงาน และซิงก์เข้าฐานข้อมูลกลางอัตโนมัติ',
      problem:
        'ข้อมูลเวลาเข้า-ออกงานติดอยู่ในฐานข้อมูลของโปรแกรมเครื่องสแกนนิ้ว ฝ่ายบุคคลต้องดึงออกมาจัดรูปแบบเองทุกเดือน ' +
        'ชุดโปรแกรมนี้ดึงข้อมูล จัดรูปแบบ และส่งเข้าระบบกลางให้อัตโนมัติ',
      features: [
        'TRM: ค้นหาและโหลดข้อมูลด้วย background thread หน้าจอจึงไม่ค้าง',
        'คัดลอกฐานข้อมูลมาทำงานในเครื่อง เพื่อไม่ล็อกไฟล์ของโปรแกรมเครื่องสแกน',
        'ส่งออก Excel ทั้งแบบมาตรฐานและรูปแบบที่ระบบปลายทางกำหนด',
        'TRM-Sync: ซิงก์อัตโนมัติตามรอบเวลา หรือกดซิงก์เอง พร้อม log การทำงาน'
      ],
      architecture: [
        ['Desktop UI', 'Delphi VCL และ StringGrid'],
        ['Concurrency', 'Background thread สำหรับค้นหาและโหลดข้อมูล'],
        ['Data', 'ADO (ฐานข้อมูล Access ของเครื่องสแกน) → UniDAC (SQL Server กลาง)'],
        ['Output', 'Excel COM automation']
      ],
      stack: ['Delphi', 'VCL', 'ADO', 'UniDAC', 'SQL Server', 'Excel', 'Multi-threading'],
      facts: ['Background thread', 'Auto-sync'],
      related: [],
      image: null,
      screenshots: [],
      links: { github: '', demo: '' }
    },
    {
      id: 'wifi-voucher',
      category: 'desktop',
      featured: false,
      status: 'internal',
      accent: '#fda4af',
      mock: 'desktop-voucher',
      org: 'Internal Hospital System',
      titleTh: 'โปรแกรมออกบัตร Wi-Fi สำหรับผู้ป่วยและญาติ',
      titleEn: 'Guest Wi-Fi Voucher Generator',
      tagline: 'สร้างบัญชี Wi-Fi ชั่วคราวผูกกับ HN ผ่าน API ของ Firewall หรือ RADIUS แล้วพิมพ์บัตรให้ผู้ป่วยทันที',
      problem:
        'การแจกรหัส Wi-Fi ชุดเดียวกันทำให้ควบคุมและติดตามการใช้งานไม่ได้ ' +
        'โปรแกรมนี้สร้างบัญชีเฉพาะรายที่ผูกกับผู้ป่วย กำหนดวันหมดอายุ และเก็บประวัติการออกบัตร',
      features: [
        'ตรวจ HN และดึงชื่อผู้ป่วยก่อนสร้างบัญชี',
        'สร้างบัญชีผ่าน REST API ของ Firewall (อีกรุ่นเขียนลงฐานข้อมูล RADIUS)',
        'พิมพ์บัตร Wi-Fi ด้วย FastReport และตรวจสถานะเครื่องพิมพ์',
        'ประวัติการออกบัตร นับบัญชีที่ใช้งานได้ และล้างบัญชีหมดอายุ'
      ],
      architecture: [
        ['Desktop UI', 'Delphi VCL'],
        ['Integration', 'REST client → Firewall API / ฐานข้อมูล RADIUS'],
        ['Data', 'UniDAC / FireDAC → HIS (ข้อมูลผู้ป่วย) + log การออกบัตร'],
        ['Output', 'FastReport voucher']
      ],
      stack: ['Delphi', 'VCL', 'REST API', 'RADIUS', 'UniDAC', 'FireDAC', 'HOSxP (HIS)', 'FastReport'],
      facts: ['บัญชีเฉพาะราย', '2 รุ่น (Firewall API / RADIUS)'],
      related: [],
      image: null,
      screenshots: [],
      links: { github: '', demo: '' }
    }
  ]
};
