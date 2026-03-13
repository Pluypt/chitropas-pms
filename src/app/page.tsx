'use client';

import Link from 'next/link';
import { Bed, Users, AlertTriangle, Key, Plus, CheckCircle, Wallet } from 'lucide-react';
import ConfirmButton from '@/components/ui/ConfirmButton';

export default function Dashboard() {
  return (
    <div className="p-4 space-y-8 animate-in fade-in pb-10">
      <header className="flex justify-between items-center pb-2 border-b border-gray-100">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">จิตโรภาสรีสอร์ท</h1>
          <p className="text-gray-500 font-medium">ภาพรวม 13 มี.ค. 2026</p>
        </div>
      </header>

      {/* Action Buttons - Senior First: Big, Clear, One main action per button */}
      <section className="grid grid-cols-2 gap-3 shrink-0">
        <Link 
          href="/bookings/new" 
          className="flex flex-col items-center justify-center bg-primary text-white p-4 rounded-xl shadow-sm touch-target active:scale-95 transition-transform"
        >
          <Plus className="w-8 h-8 mb-2 stroke-[2.5px]" />
          <span className="font-bold text-lg">จองด่วน</span>
        </Link>
        <button 
          className="flex flex-col items-center justify-center bg-blue-50 text-blue-700 p-4 rounded-xl shadow-sm border border-blue-100 touch-target active:scale-95 transition-transform"
        >
          <Wallet className="w-8 h-8 mb-2 stroke-[2.5px]" />
          <span className="font-bold text-lg">รับเงิน</span>
        </button>
      </section>

      {/* Room Status Cards */}
      <section>
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
          <Bed className="w-6 h-6 mr-2 text-gray-500" /> สถานะห้องพัก
        </h2>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-green-50 rounded-xl p-4 border border-green-200">
            <div className="text-green-800 font-semibold mb-1">ว่างพร้อมขาย</div>
            <div className="text-3xl font-black text-green-700">12</div>
          </div>
          <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
            <div className="text-blue-800 font-semibold mb-1">มีผู้เข้าพัก</div>
            <div className="text-3xl font-black text-blue-700">6</div>
          </div>
          <div className="bg-orange-50 rounded-xl p-4 border border-orange-200">
            <div className="text-orange-800 font-semibold mb-1">รอทำความสะอาด</div>
            <div className="text-3xl font-black text-orange-700">2</div>
          </div>
          <div className="bg-red-50 rounded-xl p-4 border border-red-200">
            <div className="text-red-800 font-semibold mb-1">ปิดซ่อม</div>
            <div className="text-3xl font-black text-red-700">0</div>
          </div>
        </div>
      </section>

      {/* Today's Activities */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800 flex items-center">
            <Key className="w-6 h-6 mr-2 text-gray-500" /> เข้า/ออก วันนี้
          </h2>
        </div>
        
        <div className="space-y-3">
          {/* Check-in Item */}
          <div className="bg-white border-2 border-primary/20 rounded-xl p-4 flex items-center justify-between shadow-sm">
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2 py-1 rounded">Check-in</span>
                <span className="font-bold text-lg text-gray-900">ห้อง A101</span>
              </div>
              <div className="text-gray-600 font-medium">คุณสมชาย (081-xxx-xxxx)</div>
            </div>
            <ConfirmButton 
              onConfirm={() => new Promise(resolve => setTimeout(resolve, 800))}
              confirmMessage="ยืนยันการเช็คอินห้อง A101 สำหรับคุณสมชาย ใช่หรือไม่?"
              loadingText="กำลังเช็คอิน..."
              className="bg-primary text-white px-5 py-3 rounded-lg font-bold shadow-sm active:scale-95 touch-target"
            >
              เช็คอิน
            </ConfirmButton>
          </div>

          {/* Check-out Item */}
          <div className="bg-white border-2 border-orange-200 rounded-xl p-4 flex items-center justify-between shadow-sm">
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <span className="bg-orange-100 text-orange-800 text-xs font-bold px-2 py-1 rounded">Check-out</span>
                <span className="font-bold text-lg text-gray-900">ห้อง B205</span>
              </div>
              <div className="text-gray-600 font-medium">ค้างชำระ: ฿500</div>
            </div>
            <ConfirmButton 
              onConfirm={() => new Promise(resolve => setTimeout(resolve, 800))}
              confirmMessage="ยืนยันการแจ้งออกห้อง B205 (มียอดค้างชำระ 500 บาท) ใช่หรือไม่?"
              loadingText="กำลังแจ้งออก..."
              className="bg-orange-500 text-white px-5 py-3 rounded-lg font-bold shadow-sm active:scale-95 touch-target whitespace-nowrap"
            >
              แจ้งออก
            </ConfirmButton>
          </div>
        </div>
      </section>

      {/* Financials Overview */}
      <section>
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
          <Wallet className="w-6 h-6 mr-2 text-gray-500" /> การเงินวันนี้
        </h2>
        <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100 shadow-sm">
          <div className="p-4 flex justify-between items-center">
            <span className="text-gray-600 font-medium text-lg">รับแล้ว</span>
            <span className="font-bold text-2xl text-green-600">฿ 4,500</span>
          </div>
          <div className="p-4 flex justify-between items-center">
            <span className="text-gray-600 font-medium text-lg">ค้างชำระ (รอมัดจำ / ก่อนออก)</span>
            <span className="font-bold text-2xl text-red-500">฿ 1,200</span>
          </div>
        </div>
      </section>
    </div>
  );
}
