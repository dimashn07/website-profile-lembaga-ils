import { collection, getDocs, addDoc, updateDoc, serverTimestamp, query, orderBy, runTransaction, limit } from "firebase/firestore";
import { db } from "@/app/firebaseConfig";

export async function addLayanan(nama, jenisKelamin, whatsapp, email, jenisLayanan, keterangan, kecamatan, puskesmas) {
    try {
        await runTransaction(db, async (transaction) => {
            const q = query(collection(db, 'layanan'), orderBy('urutan', 'desc'), limit(1));
            const querySnapshot = await getDocs(q);
            let lastUrutan = 0;

            if (!querySnapshot.empty) {
                const lastDoc = querySnapshot.docs[0];
                lastUrutan = lastDoc.data().urutan || 0;
            }

            const newUrutan = lastUrutan + 1;
            const docRef = await addDoc(collection(db, 'layanan'), {
                urutan: newUrutan,
                nama: nama,
                jenisKelamin: jenisKelamin,
                whatsapp: whatsapp,
                email: email,
                jenisLayanan: jenisLayanan,
                keterangan: keterangan,
                kecamatan: kecamatan,
                puskesmas: puskesmas,
                status: 'Belum Ditanggapi',
                author: '',
                timestamp: serverTimestamp(),
            });
            console.log('Pengaduan berhasil ditambahkan dengan ID: ', docRef.id);
        });
        return true;
    } catch (error) {
        console.error('ERROR: ', error);
        return false;
    }
}
