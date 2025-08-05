const endDate = new Date("28 Aug, 2025 08:00:00").getTime();
const startDate = new Date().getTime();


let x = setInterval(function updateTimer(){
    const now = new Date().getTime();

    const distanceCovered = now - startDate;
    const distancePending = endDate - now;

    const oneDayInMillis = (24*60*60*1000);
    const oneHourInMillis = (60*60*1000);
    const oneMinuteInMillis = (60*1000);
    const oneSecondInMillis = (1000);

    // calculate days minute hours and seconds
    const days = Math.floor(distancePending/(oneDayInMillis));
    // 1 day = 24*60*60*1000
    const hrs = Math.floor((distancePending%(oneDayInMillis)/(oneHourInMillis)));
    const mins = Math.floor((distancePending%(oneHourInMillis))/(oneMinuteInMillis));
    const secs = Math.floor((distancePending%(oneMinuteInMillis))/(oneSecondInMillis)); 

    // since we have the values now we need to populate in UI
    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = hrs;
    document.getElementById("minutes").innerHTML = mins;
    document.getElementById("seconds").innerHTML = secs;

    // calculate width percentage for progress bar
    const totalDistance = endDate-startDate;

    const percentageDistance = (distanceCovered/totalDistance)*100;

    //set width for progress bar
    document.getElementById("progress-bar").style.width = percentageDistance + "%"

    // but still if we can see than we can tell that our app gives negative time as well
    if(distancePending < 0){
        clearInterval(x);  /*cannot do this as this will not solve problem */
        document.getElementById("container").innerHTML = "EXPIRED";
        document.getElementById("progress-bar").style.width = "100%";
    }

}, 1000);