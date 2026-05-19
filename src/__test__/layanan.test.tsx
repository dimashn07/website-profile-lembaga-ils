import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import LayananPage from '@/app/layanan/page';

describe('LayananPage', () => {
  it('renders Nama input title', () => {
    render(<LayananPage />);
    const inputElement = screen.getByLabelText('Nama');
    expect(inputElement).toBeInTheDocument();
  });

  it('renders Jenis Kelamin input title', () => {
    render(<LayananPage />);
    const inputElement = screen.getByLabelText('Jenis Kelamin');
    expect(inputElement).toBeInTheDocument();
  });

  it('renders Email input title', () => {
    render(<LayananPage />);
    const inputElement = screen.getByLabelText('Email');
    expect(inputElement).toBeInTheDocument();
  });

  it('renders No. Whatsapp input title', () => {
    render(<LayananPage />);
    const inputElement = screen.getByLabelText('No. Whatsapp');
    expect(inputElement).toBeInTheDocument();
  });

  it('renders Kabupaten/Kota input title', () => {
    render(<LayananPage />);
    const inputElement = screen.getByLabelText('Kabupaten/Kota');
    expect(inputElement).toBeInTheDocument();
  });

  it('renders Puskesmas Terdekat input title', () => {
    render(<LayananPage />);
    const inputElement = screen.getByLabelText('Puskesmas Terdekat');
    expect(inputElement).toBeInTheDocument();
  });

  it('renders Jenis Layanan input title', () => {
    render(<LayananPage />);
    const inputElement = screen.getByLabelText('Jenis Layanan');
    expect(inputElement).toBeInTheDocument();
  });

  it('renders Keterangan input title', () => {
    render(<LayananPage />);
    const inputElement = screen.getByLabelText('Keterangan');
    expect(inputElement).toBeInTheDocument();
  });
});
