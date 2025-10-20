'use client';

import { useState } from 'react';
import { auth } from '@/lib/firebase';
import {
  sendSignInLinkToEmail,
  isSignInWithEmailLink,
  signInWithEmailLink
} from 'firebase/auth';
import { useRouter } from 'next/navigation';

export default function AuthPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [emailSent, setEmailSent] = useState(false);
  const router = useRouter();

  const isUCNEmail = (email: string) => {
    return email.endsWith('@alumnos.ucn.cl');
  };

  const handleSendLink = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!isUCNEmail(email)) {
      setError('Debes usar tu correo institucional (@alumnos.ucn.cl)');
      return;
    }

    try {
      await sendSignInLinkToEmail(auth, email, {
        url: window.location.origin + '/verify',
        handleCodeInApp: true,
      });
      window.localStorage.setItem('emailForSignIn', email);
      setEmailSent(true);
    } catch (error: any) {
      setError('Error al enviar el correo: ' + error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md p-8">
        <h1 className="text-3xl font-bold text-center mb-8">UCNChat</h1>

        {!emailSent ? (
          <form onSubmit={handleSendLink} className="space-y-4">
            <div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu.correo@alumnos.ucn.cl"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {error && (
              <p className="text-red-500 text-sm">{error}</p>
            )}

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Iniciar sesión
            </button>
          </form>
        ) : (
          <div className="text-center">
            <p className="text-green-600 mb-4">
              ✓ Revisa tu correo institucional
            </p>
            <p className="text-sm text-gray-600">
              Hemos enviado un enlace de verificación a {email}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
