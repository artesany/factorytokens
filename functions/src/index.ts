import { onCall, HttpsError } from 'firebase-functions/v2/https';
import * as admin from 'firebase-admin';

admin.initializeApp();

interface TransactionData {
  walletAddress: string;
  action: string;
  amount?: number;
  currency?: string;
  network?: string;
  userType?: 'basic' | 'subAdmin' | 'admin';
  ip?: string;
}

// Función para registrar transacciones y bloquear IPs
export const registerTransaction = onCall(async (data: any) => {
  const transactionData = data as TransactionData;

  console.log('✅ registerTransaction llamada con datos:', transactionData); // 🔹 log inicial

  if (!transactionData.walletAddress || !transactionData.action) {
    console.error('❌ Faltan parámetros obligatorios');
    throw new HttpsError('invalid-argument', 'Faltan parámetros obligatorios');
  }

  const ip = transactionData.ip || 'unknown';

  // Lista de IPs bloqueadas
  const blockedIps = ['123.45.67.89', '111.222.333.444'];
  if (blockedIps.includes(ip)) {
    console.warn('⚠️ IP bloqueada:', ip);
    throw new HttpsError('permission-denied', 'IP bloqueada');
  }

  const txData = {
    walletAddress: transactionData.walletAddress,
    ipAddress: ip,
    action: transactionData.action,
    amount: transactionData.amount || null,
    currency: transactionData.currency || null,
    network: transactionData.network || null,
    userType: transactionData.userType || 'basic',
    timestamp: admin.firestore.FieldValue.serverTimestamp()
  };

  console.log('📄 Datos que se van a guardar en Firestore:', txData);

  await admin.firestore().collection('transactions').add(txData);

  console.log('✅ Transacción registrada correctamente');

  return { success: true, message: 'Transacción registrada' };
});
