import { classA } from "./classA.ts"
export class classB{
    private objA:classA
    
   constructor(x:number,y:number)
   { this.objA=new classA()
    this.objA.setX(x)
    this.objA.setY(y)
   }
    
   }

   new classB(10,30)
   