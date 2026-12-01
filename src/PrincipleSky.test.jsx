import { render, screen, act, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import App from './App.jsx';
import { PRINCIPLES } from './principles.js';
import { HIGHLIGHT_MS } from './PrincipleSky.jsx';

// Read the canonical titles independently of the app's parser.
const markdown = readFileSync(resolve(__dirname, '../context/ide-principles.md'), 'utf8');
const canonicalTitles = [...markdown.matchAll(/^\d+\.\s+\*\*(.+?)\*\*/gm)].map((m) => m[1]);
const css = readFileSync(resolve(__dirname, 'App.css'), 'utf8');

afterEach(() => vi.useRealTimers());

describe('Intent-Driven Engineering globe', () => {
  it('shows "Intent-Driven Engineering" on the globe', () => {
    render(<App />);
    const globe = screen.getByTestId('globe');
    expect(globe).toHaveTextContent('Intent-Driven Engineering');
    expect(globe.querySelector('textPath')).toHaveTextContent('Intent-Driven Engineering');
  });

  it('keeps the globe and the "Hello, World" heading', () => {
    render(<App />);
    expect(screen.getByRole('img', { name: /globe/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Hello, World' })).toBeInTheDocument();
  });
});

describe('principle sky', () => {
  it('has exactly the 23 canonical principles, word for word', () => {
    expect(canonicalTitles).toHaveLength(23);
    expect(PRINCIPLES.map((p) => p.title)).toEqual(canonicalTitles);
    PRINCIPLES.forEach((p) => expect(p.explanation.length).toBeGreaterThan(0));
  });

  it('renders every principle title as a star on the page', () => {
    render(<App />);
    const stars = screen.getAllByRole('button');
    expect(stars).toHaveLength(23);
    canonicalTitles.forEach((title) => {
      expect(screen.getByRole('button', { name: title })).toBeInTheDocument();
    });
  });

  it('highlights one star at a time and moves on over time', () => {
    vi.useFakeTimers();
    render(<App />);
    const caption = screen.getByTestId('caption-title');
    expect(caption).toHaveTextContent(canonicalTitles[0]);
    expect(document.querySelectorAll('.star.is-active')).toHaveLength(1);

    act(() => vi.advanceTimersByTime(HIGHLIGHT_MS));
    expect(caption).toHaveTextContent(canonicalTitles[1]);
    expect(document.querySelectorAll('.star.is-active')).toHaveLength(1);
  });

  it('shows a principle and its explanation on hover or focus', () => {
    render(<App />);
    const p = PRINCIPLES[12];
    const star = screen.getByRole('button', { name: p.title });
    fireEvent.focus(star);
    expect(screen.getByTestId('caption-title')).toHaveTextContent(p.title);
    const detail = screen.getByText(p.explanation);
    expect(detail).toHaveClass('is-shown');
    fireEvent.blur(star);
    expect(detail).not.toHaveClass('is-shown');
  });

  it('drifts the sky slowly and stops it for reduced motion', () => {
    expect(css).toMatch(/\.sky\s*{[^}]*animation:\s*drift/);
    const reduced = css.match(/@media \(prefers-reduced-motion: reduce\)\s*{([\s\S]*?)}\s*$/);
    expect(reduced[1]).toMatch(/\.sky[^{]*{\s*animation:\s*none/);
  });
});
