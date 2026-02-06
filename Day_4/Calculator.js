

// no parameter , void
function add(){
let i = 30
let j=40     
let sum = i+j
console.log(sum);

}
// parameter method
function sub(m,n)
{
    let sub = m-n 
    console.log("the sub is",sub );  
}

//multiply with parameter method default value 
function multiply (i=60,j=30)
{
let multiply =i*j
console.log(multiply);
return multiply
}

// divide with parameter and return number 
function divide (i,j){
    let answer = i/j
    console.log(answer);  
    return answer
}

//perecntage with no parameter and return number
function percent(){
   let i = 20
   let j = 10
   let percent=i/j*100
   console.log(percent);
   return percent
   
}

add()
sub(60,40)
multiply()
divide(400,50)
percent()

