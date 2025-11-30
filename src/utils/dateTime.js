//dateTime.js

/**
* @author marcwes
* Generates the days date as "YYYY-MM-DD"
*/
export function setDate(){
    const datetime = new Date();
    const date = datetime.toISOString().split('T')[0];
    return date;
};

/**
* @author marcwes
* Generates the current time as "HH:MM"
* @returns 
*/
export function setTime(){
    const datetime = new Date();
    const time = datetime.toTimeString().slice(0,5);
    return time;
};
