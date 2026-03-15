// Function that turns the red light on 
function redOn(){
    // Turn the red light on
    red.style.background = "red";
    // Turn the other lights off
    yellow.style.background = "gray";
    green.style.background = "gray";
    // Show instruction for road users
    message.innerHTML = "STOP!Pedestrian must stop.Simameni joh!.Sikuwaambia msikue na gari.Kaa ukona gari endesha uende kwenu";
}
// Function that turns the yellow light on
function yellowOn(){
    // Turn the red light on
    yellow.style.background = "yellow";
    // Turn the other lights off
    red.style.background = "gray";
    green.style.background = "gray";
    // Show instruction for road users
    message.innerHTML = "WAIT! Prepare to go.Mkue rada.Magari zianze kusimama ndo wenye wanatembea wavuke";
}
//Function that turns the green light on
function greenOn(){
    // Turn the red light on
    green.style.background = "green";
    // Turn the other lights off
    red.style.background = "gray";
    yellow.style.background = "gray";
    // Show instruction for road users
    message.innerHTML = "GO! You can cross safely.Muende kwenu.Wasee wamagari msimame joh!";
}



