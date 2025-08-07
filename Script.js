let launchDate = new Date("September 24, 2025 00:00:00");


setInterval(function(){


    let nowTime = new Date();
    let difference = launchDate - nowTime;

    if (difference < 0){
        documet.getElementById("countdown").innerHTML = "The event has started!"
        return;
    }






let days = Math.floor(difference / (1000 * 60 * 60 * 24));
let hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60 ));
let minutes = Math.floor((difference % (1000 * 60 * 60 )) / (1000 * 60 ));
let seconds = Math.floor((difference % (1000 * 60 )) / 1000);



document.getElementById("days").textContent = days;
document.getElementById("hours").textContent = hours;
document.getElementById("minutes").textContent = minutes;
document.getElementById("seconds").textContent = seconds;


}, 1000);