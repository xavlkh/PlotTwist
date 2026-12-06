import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the Floorplan Studio heading', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', { name: /floorplan studio/i })
  ).toBeInTheDocument();
});

test('renders one assignment dropdown per active participant', () => {
  render(<App />);
  expect(screen.getAllByRole('combobox')).toHaveLength(4);
});
