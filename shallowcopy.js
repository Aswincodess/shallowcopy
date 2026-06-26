// let obj1={
//     name:"aswin",
//     address:{
//     place:"calicut"
// }
// };

// let obj2={...obj1}
// obj2.name="adhi";
// obj2.address.place="kochi"
// console.log(obj1);
// console.log(obj2)



let obj1={
    name:"aswin",
    address:{
        place:"kochi"
    }
}
let obj2=structuredClone(obj1);
obj2.name="adhi";
obj2.address.place="calicut";
console.log(obj1);
console.log(obj2)