interface Product {
    readonly id:number,
    name:string,
    price:number
}

const product1: Product = {
    id:1,
    name : "Headset",
    price:1000
}
product1.name = "Phone"
console.log(product1);
console.log(product1.name);
console.log(product1.price);
console.log(product1.id);

product1.id = 102 ; // we cannot change the value we only can read the only

