# Chitropas Resort: PMS + CRM (Mobile & Senior First)
ระบบจัดการรีสอร์ทพร้อมระบบสมาชิกเบื้องต้น (CRM ผ่านเบอร์โทร) สำหรับจิตโรภาสรีสอร์ท ออกแบบเป็นพิเศษสำหรับผู้สูงอายุ (Senior-First) เช่น ฟอนต์ใหญ่ ปุ่มกดชัดเจน และขั้นตอนการทำงานที่สั้น (1-3 คลิก)

## เทคโนโลยีที่ใช้งาน (Tech Stack)
- **Frontend / Framework:** Next.js 14+ (App Router) + Tailwind CSS + Lucide React
- **Backend / Database:** Supabase (PostgreSQL) - *[อ่านเหตุผลการตัดสินใจใน docs/spec.md]*
- **Language:** TypeScript 

## สถาปัตยกรรม 
โปรเจกต์แบ่งเป็น 3 ส่วนหลักเพื่อเป็น MVP ที่สามารถขยายต่อยอดได้ทันที:
1. **Pages / UI (`src/app`):** การออกแบบหน้าแดชบอร์ด, ตารางห้อง, ข้อมูลลูกค้า โดยเน้น UI ปุ่มใหญ่ สีชัดเจน
2. **Services (`src/lib/services`):** ชั้นรวม Business Logic ตัวอย่างเช่น การเช็คห้องว่างไม่ให้จองซ้อน (`bookingService.ts`), การเช็คยอดค้างชำระก่อนเช็คเอาต์พร้อมสร้างงานแม่บ้านอัตโนมัติ (`checkoutService.ts`)
3. **Database Layer (`supabase/migrations`):** ไฟล์ `00000_init.sql` สำหรับนำไปรันใน Supabase SQL Editor เพื่อสร้างตารางทั้งหมดที่ออกแบบให้เป็น Relational tables

## วิธีการรันบนเครื่อง Local
1. ติดตั้ง Dependencies:
   ```bash
   npm install
   ```

2. นำเข้า Database Schema:
   นำไฟล์ `supabase/migrations/00000_init.sql` ไปคัดลอกและวาง/รันบน [Supabase SQL Editor](https://supabase.com/dashboard) ของโปรเจกต์คุณ

3. ตั้งค่า Environment Variables (API Keys):
   คัดลอกไฟล์ `.env.example` เป็น `.env.local`
   ```bash
   cp .env.example .env.local
   ```
   แล้วเปิดไฟล์ `.env.local` กรอก `NEXT_PUBLIC_SUPABASE_URL` และ `NEXT_PUBLIC_SUPABASE_ANON_KEY` ที่ได้จากหน้า Project Settings -> API ของ Supabase

4. รันระบบสำหรับการพัฒนา:
   ```bash
   npm run dev
   ```
   จากนั้นเข้าไปที่ `http://localhost:3000`

## รายละเอียดหน้าจอหลัก
1. **หน้าแรก (Dashboard):** สรุปยอดรวม, ปุ่มฟังก์ชันสั้นๆ (รับเงิน, จองด่วน), สถานะห้อง, และคิวเข้าออกของวันนี้
2. **การจอง (Bookings):** รายการผู้เข้าพักเรียงตามวัน กดง่าย ค้นหาด้วยเบอร์ลูกค้า
3. **ห้องพัก (Rooms):** ดูสถานะแต่ละห้องพัก และงานของแม่บ้าน 
4. **ลูกค้า (CRM):** ค้นหาและดูประวัติลูกค้าด้วยเบอร์โทร + สร้างการจองใหม่แบบมีชื่อติดไปด้วยทันที

> **Note:** รหัสผ่านและระบบ Role (Owner, Front, HK, Accounting) สามารถเพิ่มได้ในภายหลังผ่าน Supabase Auth ควบคู่กับหน้าจัดการผู้ใช้งาน
