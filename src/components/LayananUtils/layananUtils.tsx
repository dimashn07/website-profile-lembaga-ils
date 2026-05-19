import { useState } from "react";
import { useRouter } from "next/navigation";
import { addLayanan } from "@/controller/layanan";
import { sendLayananForm } from "lib/api";

export const useLayananPage = () => {
  const [nama, setNama] = useState('');
  const [jenisKelamin, setJenisKelamin] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [jenisLayanan, setJenisLayanan] = useState('');
  const [kabupaten, setKabupaten] = useState('');
  const [puskesmas, setPuskesmas] = useState('');
  const [keterangan, setKeterangan] = useState('');

  const [showPopup, setShowPopup] = useState(false);

  const router = useRouter();

  const handleSimpanClick = async (e) => {
    e.preventDefault();
    const added = await addLayanan(nama, jenisKelamin, whatsapp, email, jenisLayanan, kabupaten, puskesmas, keterangan);
    if (added) {
      setNama('');
      setJenisKelamin('');
      setWhatsapp('');
      setEmail('');
      setJenisLayanan('');
      setKabupaten('');
      setPuskesmas('');
      setKeterangan('');

      setShowPopup(true);
    }
    await sendLayananForm({nama, jenisKelamin, whatsapp, email, jenisLayanan, kabupaten, puskesmas, keterangan});
  };

  const handleClosePopup = () => {
    setShowPopup(false);
    router.push('../');
  };

  return {
    nama, setNama,
    jenisKelamin, setJenisKelamin,
    email, setEmail,
    whatsapp, setWhatsapp,
    jenisLayanan, setJenisLayanan,
    kabupaten, setKabupaten,
    puskesmas, setPuskesmas,
    keterangan, setKeterangan,
    showPopup, setShowPopup,
    handleSimpanClick,
    handleClosePopup
  };
};