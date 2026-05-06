
let currentStep = 0;
let steps = document.querySelectorAll(".step");
let sidebarItems = document.querySelectorAll(".sidebar li");

function showStep(index){
    steps.forEach(step => step.classList.remove("active"));
    sidebarItems.forEach(item => item.classList.remove("active"));

    steps[index].classList.add("active");
    sidebarItems[index].classList.add("active");
}

function nextStep(){
    if(currentStep < steps.length-1){
        currentStep++;
        showStep(currentStep);
    }
}

function prevStep(){
    if(currentStep > 0){
        currentStep--;
        showStep(currentStep);
    }
}

function checkQuiz(){
    let ans = document.getElementById("quiz").value;
    if(ans == 8){
        nextStep();
    } else {
        alert("Wrong answer! Try again.");
    }
}