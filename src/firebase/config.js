import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyA8eK43zWuCAlY9qOOflYqU7kyCiAi24aU',
  authDomain: 'reportes-incidentes-c5618.firebaseapp.com',
  projectId: 'reportes-incidentes-c5618',
  storageBucket: 'reportes-incidentes-c5618.firebasestorage.app',
  messagingSenderId: '724217311134',
  appId: '1:724217311134:web:296ac262bd4768124d708f',
}

const app = initializeApp(firebaseConfig)

// Instancia exportada de Firestore para consultas y escritura en colecciones
export const db = getFirestore(app)
