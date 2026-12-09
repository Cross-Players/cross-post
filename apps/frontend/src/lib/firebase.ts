import { FirebaseApp, getApp, getApps, initializeApp } from 'firebase/app';
import { Auth, getAuth } from 'firebase/auth';

export interface FirebaseClientConfig {
  apiKey?: string;
  authDomain?: string;
  projectId?: string;
  storageBucket?: string;
  messagingSenderId?: string;
  appId?: string;
}

function resolveFirebaseConfig(override?: FirebaseClientConfig) {
  return {
    apiKey: override?.apiKey || process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain:
      override?.authDomain || process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId:
      override?.projectId || process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket:
      override?.storageBucket ||
      process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId:
      override?.messagingSenderId ||
      process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: override?.appId || process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  };
}

export function isFirebaseAuthEnabled(override?: FirebaseClientConfig): boolean {
  const cfg = resolveFirebaseConfig(override);
  return Boolean(cfg.apiKey && cfg.projectId);
}

export function getFirebaseApp(override?: FirebaseClientConfig): FirebaseApp {
  return getApps().length
    ? getApp()
    : initializeApp(resolveFirebaseConfig(override));
}

export function getFirebaseAuth(override?: FirebaseClientConfig): Auth {
  return getAuth(getFirebaseApp(override));
}
