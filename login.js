const adminEmail="admin@gmail.com";
const adminPassword="Admin@123";

const voters=[

{
email:"Sri@gmail.com",
password:"Sri@123"
},

{
email:"Meena@gmail.com",
password:"Meena@123"
},

{
email:"Raghu@gmail.com",
password:"Raghu@123"
},

{
email:"abhi@gmail.com",
password:"Abhi@123"
},

{
email:"ramayya@gmail.com",
password:"Ramayya@123"
},

{
email:"Ratnam@gmail.com",
password:"Ratnam@123"
},

{
email:"Raji@gmail.com",
password:"Raji@123"
},

{
email:"Nani@gmail.com",
password:"Nani@123"
},

{
email:"Charan@gmail.com",
password:"Charan@123"
},

{
email:"Paru@gmail.com",
password:"Paru@123"
},

{
email:"Babu@gmail.com",
password:"Babu@123"
},

];

const eye=document.getElementById("togglePassword");

eye.onclick=function(){

const pass=document.getElementById("password");

if(pass.type==="password"){

pass.type="text";
eye.className="fa-solid fa-eye-slash";

}

else{

pass.type="password";
eye.className="fa-solid fa-eye";

}

};

document.getElementById("loginForm").addEventListener("submit",function(e){

e.preventDefault();

const email=document.getElementById("email").value.trim();

const password=document.getElementById("password").value.trim();

const role=document.getElementById("role").value;

if(role===""){

alert("Please select your role.");
return;

}

if(role==="admin"){

if(email===adminEmail && password===adminPassword){

window.location.href="admin.html";

}

else{

alert("Only authorized administrators can access the dashboard.");

}

return;

}

let found=false;

for(let voter of voters){

if(email===voter.email && password===voter.password){

found=true;

localStorage.setItem("voterName",email.split("@")[0]);

window.location.href="welcome.html";

break;

}

}

if(!found){

if(email===adminEmail){

alert("Please select the Admin role to continue.");

}

else{

alert("Invalid voter email or password.");

}

}

});