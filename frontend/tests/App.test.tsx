import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from '../App';
import React from 'react';

describe('App Component', () => {
    it('renders the hero title', () => {
        render(<App />);
        const heroTitle = screen.getByText(/Mitra Produksi Garmen Terpercaya/i);
        expect(heroTitle).toBeDefined();
    });

    it('renders the services section', () => {
        render(<App />);
        const serviceTitle = screen.getByText(/Seragam Kerja/i);
        expect(serviceTitle).toBeDefined();
    });
});
