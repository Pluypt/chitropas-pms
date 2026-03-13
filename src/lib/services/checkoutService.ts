import { supabase } from '../supabase/client';

export class CheckoutService {
  /**
   * ตรวจสอบยอดค้างชำระก่อน Check-out
   */
  static async validateBeforeCheckout(bookingId: string): Promise<{ canCheckout: boolean, balance: number, message?: string }> {
    const { data: booking, error } = await supabase
      .from('bookings')
      .select('total_amount, id')
      .eq('id', bookingId)
      .single();

    if (error || !booking) {
      throw new Error("ไม่พบข้อมูลการจอง");
    }

    // หายอดชำระแล้วทั้งหมดที่สถานะเป็น PAID
    const { data: payments } = await supabase
      .from('payments')
      .select('amount')
      .eq('booking_id', bookingId)
      .eq('status', 'PAID');

    const paidTotal = payments?.reduce((sum, p) => sum + Number(p.amount), 0) || 0;
    const balance = Number(booking.total_amount) - paidTotal;

    if (balance > 0) {
      return {
        canCheckout: false,
        balance,
        message: `ไม่สามารถเช็คเอาต์ได้ มียอดค้างชำระ ${balance.toLocaleString()} บาท กรุณาเก็บเงินให้ครบก่อน`
      };
    }

    return { canCheckout: true, balance: 0 };
  }

  /**
   * ดำเนินการ Check-out และเปลี่ยนสถานะห้อง
   */
  static async processCheckout(bookingId: string, roomId: string) {
    const { canCheckout, message } = await this.validateBeforeCheckout(bookingId);
    
    if (!canCheckout) {
      throw new Error(message);
    }

    // 1. Update Booking Status
    await supabase.from('bookings').update({ status: 'CHECKED_OUT' }).eq('id', bookingId);
    
    // 2. Update Room Status
    await supabase.from('rooms').update({ status: 'VACANT_DIRTY' }).eq('id', roomId);

    // 3. Create Cleaning Task automatically
    await supabase.from('tasks').insert({
      room_id: roomId,
      type: 'CLEANING',
      status: 'TODO',
      note: 'Auto generated after Check-out'
    });

    return true;
  }
}
