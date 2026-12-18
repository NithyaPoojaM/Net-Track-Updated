import {initializeApp} from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js';
import {getAuth,signInAnonymously} from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js';
import {getFirestore,collection,addDoc,onSnapshot,query,orderBy,limit} from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js';
export async function connect(config,receive,error){const app=initializeApp(config),auth=getAuth(app);await signInAnonymously(auth);const col=collection(getFirestore(app),'reports');onSnapshot(query(col,orderBy('createdAt','desc'),limit(200)),s=>receive(s.docs.map(d=>({...d.data(),id:d.id}))),error);return {add:r=>addDoc(col,{...r,uid:auth.currentUser.uid})}}
