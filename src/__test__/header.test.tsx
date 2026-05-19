import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Header from '@/components/Header';
import { usePathname } from 'next/navigation';

jest.mock('next/navigation', () => ({
  usePathname: jest.fn(),
}));

describe('Header component', () => {

  it('renders correctly', () => {
    const { container } = render(<Header />);
    expect(container).toMatchSnapshot();
  });

  it('toggles navbar when button is clicked', () => {
    render(<Header />);
    const toggleButton = screen.getByLabelText('Mobile Menu');
    fireEvent.click(toggleButton);
    expect(screen.getByRole('navigation')).toHaveClass('opacity-100');
  });

  it('activates sticky header on scroll', () => {
    render(<Header />);
    fireEvent.scroll(window, { target: { scrollY: 100 } });
    expect(screen.getByRole('banner')).toHaveClass('fixed');
  });

  it('handles Tentang Kami submenu toggle', () => {
    render(<Header />);
    const tentangKamiMenu = screen.getByText('Tentang Kami');
    fireEvent.click(tentangKamiMenu);

    // Check if submenu items are visible
    expect(screen.getByText('Visi & Misi')).toBeVisible();
    expect(screen.getByText('Sejarah')).toBeVisible();
    expect(screen.getByText('Struktur Organisasi')).toBeVisible();
  });

  it('handles Pelaksana submenu toggle', () => {
    render(<Header />);
    const tentangKamiMenu = screen.getByText('Pelaksana');
    fireEvent.click(tentangKamiMenu);

    // Check if submenu items are visible
    expect(screen.getByText('Sebaran Wilayah')).toBeVisible();
    expect(screen.getByText('Kerja Sama')).toBeVisible();
  });

  it('handles Berita submenu toggle', () => {
    render(<Header />);
    const tentangKamiMenu = screen.getByText('Berita');
    fireEvent.click(tentangKamiMenu);

    // Check if submenu items are visible
    expect(screen.getByText('Eliminasi TB')).toBeVisible();
    expect(screen.getByText('UMKM')).toBeVisible();
    expect(screen.getByText('Layanan Kesehatan Publik')).toBeVisible();
  });

  it('finds the donation button', () => {
    render(<Header />);

    const donationButton = screen.getByText('Donasi');
    fireEvent.click(donationButton);
  });

  it('matches pathnames to highlight current menu item', () => {
    usePathname.mockReturnValue('/');
    render(<Header />);
    expect(screen.getByText('Beranda')).toHaveClass('text-primary');
  });
});
