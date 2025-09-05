// src/types.ts

export type Department = {
  departId: string;
  departHead: string;
};

export type Employee = {
  id: string;
  name: string;
  role: string;
  email: string;
  department: Department;
};
