import { supabase } from '../supabase/client';

export type BookingInput = {
  checkInDate: string; // YYYY-MM-DD
  checkOutDate: string; // YYYY-MM-DD
  roomId: string;
  guests: number;
  customerId: string;
  pricePerNight: number;
};

export class BookingService {
  /**
   * ตรวจสอบว่าห้องว่างในช่วงเวลาที่กำหนดหรือไม่ (กันการจองซ้อน)
   */
  static async checkRoomAvailability(roomId: string, checkIn: string, checkOut: string): Promise<boolean> {
    // 1. Validate basic dates
    if (new Date(checkOut) <= new Date(checkIn)) {
      throw new Error("วันที่เช็คเอาต์ต้องอยู่หลังวันที่เช็คอิน");
    }

    // 2. Query against overlapping bookings
    // เงื่อนไขทับซ้อน: (Existing_CheckIn < New_CheckOut) AND (Existing_CheckOut > New_CheckIn)
    const { data: overlappingBookings, error } = await supabase
      .from('bookings')
      .select('id, status')
      .eq('room_id', roomId)
      .neq('status', 'CANCELLED')
      .neq('status', 'CHECKED_OUT')
      .lt('check_in_date', checkOut)
      .gt('check_out_date', checkIn);

    if (error) {
      console.error("Error checking availability:", error);
      throw new Error("ไม่สามารถเชื่อมต่อฐานข้อมูลได้");
    }

    return overlappingBookings.length === 0;
  }

  /**
   * สร้างการจองใหม่ (ถ้าว่าง)
   */
  static async createBooking(input: BookingInput) {
    const isAvailable = await this.checkRoomAvailability(input.roomId, input.checkInDate, input.checkOutDate);
    
    if (!isAvailable) {
      throw new Error("ห้องพักไม่ว่างในช่วงเวลาที่คุณเลือก (มีการจองซ้อน)");
    }

    const { data, error } = await supabase
      .from('bookings')
      .insert({
        room_id: input.roomId,
        customer_id: input.customerId,
        check_in_date: input.checkInDate,
        check_out_date: input.checkOutDate,
        guests: input.guests,
        price_per_night: input.pricePerNight,
        status: 'NEW'
      })
      .select()
      .single();

    if (error) {
      throw error;
    }

    return data;
  }
}
