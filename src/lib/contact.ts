export const contactMessages = {
  success: 'Mesajın iletildi. En kısa sürede yanıtlayacağım.',
  error: 'Mesaj gönderilemedi. Bilgilerini kontrol edip yeniden deneyebilirsin.',
  network: 'Bağlantı kurulamadı. Biraz sonra yeniden deneyebilirsin.',
  rateLimit: 'Çok fazla gönderim denemesi yapıldı. Lütfen biraz sonra yeniden dene.',
};

export function formspreeEndpoint(value?: string): string | undefined {
  const id = value?.trim();
  return id && /^[A-Za-z0-9_-]+$/.test(id) ? `https://formspree.io/f/${id}` : undefined;
}

export async function submitContact(endpoint: string, body: FormData, fetcher: typeof fetch = fetch) {
  try {
    const response = await fetcher(endpoint, { method: 'POST', body, headers: { Accept: 'application/json' } });
    if (response.ok) return { ok: true, message: contactMessages.success };
    return { ok: false, message: response.status === 429 ? contactMessages.rateLimit : contactMessages.error };
  } catch {
    return { ok: false, message: contactMessages.network };
  }
}
