const roles=[
"AI Engineer",
"Full Stack Developer",
"Machine Learning Enthusiast"
];


let i=0;
let j=0;


function typing(){


if(j < roles[i].length){


document.getElementById("typing").innerHTML += roles[i][j];

j++;

setTimeout(typing,100);


}

else{


setTimeout(()=>{


document.getElementById("typing").innerHTML="";

j=0;

i++;

if(i>=roles.length)
i=0;


typing();


},1000);


}

}


typing();