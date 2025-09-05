import React, { Component } from 'react';
import DepartmentInfo from './DepartmentInfo';
import { Employee } from './types'; // ✅ import type

interface DisplayEmployeeInfoProps {
  employee?: Employee;
}

class DisplayEmployeeInfo extends Component<DisplayEmployeeInfoProps> {
  render() {
    const { employee } = this.props;

    if (!employee) {
      return (
        <div className='p-4 text-gray-600 border rounded-lg shadow-md'>
          No employee data available.
        </div>
      );
    }

    return (
      <div className='max-w-sm p-6 bg-white rounded-2xl shadow-lg border'>
        <h2 className='text-xl font-bold mb-2'>{employee.name}</h2>
        <p>
          <span className='font-semibold'>ID:</span> {employee.id}
        </p>
        <p>
          <span className='font-semibold'>Role:</span> {employee.role}
        </p>
        <p>
          <span className='font-semibold'>Email:</span> {employee.email}
        </p>

        {/* ✅ Use DepartmentInfo */}
        <DepartmentInfo department={employee.department} />
      </div>
    );
  }
}

export default DisplayEmployeeInfo;
