import { initializeApp, getApps } from "firebase/app"
import { initializeAuth } from "firebase/auth"
import { getFirestore } from "firebase/firestore"

// Firebase 設定
const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FB_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FB_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FB_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FB_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FB_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FB_APP_ID
}

// すでに初期化済みなら再初期化しない
const app = getApps()[0] ?? initializeApp(firebaseConfig)

// Auth 初期化（永続化なし）
const auth = initializeAuth(app)

export { auth }
export default app

export const db = getFirestore(app)

