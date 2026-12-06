import { fireEvent, render, screen } from '@testing-library/react';
import SpaceRequestForm from '../components/SpaceRequestForm';
import { mockEvents } from '../data/mockEvents';

const event = mockEvents[0];

function renderForm(overrides) {
  const props = {
    activeEvent: event,
    existingBookings: [],
    onAddBooking: function () {},
    onNavigateToStudio: function () {},
    ...overrides,
  };

  render(<SpaceRequestForm {...props} />);
}

test('shows required-field errors on an empty submit', () => {
  renderForm();

  fireEvent.click(screen.getByRole('button', { name: /submit request/i }));

  expect(screen.getByText('Booking title is required.')).toBeInTheDocument();
  expect(screen.getByText('Category is required.')).toBeInTheDocument();
});

test('submits a new booking with requires, not requirements', () => {
  const onAddBooking = jest.fn();
  renderForm({ onAddBooking });

  fireEvent.change(screen.getByLabelText('Booking title'), {
    target: { value: 'Chess Club' },
  });
  fireEvent.change(screen.getByLabelText('Category'), {
    target: { value: 'CCA' },
  });
  fireEvent.change(screen.getByLabelText('End Hour'), {
    target: { value: '10' },
  });
  fireEvent.click(screen.getByRole('button', { name: /submit request/i }));

  expect(onAddBooking).toHaveBeenCalledWith(
    expect.objectContaining({
      eventId: event.id,
      title: 'Chess Club',
      requires: [],
    })
  );
});
