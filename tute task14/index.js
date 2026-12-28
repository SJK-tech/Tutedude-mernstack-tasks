const number = 34567;
let sum=0;

//sum of digits
const numstr= number.toString();
for(let i=0; i<numstr.length; i++){
    sum += Number(numstr[i])
}
console.log("Sum of its digits", sum);

//armstrong number
let sum2 =0;
for(let i=0;i< numstr.length; i++){
    sum+= Math.pow(Number(numstr[i]), numstr.length);
}
if(sum==number){
    console.log("Armstrong number");
}
else{
    console.log("Not an Armstrong number");
}

//prime number and factors
const f=[];
for(let i=1; i<=number; i++){
    if(number%i==0){
        f.push(i);
    }
}
if(f.length==2){
console.log("Prime number");
}
else{
    console.log("Not prime number");
    console.log(f);
}



