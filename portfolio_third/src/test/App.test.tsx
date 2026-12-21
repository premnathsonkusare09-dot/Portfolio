import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '../App';

describe('Premnath M. Sonkusre Portfolio', () => {
  it('renders hero identity, portrait, and primary CTAs', async () => {
    render(<App />);

    await waitFor(() => {
      expect(screen.getAllByRole('link', { name: /Download Premnath M\. Sonkusre resume PDF/i }).length).toBeGreaterThan(0);
    });

    expect(
      screen.getByRole('heading', { level: 1, name: /Hi, I'm Premnath M\. Sonkusre/i }),
    ).toBeInTheDocument();

    const portrait = screen.getByAltText(/Portrait of Premnath M\. Sonkusre/i);
    expect(portrait).toHaveAttribute('src', '/images/profile.jpg');

    expect(screen.getByRole('link', { name: /Explore My Work/i })).toHaveAttribute(
      'href',
      '#projects',
    );
    expect(screen.getByRole('link', { name: /Let's Connect/i })).toHaveAttribute(
      'href',
      '#contact',
    );
  });

  it('renders core sections without inventing projects or achievements', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 2, name: /About Me/i })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /Technical Skills & Toolkit/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /Professional Experience/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /^Projects$/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /^Education$/i })).toBeInTheDocument();
    expect(screen.getByText(/No project repositories are available/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Bootcoding Pvt. Ltd./i).length).toBeGreaterThan(0);
    expect(screen.queryByRole('link', { name: 'Hackathons' })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Live Demo/i })).not.toBeInTheDocument();
    expect(screen.queryByText(/Havet AI/i)).not.toBeInTheDocument();
  });

  it('toggles between dark and light themes and updates document attributes', () => {
    render(<App />);
    const toggleBtn = screen.getByRole('button', { name: /Switch to light theme/i });
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');

    fireEvent.click(toggleBtn);
    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
    expect(
      screen.getByRole('button', { name: /Switch to dark theme/i }),
    ).toBeInTheDocument();
  });

  it('validates contact form fields and displays accessible error messages', () => {
    render(<App />);

    expect(screen.getByRole('form', { name: /Compose an Email Draft/i })).toBeInTheDocument();
    const submitButton = screen.getByRole('button', { name: /Open in Email Client/i });
    fireEvent.click(submitButton);

    expect(screen.getByText(/Please enter your name\./i)).toBeInTheDocument();
    expect(screen.getByText(/Please enter your email address\./i)).toBeInTheDocument();
    expect(screen.getByText(/Please enter a subject\./i)).toBeInTheDocument();
    expect(screen.getByText(/Please enter a message\./i)).toBeInTheDocument();
  });

  it('toggles mobile navigation drawer cleanly', () => {
    render(<App />);
    const menuButton = screen.getByRole('button', { name: /Open navigation menu/i });
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(menuButton);
    expect(menuButton).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('navigation', { name: 'Mobile' })).toBeInTheDocument();
  });
});
