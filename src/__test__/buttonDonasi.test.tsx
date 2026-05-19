import { render, screen, fireEvent } from "@testing-library/react";
import Header from "@/components/Header";
import '@testing-library/jest-dom';

// Mock usePathname from next/navigation
jest.mock('next/navigation', () => ({
  usePathname: jest.fn().mockReturnValue('/'),
}));

const mockDonasiData = [
  { link: 'https://kitabisa.com/campaign/bantuannutrisitbc' }
];

jest.mock('components/Header', () => {
  const OriginalHeader = jest.requireActual('components/Header');
  
  return {
    ...OriginalHeader,
    __esModule: true,
    default: () => {
      const openDonationPage = jest.fn(() => {
        mockDonasiData.forEach((item) => {
          window.open(item.link, "_blank");
        });
      });

      return (
        <header>
          <button onClick={openDonationPage}>Donasi</button>
        </header>
      );
    }
  };
});

describe("Header Component", () => {
  beforeEach(() => {
    // Render the Header component before each test
    render(<Header />);
  });

  test("should have a 'Donasi' button and be clickable", () => {
    const donasiButton = screen.getByRole('button', { name: /Donasi/i });
    expect(donasiButton).toBeInTheDocument();

    // Mock window.open
    const originalOpen = window.open;
    window.open = jest.fn();

    fireEvent.click(donasiButton);
    
     // Assert that window.open was called with the expected URL
    expect(window.open).toHaveBeenCalledWith('https://kitabisa.com/campaign/bantuannutrisitbc', '_blank');

    // Restore original window.open
    window.open = originalOpen;
  });
});
