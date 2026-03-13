'use client';

import { BedDouble, CheckCircle2, AlertCircle, Wrench } from 'lucide-react';
import ConfirmButton from '@/components/ui/ConfirmButton';

export default function RoomsPage() {
  return (
    <div className="p-4 space-y-6 animate-in fade-in pb-10">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900 flex items-center">
          <BedDouble className="w-7 h-7 mr-2 text-primary" />
          ห้องพัก & งานแม่บ้าน
        </h1>
      </header>

      {/* Tabs */}
      <div className="flex bg-gray-100 rounded-xl p-1 mb-6">
        <button className="flex-1 py-3 bg-white text-primary font-bold rounded-lg shadow-sm">
          สถานะห้อง
        </button>
        <button className="flex-1 py-3 text-gray-600 font-bold rounded-lg">
          งานวันนี้ (2)
        </button>
      </div>

      <div className="space-y-4">
        {/* Room Vacant Ready */}
        <div className="bg-white border-2 border-green-200 rounded-xl p-4 flex justify-between items-center shadow-sm">
           <div className="flex items-center">
             <div className="bg-green-100 w-14 h-14 rounded-full flex items-center justify-center mr-4">
               <CheckCircle2 className="w-8 h-8 text-green-600" />
             </div>
             <div>
               <div className="font-bold text-xl text-gray-900">A101</div>
               <div className="text-green-700 font-medium">ว่างพร้อมขาย</div>
             </div>
           </div>
           <button className="text-gray-500 font-bold px-4 py-2 bg-gray-50 rounded-lg">จัดการ</button>
        </div>

        {/* Room Occupied */}
        <div className="bg-white border-2 border-blue-200 rounded-xl p-4 flex justify-between items-center shadow-sm">
           <div className="flex items-center">
             <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mr-4">
               <BedDouble className="w-8 h-8 text-blue-600" />
             </div>
             <div>
               <div className="font-bold text-xl text-gray-900">A102</div>
               <div className="text-blue-700 font-medium">มีผู้เข้าพัก (ออก 15 มี.ค.)</div>
             </div>
           </div>
           <button className="text-gray-500 font-bold px-4 py-2 bg-gray-50 rounded-lg">จัดการ</button>
        </div>

        {/* Room Dirty */}
        <div className="bg-white border-2 border-orange-200 rounded-xl p-4 flex justify-between items-center shadow-sm">
           <div className="flex items-center">
             <div className="bg-orange-100 w-14 h-14 rounded-full flex items-center justify-center mr-4">
               <AlertCircle className="w-8 h-8 text-orange-600" />
             </div>
             <div>
               <div className="font-bold text-xl text-gray-900">B201</div>
               <div className="text-orange-700 font-medium font-bold">รอทำความสะอาด</div>
             </div>
           </div>
           <ConfirmButton 
             onConfirm={() => new Promise(resolve => setTimeout(resolve, 800))}
             confirmMessage="ยืนยันการเริ่มทำความสะอาดห้อง B201 ใช่หรือไม่?"
             loadingText="กำลังเปลี่ยนสถานะ..."
             className="bg-primary text-white font-bold px-5 py-3 rounded-lg shadow-sm active:scale-95 touch-target">
             เริ่มทำ
           </ConfirmButton>
        </div>

        {/* Room Out of order */}
        <div className="bg-white border-2 border-red-200 rounded-xl p-4 flex justify-between items-center shadow-sm">
           <div className="flex items-center">
             <div className="bg-red-100 w-14 h-14 rounded-full flex items-center justify-center mr-4">
               <Wrench className="w-8 h-8 text-red-600" />
             </div>
             <div>
               <div className="font-bold text-xl text-gray-900">C305</div>
               <div className="text-red-700 font-medium">ปิดซ่อม (แอร์เสีย)</div>
             </div>
           </div>
           <button className="text-gray-500 font-bold px-4 py-2 bg-gray-50 rounded-lg">จัดการ</button>
        </div>
      </div>
    </div>
  );
}
