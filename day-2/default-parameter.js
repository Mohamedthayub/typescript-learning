"use strict";
function showUser(name, age) {
    console.log(name);
    console.log(age);
}
showUser("Thayub", 20);
function createUser(name, age, role = "user") {
    console.log(name);
    console.log(age);
    console.log(role);
}
createUser("Thayub", 20, "admin");
