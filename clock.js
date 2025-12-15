const day =document.querySelector("#day")
const month =document.querySelector("#month")
const year =document.querySelector("#year")
const hour =document.querySelector("#hour")
const minutes =document.querySelector("#minutes")
const seconds =document.querySelector("#seconds")
const AmPm =document.querySelector("#AmPm")
// console.log(day,month,year,hour,minutes,seconds,AmPm)

const Bil = ["January","February","March","April","May","June","July","August","September","October","November","December"]

const clock = () =>{
    let dateTime = new Date()
    day.textContent = dateTime.getDate()
    // month.textContent = dateTime.getMonth()+1
    month.textContent =Bil[dateTime.getMonth()]
    year.textContent =dateTime.getFullYear()



    
    if(dateTime.getHours() % 12 < 10){
        hour.textContent = `0${dateTime.getHours() % 12}`
    }else{
        hour.textContent = dateTime.getHours()+ ":"
    }

    //  hour.textContent = dateTime.getHours()+ ":"
    minutes.textContent =dateTime.getMinutes() +":"
    seconds.textContent =dateTime.getSeconds()
 
   dateTime.getSeconds() < 10 ?seconds.textContent = `0${dateTime.getSeconds()}` : seconds.textContent = dateTime.getSeconds()
   
}



setInterval(clock)