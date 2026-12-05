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

