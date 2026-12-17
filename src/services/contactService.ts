import type { EnquiryPayload, EnquiryResponse } from '../types';

export async function submitEnquiry(payload: EnquiryPayload): Promise<EnquiryResponse> {
  await new Promise((resolve) => setTimeout(resolve, 220));
  const id = `ENQ-DEMO-${Math.floor(100000 + Math.random() * 900000)}`;
  return {
    id,
    createdAt: new Date().toISOString(),
    payload,
  };
}
