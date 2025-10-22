# UCNChat

Chat anónimo para estudiantes de la Universidad Católica del Norte.

## Configuración

### 1. Configurar Firebase

1. Crea un proyecto en [Firebase Console](https://console.firebase.google.com/)
2. Habilita **Authentication** → **Sign-in method** → **Google**
   - Configura un nombre público para el proyecto
   - Configura un correo de soporte
3. Crea una base de datos **Firestore** en modo de prueba
4. En **Project Settings** → **General** → **Your apps**, crea una Web app
5. Copia las credenciales de configuración

### 2. Variables de entorno

Edita el archivo `.env.local` con tus credenciales de Firebase:

```
NEXT_PUBLIC_FIREBASE_API_KEY=tu-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=tu-auth-domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=tu-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=tu-storage-bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=tu-messaging-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=tu-app-id
```

### 3. Reglas de Firestore

En Firebase Console, configura estas reglas de seguridad para Firestore:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth.uid == userId;
    }

    match /messages/{messageId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null
        && request.resource.data.username is string
        && request.resource.data.text is string
        && request.resource.data.text.size() <= 500;
    }
  }
}
```

### 4. Configurar dominio autorizado

En Firebase Console → Authentication → Settings → Authorized domains, añade tu dominio de Vercel.

### 5. Desarrollo local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

### 6. Deploy en Vercel

1. Instala Vercel CLI: `npm i -g vercel`
2. Ejecuta: `vercel`
3. Añade las variables de entorno en el dashboard de Vercel
4. Actualiza el dominio autorizado en Firebase

## Características

- Autenticación con Google (solo correos @alumnos.ucn.cl)
- Nombres de usuario personalizables
- Chat global en tiempo real
- Interfaz moderna y minimalista
- Responsive design
- Mensajes con límite de 500 caracteres

## Tecnologías

- Next.js 15
- Firebase (Auth + Firestore)
- TypeScript
- Tailwind CSS
- Vercel
