# ระบบจัดการที่พัก (PMS แบบเบา) + CRM (เบอร์มือถือเป็นหลัก)
**โครงการ:** จิตโรภาสรีสอร์ท (เชียงใหม่)

> เอกสารนี้ออกแบบเพื่อใช้สร้างระบบจริง (MVP) เน้น **ใช้งานผ่านมือถือ**, **กรอกข้อมูลเท่าที่จำเป็น**, **ดูภาพรวมไว**, และมี **CRM ง่าย ๆ โดยใช้ “เบอร์โทร” เป็น Key หลัก**

---

## 1) เป้าหมาย & หลักการออกแบบ
### 1.1 เป้าหมายหลัก
- 1 หน้าจอเห็นภาพรวมรีสอร์ท: ห้องว่าง/ห้องมีผู้พัก/งานแม่บ้าน/ยอดเงินวันนี้
- จอง–เช็คอิน–เช็คเอาต์ได้เร็ว (คลิกน้อย)
- เก็บประวัติลูกค้าเพื่อกลับมาซื้อซ้ำ (CRM) โดย “เบอร์โทร” เป็นตัวระบุตัวตนหลัก

### 1.2 หลักการออกแบบ (Senior-first + Mobile-first)
- **ขั้นตอนน้อยที่สุด (1–3 คลิกจบ):** ทุกงานสำคัญต้องทำได้ภายใน 1–3 ขั้นตอน
- **ปุ่มใหญ่ กดง่าย:** ปุ่มหลัก (Primary) ใหญ่ ชัด อยู่ตำแหน่งคงที่
- **ตัวหนังสือใหญ่ อ่านง่าย:** ใช้ขนาดตัวอักษรใหญ่เป็นค่าเริ่มต้น และเว้นระยะห่างมากขึ้น
- **ข้อความสั้น ใช้คำไทยง่าย ๆ:** หลีกเลี่ยงศัพท์เทคนิค (เช่น “Occupancy” ให้ใช้ “อัตราเข้าพัก”)
- **ลดการพิมพ์:** ใช้ตัวเลือกแบบปุ่ม/รายการ, auto-fill, จำค่าล่าสุด, ใช้ปุ่ม “เลือกจากรายการ” แทนพิมพ์
- **กันพลาดก่อนเกิด (Error prevention):** เตือนก่อนจองซ้อน, เตือนก่อนเช็คเอาต์ถ้ายังมียอดค้าง, ปุ่มทำลายต้องยืนยัน 2 ชั้น
- **โหมดช่วยทำ (Guided mode):** ใส่ปุ่ม “ทำทีละขั้น” ในงานหลัก (จอง/เช็คอิน/เช็คเอาต์)
- **ฟีดแบ็กชัดเจน:** กดแล้วต้องมีสถานะ “สำเร็จ/ไม่สำเร็จ” + สั่น/เสียง (ถ้าเปิดใช้)
- **ปุ่มโทร/ติดต่อได้ทันที:** ในหน้าลูกค้าและการจองมีปุ่ม “โทรหาเบอร์นี้” ขนาดใหญ่

---

## 2) บทบาทผู้ใช้งาน (Roles) & สิทธิ์
### 2.1 Roles
1) **Owner/Manager**: เห็นทุกอย่าง, รายงาน, ตั้งค่าห้อง/ราคา, export
2) **Front/Reception**: จอง, เช็คอิน/เอาต์, รับเงิน, แก้ไขการจอง
3) **Housekeeping**: ดูงานทำห้อง, อัปเดตสถานะห้อง, แจ้งซ่อม
4) *(ทางเลือก)* **Accounting**: ดู/สรุปยอดรับเงิน, สถานะชำระ, export

### 2.2 Permission Matrix (สรุป)
- Rooms: Owner/Manager (CRUD), Front (R), HK (R + update status เฉพาะงาน)
- Bookings: Owner/Manager (CRUD), Front (CRUD), HK (R)
- Payments: Owner/Manager (CRUD), Front (Create/Update), Accounting (R)
- Customers (CRM): Owner/Manager (CRUD), Front (CRUD), HK (R จำกัด)
- Reports: Owner/Manager (R), Accounting (R)

