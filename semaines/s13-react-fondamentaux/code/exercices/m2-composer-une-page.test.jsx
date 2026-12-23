// Tests for m2-composer-une-page/ - run them with: npx vitest run m2-composer-une-page.test.jsx
import { describe, it, expect, vi, afterEach } from 'vitest';
import path from 'node:path';
import { render, screen, within } from '@testing-library/react';

const dir = path.resolve(process.env.EXERCISES_DIR ?? import.meta.dirname, 'm2-composer-une-page');
const { Header } = await import(/* @vite-ignore */ path.join(dir, 'Header.jsx'));
const { Footer } = await import(/* @vite-ignore */ path.join(dir, 'Footer.jsx'));
const { Page } = await import(/* @vite-ignore */ path.join(dir, 'Page.jsx'));

afterEach(() => {
  vi.useRealTimers();
});

describe('Header', () => {
  it('un <header> qui contient le logo puis la navigation', () => {
    render(<Header />);
    const header = screen.getByRole('banner');
    const logo = within(header).getByRole('link', { name: 'Musées de Bretagne' });
    const nav = within(header).getByRole('navigation', { name: 'Navigation principale' });
    expect(logo.compareDocumentPosition(nav) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });
});

describe('Footer', () => {
  it('l\'année est calculée, le nom vient de la prop siteName', () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date('2031-06-01'));
    render(<Footer siteName="Musées du Finistère" />);
    expect(within(screen.getByRole('contentinfo')).getByText('© 2031 Musées du Finistère')).toBeTruthy();
  });

  it('le lien vers les mentions légales', () => {
    render(<Footer siteName="Musées de Bretagne" />);
    expect(screen.getByRole('link', { name: 'Mentions légales' }).getAttribute('href')).toBe('/mentions-legales');
  });
});

describe('Page', () => {
  it('en-tête, contenu principal et pied de page, dans cet ordre', () => {
    const { container } = render(<Page title="Bienvenue">contenu</Page>);
    expect([...container.children].map((element) => element.tagName)).toEqual(['HEADER', 'MAIN', 'FOOTER']);
  });

  it('le titre reçu en prop, puis le contenu passé entre les balises', () => {
    render(
      <Page title="Les visites">
        <p>Trois visites cette semaine.</p>
      </Page>,
    );
    const main = screen.getByRole('main');
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(within(main).getByRole('heading', { level: 1 }).textContent).toBe('Les visites');
    expect(within(main).getByText('Trois visites cette semaine.')).toBeTruthy();
  });
});
