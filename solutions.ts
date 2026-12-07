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

 