---

## 3) ขอบเขตงาน (Scope)
### 3.1 MVP (ต้องมี)
- Dashboard (ภาพรวมวันนี้)
- Calendar/Timeline ห้อง (รายวัน/รายสัปดาห์)
- Booking Management (จอง/ย้ายห้อง/ยกเลิก)
- Check-in / Check-out
- Room Status + งานทำความสะอาด (งานวันนี้)
- Payments แบบง่าย (มัดจำ/จ่ายบางส่วน/จ่ายเต็ม)
- CRM (Customer Profile) ด้วยเบอร์โทร + ประวัติการเข้าพัก

### 3.2 Phase 2 (ควรมี)
- Template ข้อความ (คัดลอก) + Log การติดต่อ
- รายงาน Occupancy / ADR / RevPAR แบบง่าย
- ระบบแจ้งซ่อมพร้อมรูป + สถานะ

### 3.3 Out of Scope (ตัดออกจาก MVP)
- เชื่อม OTA/Channel Manager (Agoda/Booking) อัตโนมัติ
- ระบบใบกำกับภาษีเต็มรูปแบบ
- ระบบสมาชิก/แต้ม/คูปองซับซ้อน

---

## 4) กติกาธุรกิจ (Business Rules)
### 4.1 สถานะการจอง (Booking Status)
- **NEW**: สร้างใหม่ (ยังไม่ยืนยัน)
- **PENDING_DEPOSIT**: รอมัดจำ
- **CONFIRMED**: ยืนยันแล้ว
- **CHECKED_IN**: เช็คอินแล้ว
- **CHECKED_OUT**: เช็คเอาต์แล้ว
- **CANCELLED**: ยกเลิก
- **NO_SHOW**: ไม่มา (ทางเลือก)

### 4.2 สถานะห้อง (Room Status)
- **VACANT_READY**: ว่างพร้อมขาย
- **OCCUPIED**: มีผู้เข้าพัก
- **VACANT_DIRTY**: ว่างแต่ยังไม่ทำความสะอาด
- **VACANT_CLEANING**: กำลังทำความสะอาด
- **OUT_OF_ORDER**: ปิดซ่อม/ปิดขาย

### 4.3 การป้องกันการจองซ้อน (Overbooking)
- ห้องเดียวกัน **ห้ามมี booking ที่ “active” ทับช่วงวัน** (NEW/PENDING/CONFIRMED/CHECKED_IN)
- อนุญาตย้ายห้องได้ แต่ต้องตรวจสอบช่วงวันว่างก่อน

### 4.4 Transition ของห้อง
- Check-in -> Room = OCCUPIED
- Check-out -> Room = VACANT_DIRTY และสร้างงาน HK อัตโนมัติ
- HK กด “ทำเสร็จ” -> Room = VACANT_READY
- แจ้งซ่อม/ปิดซ่อม -> Room = OUT_OF_ORDER

---

## 5) โครงสร้างข้อมูล (Data Model)
> ออกแบบให้เรียบง่าย, รองรับขยายในอนาคต

### 5.1 ตาราง/คอลเลกชันหลัก
#### A) rooms
- **id** (uuid)
- **code** (string) เช่น “A101” (unique)
- **name** (string) เช่น “ห้อง A101”
- **room_type_id** (uuid)
- **status** (enum RoomStatus)
- **floor** (int, optional)
- **notes** (text, optional)
- created_at, updated_at

#### B) room_types
- **id** (uuid)
- **name** (string) เช่น “Standard / Deluxe”
- **default_price** (number)
- **max_guests** (int)
- **amenities** (json/text, optional)

#### C) customers
- **id** (uuid)
- **phone** (string, unique, required)  
- **display_name** (string, optional)
- **tags** (array<string>, optional)
- **notes** (text, optional)
- **consent_marketing** (boolean, default false)
- created_at, updated_at

