let email=document.querySelector("#email");
let password=document.querySelector("#password");
let form=document.querySelector("form");

form.addEventListener("submit",function(dets){
    dets.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex =
/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    
     let emailans=emailRegex.text(email.value);
     let passwordans =passwordRegex.text(password.value);

     if(!emailans){
        document.querySelector("#emailMessage").textContent="Email is incorrect";
     }
     if(!passwordans){
        document.querySelector("passwordMessage").textContent="Password is incorrect"
     }
})