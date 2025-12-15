const day =document.querySelector("#day")
const month =document.querySelector("#month")
const year =document.querySelector("#year")
const hour =document.querySelector("#hour")
const minut =document.querySelector("#minut")
const second =document.querySelector("#second")
const AmPM =document.querySelector("#AmPM")
// console.log(day,month,year,hour,minut,second,AmPM)


const Bil = ["January","February","March","April","May","June","July","August","September","October","November","December"]

const sacad = () =>{
    let dateTime = new Date()
    day.textContent = dateTime.getDate()
    month.textContent =Bil[dateTime.getMonth()]
    year.textContent =dateTime.getFullYear()

     dateTime.getSeconds() < 10 ?second.textContent = `0${dateTime.getSeconds()}` : second.textContent = dateTime.getSeconds()
} 

setInterval(sacad)
    


