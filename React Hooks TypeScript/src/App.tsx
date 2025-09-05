import React, { Component, createRef } from "react";

/* 
----------------------------------------------
1. Create Context (Shared Data Layer)
----------------------------------------------
- Context is like a global store for your component tree.
- Instead of passing props manually through each level,
  any component can "consume" this context.
*/

interface EmployeeContextType {
  id: string;
  name: string;
  location: string;
  hra: number;
  basicSalary: number;
  specialAllowance: number;
  totalSalary: number;
  updateSalary: (hra: number, basic: number, special: number) => void; // method shared
}

const EmployeeContext = React.createContext<EmployeeContextType | null>(null);

/* 
----------------------------------------------
2. Salary Component (Grandchild)
----------------------------------------------
- Consumes context to READ salary values
- Updates salary by calling `updateSalary` function from context
- Communicates upward to App (parent) indirectly through context
*/
class Salary extends Component {
  hraRef = createRef<HTMLInputElement>();
  basicRef = createRef<HTMLInputElement>();
  specialRef = createRef<HTMLInputElement>();

  // Attach this component to the EmployeeContext
  static contextType = EmployeeContext;
  context!: React.ContextType<typeof EmployeeContext>;

  // Called when "Update Salary" button is clicked
  updateSalary = () => {
    const hra = Number(this.hraRef.current?.value || 0);
    const basic = Number(this.basicRef.current?.value || 0);
    const special = Number(this.specialRef.current?.value || 0);

    // Call the shared updateSalary function from context
    this.context?.updateSalary(hra, basic, special);
  };

  render() {
    const ctx = this.context;
    if (!ctx) return null;

    return (
      <div style={{ marginTop: "16px", padding: "12px", border: "1px solid gray" }}>
        <h3>Salary Details (via Context)</h3>

        <div>
          <label>HRA: </label>
          <input type="number" defaultValue={ctx.hra} ref={this.hraRef} />
        </div>

        <div>
          <label>Basic Salary: </label>
          <input type="number" defaultValue={ctx.basicSalary} ref={this.basicRef} />
        </div>

        <div>
          <label>Special Allowance: </label>
          <input type="number" defaultValue={ctx.specialAllowance} ref={this.specialRef} />
        </div>

        <button onClick={this.updateSalary} style={{ marginTop: "10px" }}>
          Update Salary
        </button>
      </div>
    );
  }
}

/* 
----------------------------------------------
3. Employee Component (Child)
----------------------------------------------
- Consumes context to READ employee info (id, name, location, total salary)
- Renders Salary (grandchild)
- Does not need to pass props because Salary also consumes context
*/
class Employee extends Component {
  static contextType = EmployeeContext;
  context!: React.ContextType<typeof EmployeeContext>;

  render() {
    const ctx = this.context;
    if (!ctx) return null;

    return (
      <div style={{ border: "1px solid black", padding: "20px", width: "320px" }}>
        <h2>Employee Info</h2>
        <p>ID: {ctx.id}</p>
        <p>Name: {ctx.name}</p>
        <p>Location: {ctx.location}</p>
        <p>
          <strong>Total Salary: {ctx.totalSalary}</strong>
        </p>

        {/* Salary component also uses same context */}
        <Salary />
      </div>
    );
  }
}

/* 
----------------------------------------------
4. App Component (Parent)
----------------------------------------------
- Maintains the state (single source of truth)
- Wraps children with <EmployeeContext.Provider>
- Provides both DATA (id, salary, etc.) and METHODS (updateSalary)
- Any change here flows automatically to Employee & Salary
*/
interface AppState {
  id: string;
  name: string;
  location: string;
  hra: number;
  basicSalary: number;
  specialAllowance: number;
  totalSalary: number;
}

export default class App extends Component<{}, AppState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      id: "EMP101",
      name: "John Doe",
      location: "New York",
      hra: 10000,
      basicSalary: 50000,
      specialAllowance: 10000,
      totalSalary: 70000,
    };
  }

  // Updates salary in the state (triggered from Salary component via context)
  updateSalary = (hra: number, basic: number, special: number) => {
    this.setState({
      hra,
      basicSalary: basic,
      specialAllowance: special,
      totalSalary: hra + basic + special,
    });
  };

    render() {
    return (
      // Provide context to all children
      <EmployeeContext.Provider
        value={{
          id: this.state.id,
          name: this.state.name,
          location: this.state.location,
          hra: this.state.hra,
          basicSalary: this.state.basicSalary,
          specialAllowance: this.state.specialAllowance,
          totalSalary: this.state.totalSalary,
          updateSalary: this.updateSalary,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: "40px" }}>
          
          {/* 🔹 HEADER ADDED HERE */}
          <h1 style={{ marginBottom: "20px", color: "darkblue" }}>
            React component communication using context
          </h1>

          {/* Parent controls to update employee info */}
          <div style={{ marginBottom: "20px", border: "1px solid gray", padding: "10px" }}>
            <h3>Update Employee Info (from App)</h3>
            <button onClick={() => this.setState({ id: "EMP202" })}>Change ID</button>
            <button onClick={() => this.setState({ name: "Jane Smith" })} style={{ marginLeft: "10px" }}>
              Change Name
            </button>
            <button onClick={() => this.setState({ location: "London" })} style={{ marginLeft: "10px" }}>
              Change Location
            </button>
          </div>

          {/* Employee consumes context */}
          <Employee />
        </div>
      </EmployeeContext.Provider>
    );
  }
}




