function showUser(name: string, age: number){
    console.log(name);
    console.log(age);
}
showUser("Thayub",20);


function  createUser(name: string, age:number, role: string = "user"){
    console.log(name);
    console.log(age);
    console.log(role);
}
createUser("Thayub",20,"admin");