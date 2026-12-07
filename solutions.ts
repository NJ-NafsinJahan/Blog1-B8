const multiplyValue = (value: number, multiplier : number | number=2):number => {
  return value * multiplier ;
};


const processInput = (value :string|number|boolean): string | number =>{

     if (typeof value === "string"){
        return (value.trim().toLowerCase());

    }

    else if(typeof value === "number"){
        return(value*10);
    }

    else {
    return value ===true? "Active" : "Inactive";
  }
}



type Coordinate = readonly  [number,number,string]

function formatCoordinate (cord: Coordinate): string{
    
    const latitude = cord[0];
    const longitude = cord[1];
    const location = cord[2];

    return (`Location: ${location} (${latitude}, ${longitude})`)
}

const concatenateArrays =<T>(...arrays: T[][]): T[] =>{
    let resultArray : T[]=[];

    for(let i=0;i<arrays.length;i++){
        resultArray = resultArray.concat(arrays[i]);
    }

    return resultArray;
}


interface Course{
    title: string;
    students:number;
    isPublished :boolean;
}
 function getPopularCourses(courses:Course[],minStudents:number):Course[]{
    const publishCourses:Course[]=[];

    for (let i= 0; i<courses.length; i++){
        const currentCourse = courses[i];

    if (currentCourse.isPublished && currentCourse.students >=minStudents) {
      publishCourses.push(currentCourse);
    }

    }
    return publishCourses;

 }



  function pluckValues<T, K extends keyof T>(items: T[],key: K): T[K][]{
    const users: T[K][] =[];

    for(let i=0; i<items.length; i++){

        users.push(items[i] [key]);

    }
    return users;

 } 



 class Employee {
    protected name: string;
    private baseSalary: number;

    constructor (name: string, baseSalary: number){
        this.name = name;
        this.baseSalary=baseSalary;
    }

    getDetails():string{
        return `Employee: ${this.name}, Base Salary: ${this.baseSalary}`
    }

}


class Manager extends Employee{
    private department:string;

    constructor (name: string, baseSalary: number, department: string){
        super(name,baseSalary)
        this.department=department;
    }

    getRoleInfo(): string{
        return `Manager of ${this.department}: ${this.name}`
    }
}



async function validateAgeAsync(age:number): Promise<string>{
    if (age>= 18){
        const delay = new Promise<string>((resolve)=>{
            setTimeout( ()=>{
                resolve("Access Granted")
            },1000

            );
        }

        )
        return delay

    }
    else{
        throw new Error("Access Denied: Must be 18 or older")
    }
}