#### D) bookings
- **id** (uuid)
- **booking_no** (string, unique, optional)  
- **customer_id** (uuid, required)
- **room_id** (uuid, required)
- **check_in_date** (date, required)
- **check_out_date** (date, required)
- **guests** (int, required)
- **price_per_night** (number, required)
- **discount** (number, default 0)
- **total_amount** (number, computed)
- **deposit_amount** (number, default 0)
- **source_channel** (enum: WALKIN|PHONE|LINE|FACEBOOK|OTA|OTHER)
- **status** (enum BookingStatus)
- **special_requests** (text, optional)
- created_by, created_at, updated_at

#### E) payments
- **id** (uuid)
- **booking_id** (uuid, required)
- **amount** (number, required)
- **type** (enum: DEPOSIT|PARTIAL|FULL|REFUND)
- **method** (enum: CASH|TRANSFER|QR|CARD|OTHER)
- **paid_at** (datetime)
- **status** (enum: PAID|PENDING|VOID)
- **note** (text, optional)

#### F) tasks (housekeeping/maintenance)
- **id** (uuid)
- **room_id** (uuid, required)
- **type** (enum: CLEANING|MAINTENANCE)
- **status** (enum: TODO|DOING|DONE|CANCELLED)
- **due_at** (datetime, optional)
- **assigned_to** (user_id, optional)
- **photo_urls** (array<string>, optional)
- **note** (text, optional)
- created_at, updated_at

#### G) users
- **id** (uuid)
- **name** (string)
- **role** (enum: OWNER|FRONT|HK|ACCOUNTING)
- **phone** (string, optional)
- **is_active** (boolean)

### 5.2 Field Validation สำคัญ
- customers.phone: ต้องเป็นตัวเลข 9–10 หลัก (ยอมรับ +66 ได้ แล้ว normalize)
- bookings.check_out_date > check_in_date
- bookings.guests >= 1 และไม่เกิน room_types.max_guests (ถ้ากำหนด)
- bookings.room_id ต้องไม่ชน booking active ในช่วงวัน
- payments.amount > 0 (ยกเว้น REFUND อนุญาตเป็นค่าลบหรือแยก field refund)

---

## 6) หน้าจอ (UI Spec) — Senior-first (ปุ่มใหญ่ / ขั้นตอนน้อย)

### 6.0 Design System สำหรับผู้สูงอายุ (ข้อกำหนด UI)
- **ขนาดตัวอักษร (Default):** 18–20px, หัวข้อ 22–26px
- **ขนาดปุ่มขั้นต่ำ:** สูงอย่างน้อย 56px (แตะง่าย), ระยะห่างระหว่างปุ่ม ≥ 12px
- **พื้นที่กด (Touch target):** อย่างน้อย 48×48dp
- **คอนทราสต์สูง:** สีตัวอักษร/พื้นหลังต้องอ่านชัด (เลี่ยงเทาอ่อนบนขาว)
- **ไอคอน + ข้อความคู่กัน:** ไม่ใช้ไอคอนเดี่ยว ๆ
- **ปุ่มหลัก 1 ปุ่ม/หน้าจอ:** ให้ชัดว่า “ต้องกดอะไรต่อ”
- **ยืนยันการกระทำสำคัญ:** ยกเลิก, เช็คเอาต์, ลบการจอง -> ต้องมี Confirm + อธิบายผลลัพธ์
- **ลดพิมพ์:** ฟอร์มใช้ปุ่มเลือก, ตัวเลขใช้ keypad, เบอร์โทรมีปุ่มวาง (paste)
- **ป้องกันแตะผิด:** ปุ่มทำลายอยู่ห่างจากปุ่มหลักและสีต่างชัดเจน

### 6.1 Dashboard (ภาพรวม)
**เป้าหมาย:** เปิดมาเห็นสถานการณ์วันนี้ทันที

**Sections**
- สรุปสถานะห้อง (Cards ปุ่มใหญ่)
  - ว่างพร้อมขาย (VACANT_READY)
  - มีผู้พัก (OCCUPIED)
  - รอทำความสะอาด (VACANT_DIRTY)
  - ปิดซ่อม (OUT_OF_ORDER)
- รายการวันนี้ (ตัวอักษรใหญ่)
  - Check-in วันนี้ (list)
  - Check-out วันนี้ (list)
- การเงินวันนี้ (ตัวเลขใหญ่)
  - รับแล้ว / ค้างชำระ / มัดจำ