/*
import React, { Component, createRef } from "react";

// ------------------- Salary Component -------------------
interface SalaryProps {
  hra: number;
  basicSalary: number;
  specialAllowance: number;
  onSalaryChanged: (totalSalary: number) => void;
}

class Salary extends Component<SalaryProps> {
  hraRef = createRef<HTMLInputElement>();
  basicRef = createRef<HTMLInputElement>();
  specialRef = createRef<HTMLInputElement>();

  updateSalary = () => {
    const hra = Number(this.hraRef.current?.value || 0);
    const basicSalary = Number(this.basicRef.current?.value || 0);
    const specialAllowance = Number(this.specialRef.current?.value || 0);
    const totalSalary = hra + basicSalary + specialAllowance;

    // ✅ Notify parent with total only
    this.props.onSalaryChanged(totalSalary);
  };

  render() {
    return (
      <div className="mt-3 p-3 border rounded bg-gray-50">
        <h3 className="font-semibold text-lg mb-3">Salary Details</h3>

        <div className="mb-3">
          <label className="block mb-1">HRA:</label>
          <input
            type="number"
            defaultValue={this.props.hra}
            ref={this.hraRef}
            className="w-full border p-2 rounded"
          />
        </div>

        <div className="mb-3">
          <label className="block mb-1">Basic Salary:</label>
          <input
            type="number"
            defaultValue={this.props.basicSalary}
            ref={this.basicRef}
            className="w-full border p-2 rounded"
          />
        </div>

        <div className="mb-3">
          <label className="block mb-1">Special Allowance:</label>
          <input
            type="number"
            defaultValue={this.props.specialAllowance}
            ref={this.specialRef}
            className="w-full border p-2 rounded"
          />
        </div>

        <button
          onClick={this.updateSalary}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Update Salary
        </button>
      </div>
    );
  }
}

// ------------------- Employee Component -------------------
interface EmployeeProps {
  id: string;
  name: string;
  location: string;
  hra: number;
  basicSalary: number;
  specialAllowance: number;
}

interface EmployeeState {
  totalSalary: number;
}

class Employee extends Component<EmployeeProps, EmployeeState> {
  constructor(props: EmployeeProps) {
    super(props);
    this.state = {
      totalSalary: props.hra + props.basicSalary + props.specialAllowance,
    };
  }

  handleSalaryChange = (totalSalary: number) => {
    this.setState({ totalSalary });
  };

  render() {
    return (
      <div className="p-4 border rounded-lg shadow-md bg-white max-w-sm">
        <h2 className="text-lg font-bold mb-2">Employee Info</h2>
        <p><span className="font-semibold">ID:</span> {this.props.id}</p>
        <p><span className="font-semibold">Name:</span> {this.props.name}</p>
        <p><span className="font-semibold">Location:</span> {this.props.location}</p>
        <p className="font-bold">Total Salary: {this.state.totalSalary}</p>

        {//Salary editor }
        <Salary
          hra={this.props.hra}
          basicSalary={this.props.basicSalary}
          specialAllowance={this.props.specialAllowance}
          onSalaryChanged={this.handleSalaryChange}
        />
      </div>
    );
  }
}

// ------------------- App Component -------------------
export default class App extends Component {
  render() {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
        <Employee
          id="EMP101"
          name="John Doe"
          location="New York"
          hra={10000}
          basicSalary={50000}
          specialAllowance={10000}
        />
      </div>
    );
  }
}


*/








/*
import React, { Component, ChangeEvent } from 'react';

interface AppState {
  text: string;
  message: string;
}

export default class App extends Component<{}, AppState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      text: '',
      message: '',
    };
  }

  handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    this.setState({ text: e.target.value });
  };

  checkCount = () => {
    const count = this.state.text.length;
    this.setState({ message: `Message length → ${count} characters` });
  };

  render() {
    return (
      <div className='min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6'>
        <h2 className='text-xl font-bold mb-4'>Character Counter</h2>

        {// ✅ Textbox on its own line }
        <label htmlFor='message' className='font-medium text-gray-700 mb-2'>
          Enter your message:
        </label>
        <textarea
          id='message'
          value={this.state.text}
          onChange={this.handleChange}
          placeholder='Type your message here...'
          rows={4}
          className='border p-2 w-80 rounded mb-3'
        />

        {// ✅ Button on next line }
        <button
          onClick={this.checkCount}
          className='bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mb-3'
        >
          Check Count
        </button>

        {// ✅ Message on next line }
        {this.state.message && (
          <p className='text-lg font-semibold text-gray-700'>
            {this.state.message}
          </p>
        )}
      </div>
    );
  }
}
*/



/*
import React, { Component } from "react";
//import DisplayEmployeeInfo from "./DisplayEmployeeInfo";
import DisplayEmployeeInfo from "./components/DisplayEmployeeInfo";
import { Employee } from "./types"; // ✅ import type

export default class App extends Component {
  sampleEmployee: Employee = {
    id: "EMP123",
    name: "Jane Doe",
    role: "Frontend Developer",
    email: "jane.doe@example.com",
    department: {
      departId: "D001",
      departHead: "John Smith",
    },
  };

  render() {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <DisplayEmployeeInfo employee={this.sampleEmployee} />
      </div>
    );
  }
}
*/
