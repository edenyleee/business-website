import { useRef } from 'react';
import { Turnstile } from '@marsidev/react-turnstile';
import type { TurnstileInstance } from '@marsidev/react-turnstile';

export default function Widget({ onVerify }: { onVerify: (token: string | null) => void }) {
  const turnstileRef = useRef<TurnstileInstance | null>(null);

  const handleSuccess = async (token: string) => {
    const res = await fetch('http://localhost:5174/api/verify-turnstile', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ "cf-turnstile-response": token }),
    });

    const data = await res.json();
    if (data.success) {
      console.log("Turnstile verification succeeded");
      onVerify(token);
    } else {
      console.error("Turnstile verification failed", data);
      onVerify(null);
      turnstileRef.current?.reset();
    }
  };

  return (
    <div className="w-full">
      <Turnstile
        ref={turnstileRef}
        siteKey="0x4AAAAAABlO56CaZZ1H9lC2"
        onSuccess={handleSuccess}
        options={{
          theme: 'light',
          size: 'flexible',
        }}
        className="w-full"
      />
    </div>
  );
}
