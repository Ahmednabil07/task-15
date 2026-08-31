// first question   
function evenORodd(num){
if(num%2==0){
    console.log("This number is even");
}
else
    console.log("This number is odd");
}
// second question
function Largestnum(num1,num2){
if(num1>num2){
    console.log("the largest number is " + num1);
}    
else if(num1<num2){
    console.log("the largest number is " + num2);
}
else
    console.log("both numbers are equal");
}
// third question
function age(year){
    return 2026-year;

}
// fourth question
function Printodd(num){
    for(var i=1;i<=num;i++)
        if(i%2!=0)
            console.log(i);
}
// fifth question
function sum(num){
    var sum=0;
    for(var i=1;i<=num;i++){
sum+=i;
}

console.log(sum)
}

evenORodd(10);
Largestnum(40,100);
var birth=prompt("enter you birth year");
console.log("your age is " + age(birth));
Printodd(10);
sum(5);

