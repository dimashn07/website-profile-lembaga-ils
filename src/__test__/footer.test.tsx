import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Footer from '@/components/Footer';

jest.mock('@react-google-maps/api', () => ({
    LoadScript: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
    GoogleMap: ({ children }: { children: React.ReactNode }) => <div data-testid="google-map">{children}</div>,
    Marker: () => <div>Marker</div>,
    InfoWindow: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

describe('Footer Component', () => {
    test('renders footer text "bergerak bersama inisiatif lampung sehat"', () => {
        render(<Footer />);

        const footerTexts = screen.getAllByText(/bergerak bersama inisiatif lampung sehat/i);
        expect(footerTexts.length).toBeGreaterThan(0);
        footerTexts.forEach(text => expect(text).toBeInTheDocument());
    });

    test('displays Google Map', () => {
        render(<Footer />);

        expect(screen.getByTestId('google-map')).toBeInTheDocument();
    });

    test('displays Marker', () => {
        render(<Footer />);

        expect(screen.getByText('Marker')).toBeInTheDocument();
    });

    test('displays "Return to Marker" text', () => {
        render(<Footer />);

        expect(screen.getByText('Return to Marker')).toBeInTheDocument();
    });
});
