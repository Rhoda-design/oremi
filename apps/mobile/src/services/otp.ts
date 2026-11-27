// Mock OTP provider for development. Real provider (Termii via Supabase Send SMS hook) is a later piece.
export interface OtpProvider {
  request(phone: string): Promise<{ ok: boolean }>;
  verify(phone: string, code: string): Promise<{ ok: boolean }>;
}

export const DEV_CODE = '000000';

export const mockOtp: OtpProvider = {
  request: async (phone) => ({ ok: phone.replace(/\D/g, '').length >= 10 }),
  verify: async (_phone, code) => ({ ok: code === DEV_CODE }),
};