**Actions (ปุ่มใหญ่)**
- แตะรายการ Check-in -> ไปหน้า Booking Detail พร้อมปุ่ม “เช็คอิน”
- แตะรายการ Check-out -> ไปหน้า Booking Detail พร้อมปุ่ม “เช็คเอาต์”
- ปุ่มลัด: **จองใหม่**, **รับเงิน**, **งานแม่บ้าน**, **โทรหาลูกค้า**
 (ภาพรวม)
**เป้าหมาย:** เปิดมาเห็นสถานการณ์วันนี้ทันที

**Sections**
- สรุปสถานะห้อง (Cards)
  - ว่างพร้อมขาย (VACANT_READY)
  - มีผู้พัก (OCCUPIED)
  - รอทำความสะอาด (VACANT_DIRTY)
  - ปิดซ่อม (OUT_OF_ORDER)
- รายการวันนี้
  - Check-in วันนี้ (list)
  - Check-out วันนี้ (list)
- การเงินวันนี้
  - รับแล้ว / ค้างชำระ / มัดจำ

**Actions**
- แตะรายการ Check-in -> ไปหน้า Booking Detail พร้อมปุ่ม “เช็คอิน”
- แตะรายการ Check-out -> ไปหน้า Booking Detail พร้อมปุ่ม “เช็คเอาต์”
- ปุ่มลัด: + จองด่วน / + รับเงิน / + แจ้งซ่อม

---

### 6.2 Calendar / Timeline ห้อง
**มุมมอง:** รายวัน / รายสัปดาห์
- แสดงแถบการจองต่อห้อง
- สีตามสถานะ: NEW/PENDING/CONFIRMED/CHECKED_IN/CHECKED_OUT/CANCELLED

**Actions**
- แตะแถบ -> Booking Detail
- แตะช่องว่าง -> Create Booking (prefill room + date range)
- Long press แถบ (optional) -> ย้ายห้อง

---

### 6.3 Bookings List
- Filter: วันนี้, พรุ่งนี้, ทั้งหมด, สถานะ
- Search: เบอร์โทร / ชื่อ

**Row Fields**
- วันที่เข้า-ออก
- ห้อง
- สถานะ
- ชื่อ/เบอร์
- badge: ค้างชำระ / รอมัดจำ

**Swipe**
- ปัดขวา: เช็คอิน (ถ้าสถานะ CONFIRMED)
- ปัดซ้าย: เช็คเอาต์ (ถ้าสถานะ CHECKED_IN)

---

### 6.4 Create Booking (ฟอร์มจองด่วน)
**Required Fields**
- วันที่เข้า (date)
- วันที่ออก (date)
- ห้อง/ประเภทห้อง (เลือก 1)
- จำนวนคน (int)
- เบอร์โทรลูกค้า (string)

**Optional Fields**
- ชื่อ/ชื่อเล่น
- ช่องทาง (dropdown)
- ราคา/คืน (default จาก room_type)
- ส่วนลด
- หมายเหตุ/คำขอพิเศษ

**Buttons**
- บันทึกเป็น NEW
- บันทึกและตั้งเป็น PENDING_DEPOSIT
- บันทึกและยืนยัน CONFIRMED (กรณีจ่ายแล้ว/โทรคอนเฟิร์ม)

**Auto Behavior**
- ถ้าเบอร์โทรซ้ำ -> ดึงข้อมูลลูกค้าเดิมขึ้นมา (ชื่อ/แท็ก/โน้ต)
- คำนวณ total_amount = nights * price_per_night - discount

---

### 6.5 Booking Detail (หน้ารายละเอียดการจอง)
**Show**
- สรุป: วันที่เข้า-ออก, ห้อง, จำนวนคืน
- ลูกค้า: ชื่อ + เบอร์ (กดโทรได้)
- สถานะการจอง
- ยอดรวม / รับแล้ว / คงเหลือ
- ข้อมูลชำระเงิน (payments list)
- หมายเหตุ

**Primary Actions**
- เช็คอิน (ถ้า CONFIRMED)
- เช็คเอาต์ (ถ้า CHECKED_IN)

