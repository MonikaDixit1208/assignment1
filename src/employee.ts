export class employee{
    private name:string
    private salary:number

    setEmployeeDetails(empName, empSalary){
        this.name=empName
       if (empSalary<1000)
       throw new Error('Salary less than 1000')
       else{
       this.salary=empSalary
    console.log(`Employee Name is ${this.name} and salary is ${this.salary}`)
    }
}
}