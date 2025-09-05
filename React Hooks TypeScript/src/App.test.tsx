import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

describe('React component communication using context', () => {
  test('renders header', () => {
    render(<App />);
    expect(
      screen.getByText('React component communication using context')
    ).toBeInTheDocument();
  });

  test('renders employee info', () => {
    render(<App />);
    expect(screen.getByText('Employee Info')).toBeInTheDocument();
    expect(screen.getByText('ID: EMP101')).toBeInTheDocument();
    expect(screen.getByText('Name: John Doe')).toBeInTheDocument();
    expect(screen.getByText('Location: New York')).toBeInTheDocument();
    expect(screen.getByText('Total Salary: 70000')).toBeInTheDocument();
  });

  test('updates employee ID from App controls', () => {
    render(<App />);
    fireEvent.click(screen.getByText('Change ID'));
    expect(screen.getByText('ID: EMP202')).toBeInTheDocument();
  });

  test('updates employee name from App controls', () => {
    render(<App />);
    fireEvent.click(screen.getByText('Change Name'));
    expect(screen.getByText('Name: Jane Smith')).toBeInTheDocument();
  });

  test('updates salary from Salary component', () => {
    render(<App />);

    // Change HRA, Basic, Special inputs
    fireEvent.change(screen.getByLabelText('HRA:'), {
      target: { value: '20000' },
    });
    fireEvent.change(screen.getByLabelText('Basic Salary:'), {
      target: { value: '60000' },
    });
    fireEvent.change(screen.getByLabelText('Special Allowance:'), {
      target: { value: '15000' },
    });

    // Click Update Salary
    fireEvent.click(screen.getByText('Update Salary'));

    // Verify total salary is updated
    expect(screen.getByText('Total Salary: 95000')).toBeInTheDocument();
  });
});