**Secondary Actions**
- เพิ่มการชำระเงิน
- ย้ายห้อง
- ยกเลิก

**Rules**
- เช็คอิน: set status CHECKED_IN + room status OCCUPIED
- เช็คเอาต์: set status CHECKED_OUT + room status VACANT_DIRTY + create cleaning task

---

### 6.6 Payments (รับเงิน)
**Create Payment Form**
- amount (required)
- type: DEPOSIT / PARTIAL / FULL
- method: CASH / TRANSFER / QR / CARD
- paid_at (default now)
- note (optional)

**Computed**
- paid_total = sum(payments where status=PAID)
- balance = total_amount - paid_total

---

### 6.7 Housekeeping Tasks (งานวันนี้)
- Tabs: TODO / DOING / DONE
- Card: ห้อง + ประเภทงาน + หมายเหตุ

**Actions**
- Start -> status DOING + room status VACANT_CLEANING
- Done -> status DONE + room status VACANT_READY
- แจ้งซ่อม -> สร้าง task type MAINTENANCE + แนบรูป

---

### 6.8 Customers (CRM)
**Search-first**
- ช่องค้นหา: เบอร์โทร/ชื่อ

**Customer Profile**
- phone (readonly key)
- display_name
- tags (multi-select)
- notes
- consent_marketing (toggle)
- history: รายการเข้าพักย้อนหลัง (list)

**Actions**
- สร้าง booking ใหม่จากโปรไฟล์ (prefill phone)

---

## 7) Workflows (Step-by-step)
### 7.1 รับจอง (Front)
1) เปิด Calendar -> แตะช่วงวันว่างของห้อง
2) กรอก เบอร์โทร + วันที่เข้า-ออก + จำนวนคน
3) ระบบดึงข้อมูลลูกค้าเดิม (ถ้ามี)
4) ตั้งสถานะ (PENDING_DEPOSIT หรือ CONFIRMED)
5) ส่งข้อความยืนยัน (Phase 2: template)

### 7.2 เช็คอิน
1) เปิด Dashboard -> Check-in วันนี้
2) เข้า Booking Detail -> กด “เช็คอิน”
3) ระบบเปลี่ยนสถานะ booking -> CHECKED_IN
4) ระบบเปลี่ยนสถานะห้อง -> OCCUPIED

### 7.3 เช็คเอาต์ + สร้างงานแม่บ้าน
1) เปิด Dashboard -> Check-out วันนี้
2) เข้า Booking Detail -> ตรวจยอดคงเหลือ
3) (ถ้าค้าง) เพิ่ม Payment
4) กด “เช็คเอาต์”
5) ระบบเปลี่ยน booking -> CHECKED_OUT
6) ระบบเปลี่ยนห้อง -> VACANT_DIRTY และสร้าง task CLEANING

### 7.4 ทำความสะอาด (HK)
1) เปิด Tasks -> TODO
2) กด Start -> ห้อง = VACANT_CLEANING
3) กด Done -> ห้อง = VACANT_READY

---

## 8) Reports (Owner/Manager)
### 8.1 รายงานขั้นต่ำ (MVP)
- รายรับรายวัน/รายเดือน (sum payments PAID)
- ยอดค้างชำระ (sum balance ของ booking active)
- อัตราการเข้าพัก (Occupancy) = ห้องมีผู้พัก/ห้องทั้งหมด (ตามวัน)

### 8.2 ตัวชี้วัด (Phase 2)
- ADR (Average Daily Rate)
- RevPAR
- แหล่งที่มา (ช่องทาง) ที่สร้างยอดดีที่สุด

---

## 9) Non-functional Requirements
- รองรับมือถือ: responsive + touch-friendly
- ความเร็ว: เปิด Dashboard/Calendar ภายใน 1–2 วินาที (ข้อมูลไม่หนัก)
- Audit log (อย่างน้อย): ใครแก้ booking/รับเงินเมื่อไหร่
- Backup/Export: export CSV ราย booking/payments/customers (Owner)
- ความปลอดภัย: RBAC ตาม role + session timeout

