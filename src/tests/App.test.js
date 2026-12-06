import { fireEvent, render, screen } from '@testing-library/react';
import App from '../App';

test('renders the Floorplan Studio heading', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', { name: /floorplan studio/i })
  ).toBeInTheDocument();
});

test('renders one assignment dropdown per active participant', () => {
  render(<App />);
  expect(
    screen.getAllByRole('combobox', { name: /^booth for/i })
  ).toHaveLength(3);
});

test('marks the current view as active in the navbar', () => {
  render(<App />);

  expect(screen.getByRole('button', { name: 'Floorplan' })).toHaveAttribute(
    'aria-current',
    'page'
  );

  fireEvent.click(screen.getByRole('button', { name: 'Schedule Lookup' }));

  expect(
    screen.getByRole('button', { name: 'Schedule Lookup' })
  ).toHaveAttribute('aria-current', 'page');
  expect(screen.getByRole('button', { name: 'Floorplan' })).not.toHaveAttribute(
    'aria-current'
  );
});

test('switches the floor plan to the selected event', () => {
  render(<App />);

  fireEvent.change(screen.getByRole('combobox', { name: /active event/i }), {
    target: { value: 'event-book-convention' },
  });

  expect(
    screen.getByRole('combobox', { name: 'Booth for Indie Poetry Collective' })
  ).toBeInTheDocument();
  expect(
    screen.queryByRole('combobox', { name: 'Booth for Robotics Club' })
  ).not.toBeInTheDocument();
});
