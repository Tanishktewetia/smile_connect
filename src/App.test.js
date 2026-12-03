import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import CLINIC from './config/clinic';

const renderAt = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );

test('home page renders the hero headline and booking form', () => {
  renderAt('/');
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/modern care for every smile/i);
  expect(screen.getByRole('heading', { name: /book appointment/i })).toBeInTheDocument();
  expect(screen.getByLabelText(/your name/i)).toBeRequired();
});

test('no placeholder copy is left on the home page', () => {
  renderAt('/');
  expect(document.body.textContent).not.toMatch(/lorem ipsum/i);
  expect(document.body.textContent).not.toMatch(/dentalist/i);
});

test('footer shows the clinic name and shared phone number', () => {
  renderAt('/');
  const footer = screen.getByRole('contentinfo');
  expect(footer).toHaveTextContent(CLINIC.name);
  expect(footer).toHaveTextContent(CLINIC.phone.display);
});
