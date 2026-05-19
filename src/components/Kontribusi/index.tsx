import React from 'react';
import CardSlider from './cardSlider';
import './index.css';
import SectionTitle from "../Common/SectionTitle";

const Kontribusi = () => {
  return (
    <section className="py-16 md:py-20 lg:py-28">
      <div className="container mx-auto px-4">
        <SectionTitle
          title="Kontribusi"
          paragraph="Berikut Capaian Kontribusi Lembaga Inisiatif Lampung Sehat dalam Penemuan dan Pendampingan Pasien TB di Provinsi Lampung:"
          center
        />
        <div className="mx-auto" style={{ maxWidth: '800px' }}>
          <CardSlider />
        </div>
      </div>
    </section>
  );
};

export default Kontribusi;