### 9.1 Accessibility (ผู้สูงอายุเป็นหลัก)
- ตัวอักษรใหญ่เป็นค่าเริ่มต้น (18–20px) และรองรับปรับขนาด
- ปุ่ม/พื้นที่กดใหญ่ (≥48×48dp) และเว้นระยะห่างชัด
- คอนทราสต์สูง อ่านง่าย (หลีกเลี่ยงสีอ่อน/ตัวหนังสือบาง)
- ข้อความแจ้งเตือนสั้น ชัด: “สำเร็จ/ไม่สำเร็จ” พร้อมปุ่มแก้ไขทันที
- Confirm สำหรับงานสำคัญ + ป้องกันแตะซ้ำ (disable ปุ่มชั่วคราวหลังแตะ)
- รองรับการใช้งานมือเดียว: ปุ่มหลักอยู่ช่วงล่างของจอ
- ถ้าทำได้ (Phase 2): เปิด/ปิดเสียงเตือนและสั่น (haptic) เพื่อช่วยรับรู้

---

## 10) API Spec (ขั้นต่ำสำหรับ MVP)
> ถ้าทำเป็น Web/App + Backend แนะนำแนว REST หรือ tRPC ก็ได้

### 10.1 Rooms
- GET /rooms
- PATCH /rooms/{id} (update status/notes)

### 10.2 Room Types
- GET /room-types

### 10.3 Customers
- GET /customers?search=phone_or_name
- POST /customers (create)
- PATCH /customers/{id}

### 10.4 Bookings
- GET /bookings?from=YYYY-MM-DD&to=YYYY-MM-DD&status=
- POST /bookings
- PATCH /bookings/{id}
- POST /bookings/{id}/checkin
- POST /bookings/{id}/checkout

### 10.5 Payments
- GET /bookings/{id}/payments
- POST /payments

### 10.6 Tasks
- GET /tasks?status=TODO|DOING|DONE&date=
- POST /tasks
- PATCH /tasks/{id}

**Error Codes ตัวอย่าง**
- 400 VALIDATION_ERROR
- 409 ROOM_OVERBOOKED
- 403 FORBIDDEN

---

## 11) Suggested Tech Stack (ตัวเลือกแนะนำ)
> เลือกตามทีม/ความถนัด (MVP ทำให้เร็ว)

### Option A (เร็ว + ดูแลง่าย)
- Frontend: Next.js (App Router) + Tailwind
- Backend/DB: Supabase (Postgres + Auth + Storage)
- Deploy: Vercel

### Option B (ถนัด Firebase)
- Frontend: Next.js / React
- Backend: Firebase Auth + Firestore + Storage
- Cloud Functions สำหรับ business rules (กันจองซ้อน)

---

## 12) To-do Checklist (สำหรับเริ่มพัฒนา)
- [ ] สร้าง Room Types + Rooms (import ครั้งแรก)
- [ ] สร้าง Booking flow (create/edit/cancel)
- [ ] ทำ Calendar view + ตรวจ booking ซ้อน
- [ ] ทำ Check-in / Check-out + update room status
- [ ] ทำ Payments + balance calculation
- [ ] ทำ Tasks (HK) + room ready
- [ ] ทำ Customers (CRM) + search by phone + history
- [ ] ทำ Dashboard + รายงานพื้นฐาน
- [ ] RBAC + Audit log ขั้นต่ำ

---

## 13) ข้อมูลที่ต้องเตรียมเพื่อขึ้นระบบ (ใส่ทีหลังได้)
- รายชื่อห้องทั้งหมด (code/name/floor)
- ประเภทห้อง + ราคา default + max guests
- เวลา check-in/check-out มาตรฐาน
- ช่องทางที่รับจองหลัก ๆ (dropdown)

---

### หมายเหตุ
เอกสารนี้ตั้งใจให้ “เริ่มทำระบบจริง” ได้ทันที ถ้าคุณต้องการ ผมสามารถแตกต่อเป็น **UI Spec รายหน้าละเอียดระดับฟิลด์/ปุ่ม/validation** และ **ตัวอย่าง JSON/DB schema** ตาม stack ที่คุณเลือกได้ในเอกสารเดียวกัน

