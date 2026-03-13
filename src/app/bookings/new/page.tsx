'use client';

import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import ConfirmButton from '@/components/ui/ConfirmButton';

export default function NewBookingPage() {
  return (
    <div className="p-4 space-y-6 bg-gray-50 min-h-screen pb-20 animate-in slide-in-from-bottom border-t-4 border-primary">
      <header className="flex items-center mb-6">
        <Link href="/" className="mr-4 p-2 bg-white rounded-full shadow-sm">
          <ArrowLeft className="w-7 h-7 text-gray-700" />
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">สร้างการจองใหม่</h1>
      </header>

      <form className="space-y-6">
        {/* Step 1: Dates */}
        <section className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2 flex items-center">
            <span className="bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center mr-2 text-sm">1</span> 
            วันที่เข้าพัก
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-600 font-bold mb-2">เช็คอิน (เข้า)</label>
              <input type="date" className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl text-lg font-bold" defaultValue="2026-03-14" />
            </div>
            <div>
              <label className="block text-gray-600 font-bold mb-2">เช็คเอาต์ (ออก)</label>
              <input type="date" className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl text-lg font-bold" defaultValue="2026-03-15" />
            </div>
          </div>
          <div className="mt-4 text-center text-primary font-bold bg-blue-50 py-2 rounded-lg">
            รวม 1 คืน
          </div>
        </section>

        {/* Step 2: Room & Guests */}
        <section className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2 flex items-center">
            <span className="bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center mr-2 text-sm">2</span> 
            ห้องพัก & จำนวนคน
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-gray-600 font-bold mb-2">เลือกห้อง (ที่ว่าง)</label>
              <select className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl text-lg font-bold appearance-none">
                <option>ห้อง A101 (Standard) - 1,500 บ.</option>
                <option>ห้อง A102 (Standard) - 1,500 บ.</option>
                <option>ห้อง B201 (Deluxe) - 2,200 บ.</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-600 font-bold mb-2">จำนวนผู้เข้าพัก</label>
              <div className="flex items-center space-x-4">
                <button type="button" className="w-14 h-14 bg-gray-200 rounded-xl font-bold text-2xl flex items-center justify-center touch-target">-</button>
                <span className="text-3xl font-black w-10 text-center">2</span>
                <button type="button" className="w-14 h-14 bg-primary text-white rounded-xl font-bold text-2xl flex items-center justify-center touch-target">+</button>
                <span className="text-gray-500 font-medium ml-2">คน</span>
              </div>
            </div>
          </div>
        </section>

        {/* Step 3: Customer (Phone Primary) */}
        <section className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 text-lg">
          <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2 flex items-center">
            <span className="bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center mr-2 text-sm">3</span> 
            ข้อมูลลูกค้า (ค้นหาด้วยเบอร์)
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-gray-600 font-bold mb-2">เบอร์โทรศัพท์ (ใส่แล้วค้นหาอัตโนมัติ)</label>
              <input type="tel" placeholder="08X-XXX-XXXX" className="w-full p-4 bg-gray-50 border-2 border-primary/30 rounded-xl text-2xl font-bold tracking-wider" />
            </div>
            <div>
              <label className="block text-gray-600 font-bold mb-2">ชื่อลูกค้า</label>
              <input type="text" placeholder="ชื่อ / ชื่อเล่น" className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl text-xl" />
            </div>
          </div>
        </section>

        {/* Summary & Buttons */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 pb-safe shadow-[0_-10px_15px_-3px_rgba(0,0,0,0.1)] z-50 flex items-center justify-between">
           <div className="max-w-md mx-auto w-full flex justify-between items-center gap-4">
               <div>
                  <div className="text-gray-500 font-bold">ยอดรวม</div>
                  <div className="text-3xl font-black text-gray-900">฿1,500</div>
               </div>
               <ConfirmButton 
                 onConfirm={() => new Promise(resolve => setTimeout(resolve, 800))}
                 confirmMessage="ยืนยันการจองห้อง A101 (1 คืน) ยอดรวม 1,500 บาท ใช่หรือไม่?"
                 type="button" 
                 loadingText="กำลังบันทึก..."
                 className="bg-primary text-white px-8 py-4 rounded-xl font-bold text-xl shadow-lg active:scale-95 touch-target flex-1 max-w-[200px] flex justify-center items-center">
                 <CheckCircle2 className="w-6 h-6 mr-2" /> ยืนยันจอง
               </ConfirmButton>
           </div>
        </div>
      </form>
    </div>
  );
}
