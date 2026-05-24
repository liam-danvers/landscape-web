import { Employee } from "../model_interfaces/employee_model_i";

export class EmployeeModel implements Employee {
  id?: string;
  firstName?: string;
  lastName?: string;
  email?: string;

  constructor(init: Partial<Employee> = {}) {
    this.id = init.id;
    this.firstName = init.firstName;
    this.lastName = init.lastName;
    this.email = init.email;
  }
}

export default EmployeeModel;