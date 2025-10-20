'use client';

import { useEffect, useState } from 'react';
import { auth, db } from '@/lib/firebase';
import { isSignInWithEmailLink, signInWithEmailLink } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';

export default function VerifyPage() {
  const [status, setStatus] = useState('Verificando...');
  const router = useRouter();

  useEffect(() => {
    const verifyEmail = async () => {
      if (isSignInWithEmailLink(auth, window.location.href)) {
        let email = window.localStorage.getItem('emailForSignIn');

        if (!email) {
          email = window.prompt('Por favor ingresa tu correo institucional');
        }

        if (email) {
          try {
            const result = await signInWithEmailLink(auth, email, window.location.href);
            window.localStorage.removeItem('emailForSignIn');

            // Check if user has a username
            const userDoc = await getDoc(doc(db, 'users', result.user.uid));

            if (userDoc.exists() && userDoc.data().username) {
              router.push('/chat');
            } else {
              router.push('/setup');
            }
          } catch (error: any) {
            setStatus('Error: ' + error.message);
          }
        }
      } else {
        setStatus('Enlace inválido');
      }
    };

    verifyEmail();
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <p className="text-lg">{status}</p>
      </div>
    </div>
  );
}
