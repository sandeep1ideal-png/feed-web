import { render, screen } from '@testing-library/react';
import Hello from './Hello';

test('works', () => {
  render(<Hello />);
  expect(screen.getByText('Hello Next.js')).toBeInTheDocument();
});
