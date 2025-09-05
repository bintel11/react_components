import React, { Component } from 'react';
import { Department } from './types'; // ✅ import type

interface DepartmentProps {
  department: Department;
}

class DepartmentInfo extends Component<DepartmentProps> {
  render() {
    const { department } = this.props;

    return (
      <div className='mt-3 p-3 border rounded-lg bg-gray-50'>
        <h3 className='font-semibold text-lg'>Department Info</h3>
        <p>
          <span className='font-medium'>Department ID:</span>{' '}
          {department.departId}
        </p>
        <p>
          <span className='font-medium'>Department Head:</span>{' '}
          {department.departHead}
        </p>
      </div>
    );
  }
}

export default DepartmentInfo;
