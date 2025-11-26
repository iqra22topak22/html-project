let  cloths = document.getElementById("cloth");
let reviews = document.getElementById("reviews")
let contact = document.getElementById("contact")
let blog= document.getElementById("blog");


cloths.addEventListener("click" , function(){
    cloths.style.color="red";
    reviews.style.color="black"
    contact.style.color="black"
    blog.style.color="black"
})

reviews.addEventListener("click" , function(){
    cloths.style.color="black";
    reviews.style.color="red";
    contact.style.color="black"
    blog.style.color="black"
})

contact.addEventListener("click", function(){
    cloths.style.color="black";
    reviews.style.color="black";
    contact.style.color="red";
    blog.style.color="black";
})

blog.addEventListener("click", function(){
    cloths.style.color="black";
    reviews.style.color="black";
    contact.style.color="black";
    blog.style.color="red";
})

let login = document.getElementById("login");

login.addEventListener("click", function(){
    document.querySelector(".loginPage").style.display="block";

})




let loged= document.getElementById("loged");
loged.addEventListener("click",function(){
    let email = document.getElementById("email")
    let pass = document.getElementById("password")

    if(email.value == "" || pass.value == ""){
        alert("Please Enter Your Email Password")
    }else{
        alert("You Loged In")
        document.querySelector(".loginPage").style.display="none";
    }
})

let submit = document.getElementById("submit");
submit.addEventListener("click", function(){
    let names = document.getElementById("name");
    let password = document.getElementById("Password");

    if(names.value == "" || password.value == ""){
          alert("Please Enter name and Password")
    }else{
        alert("Thanks For Connecting")
       
    }
})

