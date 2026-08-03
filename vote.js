document.getElementById("voteForm").addEventListener("submit",function(e){

e.preventDefault();

let user=localStorage.getItem("voterName");

if(localStorage.getItem(user+"_voted")=="true"){

alert("You have already voted.");

window.location="thankyou.html";

return;

}

let candidate=document.querySelector('input[name="candidate"]:checked');

if(candidate==null){

alert("Please select a political party.");

return;

}

if(confirm("Confirm your vote for "+candidate.value+" ?")){

let votes=Number(localStorage.getItem(candidate.value))||0;

votes++;

localStorage.setItem(candidate.value,votes);

localStorage.setItem(user+"_voted","true");

window.location="thankyou.html";

}

});