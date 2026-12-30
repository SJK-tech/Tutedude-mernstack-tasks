const divide= (a,b)=> {
    return new Promise((resolve, reject)=>{
        if(b==0){
            reject("Division by zero not allowed");
        }
        else {
            resolve(a/b);
        }    

    });
};

divide(10,2)
.then((ans)=> console.log("Result:",ans))
.catch((err)=> console.log(err));

divide(10,0)
.then((ans)=> console.log("Result:",ans))
.catch((err)=> console.log(err));

divide(1,2)
.then((ans)=> console.log("Result:",ans))
.catch((err)=> console.log(err));

divide(-4,0)
.then((ans)=> console.log("Result:",ans))
.catch((err)=> console.log(err));

divide(0,-2)
.then((ans)=> console.log("Result:",ans))
.catch((err)=> console.log(err));