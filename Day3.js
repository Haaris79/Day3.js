//Day-3:loops,conditional statements,,truthy and falsy, scope,closure,callback function:

//loop statements:

let number=1;
for(i=0;i<=10;i++){ //intalizarion,condition,increment or decrement
    console.log(i); // this is print for itratation method fpr loop
}

// //conditional statement-(truthy and flasy defination):

let age=17;
if(age<18){
    console.log("elible for voting time");
}else{
    console.log("you are not eligible for votting in this year");
}

//scope for javascript;
 
let globalVar="iam a global scope method";
function globalname(){
    console.log(globalVar);
}
globalname();

function localvar(){  //local scope defination method
    let localname="iam a local store the function type method";
    console.log(localname);
};
localvar();

if(true){
    const block1="block1 method"
    let block2="block2 method";
    console.log(`block1 method syntax${block1} block2 syntax method${block2}`) // joining the using template literals method block scope not outer side the console
}


//closure method:

function innerMethod(){
    let innervar="this is also know inner closure type";
    function outerMethod(){
        console.log(innervar);
    }
    return outerMethod;
};
const showDetails=innerMethod();
showDetails();


//callback function:
function greet1(name,callback){
    console.log("this method inside callback method:",name);
    callback();
};
function greet2(){
    console.log("this method greet section");
};
greet1("haris",greet2);