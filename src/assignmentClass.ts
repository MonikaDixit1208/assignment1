import { employee } from "./employee.ts";
export class assignmentClass{
    constructor(name:string,salary:number){
        const employeeobj=new employee()
        employeeobj.setEmployeeDetails(name,salary)
    }
}
new assignmentClass("monika",900)