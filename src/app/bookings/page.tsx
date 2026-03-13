import { CalendarDays, Filter, Search, PlusCircle } from 'lucide-react';
import Link from 'next/link';

export default function BookingsPage() {
  return (
    <div className="p-4 space-y-6 animate-in fade-in pb-10">
      <header className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900 flex items-center">
          <CalendarDays className="w-7 h-7 mr-2 text-primary" />
          การจอง
        </h1>
        <Link 
          href="/bookings/new"
          className="bg-primary text-white px-4 py-2 rounded-lg font-bold flex items-center"
        >
          <PlusCircle className="w-5 h-5 mr-1" />
          เพิ่มจอง
        </Link>
      </header>

      <div className="flex gap-2 mb-4">
        <button className="flex-1 bg-gray-100 py-3 rounded-lg font-bold text-gray-700 border border-gray-200">
          ทั้งหมด
        </button>
        <button className="flex-1 bg-white py-3 rounded-lg font-bold text-gray-500 border border-gray-200">
          วันนี้
        </button>
        <button className="flex-1 bg-white py-3 rounded-lg font-bold text-gray-500 border border-gray-200">
          รอเข้าพัก
        </button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-3.5 w-6 h-6 text-gray-400" />
        <input 
          type="text" 
          placeholder="ค้นหาชื่อ หรือ เบอร์โทรหลูกค้า..." 
          className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-lg focus:ring-2 focus:ring-primary outline-none"
        />
      </div>

      <div className="space-y-4 pt-2">
        {/* Mock Booking Info */}
        <div className="bg-white border rounded-xl p-4 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-yellow-100 text-yellow-800 px-3 py-1 text-sm font-bold rounded-bl-lg">
            รอมัดจำ
          </div>
          <div className="flex justify-between items-start mb-2">
            <div>
              <div className="font-bold text-xl text-gray-900">ห้อง A102</div>
              <div className="text-gray-600 font-medium">14 - 15 มี.ค. (1 คืน)</div>
            </div>
          </div>
          <div className="text-gray-800 text-lg mb-3">
            คุณวีระ <span className="text-gray-500 text-base">089-123-4567</span>
          </div>
          <div className="flex justify-between items-center border-t pt-3">
             <div className="text-gray-600 font-medium font-bold text-lg text-red-600">1,500 บาท</div>
             <button className="text-primary font-bold px-4 py-2 bg-blue-50 rounded-lg">จัดการ</button>
          </div>
        </div>

        <div className="bg-white border rounded-xl p-4 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-green-100 text-green-800 px-3 py-1 text-sm font-bold rounded-bl-lg">
            ยืนยันแล้ว
          </div>
          <div className="flex justify-between items-start mb-2">
            <div>
              <div className="font-bold text-xl text-gray-900">ห้อง B201</div>
              <div className="text-gray-600 font-medium">15 - 17 มี.ค. (2 คืน)</div>
            </div>
          </div>
          <div className="text-gray-800 text-lg mb-3">
            คุณสมหญิง <span className="text-gray-500 text-base">081-987-6543</span>
          </div>
          <div className="flex justify-between items-center border-t pt-3">
             <div className="text-gray-600 font-medium font-bold text-lg text-green-600">จ่ายแล้ว</div>
             <button className="text-primary font-bold px-4 py-2 bg-blue-50 rounded-lg">จัดการ</button>
          </div>
        </div>

      </div>

    </div>
  );
}
