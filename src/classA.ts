export class classA{
    private  x:number
    private  y:number
    setX(value:number){
        this.x=value
        console.log(`value of x is ${this.x}`)
    }
    setY(value:number){
        this.y=value
        console.log(`value of y is ${this.y}`)
    }
}