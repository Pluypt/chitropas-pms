'use client';

import { useState } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Loader2 } from 'lucide-react';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ConfirmButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  onConfirm: () => Promise<void> | void;
  confirmMessage: string;
  loadingText?: string;
}

export default function ConfirmButton({ 
  onConfirm, 
  confirmMessage, 
  loadingText = "กำลังดำเนินการ...", 
  children, 
  className,
  ...props 
}: ConfirmButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setShowConfirm(true);
  };

  const handleConfirm = async () => {
    setShowConfirm(false);
    setIsLoading(true);
    try {
      await onConfirm();
    } catch (error) {
      console.error(error);
      alert("เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button 
        onClick={handleClick} 
        disabled={isLoading || props.disabled}
        className={cn("relative transition-all", className)}
        {...props}
      >
        {isLoading ? (
          <span className="flex items-center justify-center">
             <Loader2 className="w-6 h-6 mr-2 animate-spin" /> {loadingText}
          </span>
        ) : children}
      </button>

      {/* Fullscreen Modal for Senior-first (Big Texts, High Contrast) */}
      {showConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl scale-100 animate-in zoom-in-95">
             <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">ยืนยันการทำรายการ</h3>
             <p className="text-xl text-gray-700 mb-8 text-center bg-gray-50 p-4 rounded-xl border border-gray-100">{confirmMessage}</p>
             <div className="flex flex-col gap-3">
               <button 
                 onClick={handleConfirm}
                 className="w-full bg-primary text-white py-4 rounded-xl text-xl font-bold shadow-md active:scale-95 touch-target"
               >
                 ✅ ยืนยัน
               </button>
               <button 
                 onClick={() => setShowConfirm(false)}
                 className="w-full bg-gray-200 text-gray-800 py-4 rounded-xl text-xl font-bold active:scale-95 touch-target"
               >
                 ❌ ยกเลิก
               </button>
             </div>
          </div>
        </div>
      )}
    </>
  );
}
