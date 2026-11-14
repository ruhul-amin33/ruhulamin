import cfg from './firebase-config.js';
const V = '10.14.1';
window.fbSave = async d => {
  if (!cfg.projectId) throw new Error('Firebase not configured');
  const { initializeApp } = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`);
  const { getFirestore, collection, addDoc, serverTimestamp } = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`);
  const db = getFirestore(initializeApp(cfg));
  await addDoc(collection(db, 'messages'), { name: d.name.slice(0, 100), email: d.email.slice(0, 150), message: d.message.slice(0, 3000), createdAt: serverTimestamp() });
};
