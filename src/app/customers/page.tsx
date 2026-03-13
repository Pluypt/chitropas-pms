import { Users, Search, Phone, History } from 'lucide-react';
import Link from 'next/link';

export default function CustomersPage() {
  return (
    <div className="p-4 space-y-6 animate-in fade-in pb-10">
      <header className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold text-gray-900 flex items-center">
          <Users className="w-7 h-7 mr-2 text-primary" />
          ลูกค้า (CRM)
        </h1>
      </header>

      <div className="relative mb-6">
        <Search className="absolute left-4 top-4 w-6 h-6 text-gray-400" />
        <input 
          type="tel" 
          placeholder="พิมพ์เบอร์โทร 10 หลัก..." 
          className="w-full pl-14 pr-4 py-4 bg-gray-50 border-2 border-primary/30 rounded-xl text-xl font-bold focus:ring-4 focus:ring-primary/20 outline-none placeholder:font-normal placeholder:text-gray-400"
        />
        <button className="absolute right-2 top-2 bottom-2 bg-primary text-white px-4 rounded-lg font-bold shadow-sm">
          ค้นหา
        </button>
      </div>

      <h2 className="text-lg font-bold text-gray-700 mb-3">ลูกค้าล่าสุด</h2>
      <div className="space-y-4">
        {/* Customer Card */}
        <div className="bg-white border rounded-xl p-4 shadow-sm">
          <div className="flex justify-between items-start mb-3">
             <div>
               <div className="font-bold text-2xl text-gray-900 mb-1">089-123-4567</div>
               <div className="text-gray-600 text-lg">คุณสมชาย ใจดี</div>
               <div className="flex gap-2 mt-2">
                 <span className="bg-blue-100 text-blue-800 text-sm font-bold px-2 py-1 rounded">VIP</span>
                 <span className="bg-gray-100 text-gray-800 text-sm font-bold px-2 py-1 rounded">พัก 3 ครั้ง</span>
               </div>
             </div>
          </div>
          <div className="flex gap-3 mt-4 pt-4 border-t border-gray-100">
             <button className="flex-1 bg-green-500 text-white py-3 rounded-xl font-bold flex items-center justify-center shadow-sm active:scale-95 touch-target text-lg">
               <Phone className="w-6 h-6 mr-2" /> โทร
             </button>
             <Link href="/bookings/new?phone=0891234567" className="flex-1 bg-primary text-white py-3 rounded-xl font-bold flex items-center justify-center shadow-sm active:scale-95 touch-target text-lg">
               จองห้องใหม่
             </Link>
          </div>
        </div>

        <div className="bg-white border rounded-xl p-4 shadow-sm">
          <div className="flex justify-between items-start mb-3">
             <div>
               <div className="font-bold text-2xl text-gray-900 mb-1">081-987-6543</div>
               <div className="text-gray-600 text-lg">คุณพรศิริ</div>
               <div className="flex gap-2 mt-2">
                 <span className="bg-gray-100 text-gray-800 text-sm font-bold px-2 py-1 rounded">พัก 1 ครั้ง</span>
               </div>
             </div>
          </div>
          <div className="flex gap-3 mt-4 pt-4 border-t border-gray-100">
             <button className="flex-1 bg-green-500 text-white py-3 rounded-xl font-bold flex items-center justify-center shadow-sm active:scale-95 touch-target text-lg">
               <Phone className="w-6 h-6 mr-2" /> โทร
             </button>
             <Link href="/bookings/new?phone=0819876543" className="flex-1 bg-primary text-white py-3 rounded-xl font-bold flex items-center justify-center shadow-sm active:scale-95 touch-target text-lg">
               จองห้องใหม่
             </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
