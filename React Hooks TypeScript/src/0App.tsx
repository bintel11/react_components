import React from 'react';

// Employee type
type Employee = {
  id: string;
  name: string;
  department: Department; // 👈 employee has a department object now
  role: string;
  email: string;
};

// Department type
type Department = {
  departId: string;
  departHead: string;
};

// Department Component
interface DepartmentProps {
  department: Department;
}

const DepartmentInfo: React.FC<DepartmentProps> = ({ department }) => {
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
};

// Employee Component
interface DisplayEmployeeInfoProps {
  employee?: Employee;
}

const DisplayEmployeeInfo: React.FC<DisplayEmployeeInfoProps> = ({
  employee,
}) => {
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

      {/* ✅ Using DepartmentInfo component here */}
      <DepartmentInfo department={employee.department} />
    </div>
  );
};

// Example usage
export default function App() {
  const sampleEmployee: Employee = {
    id: 'EMP123',
    name: 'Jane Doe',
    role: 'Frontend Developer',
    email: 'jane.doe@example.com',
    department: {
      departId: 'D001',
      departHead: 'John Smith',
    },
  };

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-100'>
      <DisplayEmployeeInfo employee={sampleEmployee} />
    </div>
  );
}
