import React, { useRef } from 'react';
import SvgComponent from './Map';
import styles from './map.module.css'
import SectionTitle from "../Common/SectionTitle";

const LampungMap = () => {
  const lampungMapRef = useRef(null);

  return (
    <section className="bg-gray-light dark:bg-bg-color-dark py-16 md:py-20 lg:py-28">
      <div className="container px-4">
        <SectionTitle
          title="Sebaran Wilayah"
          paragraph="Sebaran Wilayah dari Inisiatif Lampung Sehat"
          center
        />
        <div className={styles.mapContainer}>
          <SvgComponent />
          <div className={styles.cityDescription}>
            <p className={`${styles.cityName} ${styles.KotaBandarLampung}`}>Kota Bandar Lampung</p>
            <p className={`${styles.cityName} ${styles.KabLamTim}`}>Kabupaten Lampung Timur</p>
            <p className={`${styles.cityName} ${styles.KabLamTeng}`}>Kabupaten Lampung Tengah</p>
            <p className={`${styles.cityName} ${styles.KabLamSel}`}>Kabupaten Lampung Selatan</p>
            <p className={`${styles.cityName} ${styles.KabLamTara}`}>Kabupaten Lampung Utara</p>
            <p className={`${styles.cityName} ${styles.KabPes}`}>Kabupaten Pesawaran</p>
            <p className={`${styles.cityName} ${styles.KabTubaba}`}>Kabupaten Tulang Bawang Barat</p>
            <p className={`${styles.cityName} ${styles.KabPring}`}>Kabupaten Pringsewu</p>
            <p className={`${styles.cityName} ${styles.KabTang}`}>Kabupaten Tanggamus</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LampungMap;
