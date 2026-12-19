// function testing(){
//     document.write("hello world")
// }
// testing()
// document.write("hello world")

// function logIn(){
//     var username = prompt("enter your name")
//     var userpass = prompt("enter your password")
//     if(username=="alisha" && userpass=="alisha00"){
//         document.write("logged In")
//     }
//     else{
//         document.write("Invalid password")
//     }
// }
// logIn()

// One-Dimensional Array
// var user = ["Alisha","Nida","Kainat","Ainee","Hafsa"]

// // two-Dimensional Array
// var userDetails = [
//     ["Alisha",19,"MalirTown"],
//     ["Nida",21,"quaidabad"],
//     ["Kainat",19,"quaidabad"],
//     ["Ainee",27,"SarjaniTown"],
//     ["Hafsa",19,"DHA"],
// ];

// var obj = {name:"Alisha",age:19,address:"MalirTown" }
// var obj = {name:"Nida",age:21,address:"quaidabad"}
// var obj = {name:"Kainat",age:19,address:"quaidabad"}
// var obj = {name:"Ainee",age:27,address:"SarjaniTown"}
// var obj = {name:"Hafsa",age:19,address:"DHA"}

// for(i = 0; i<user.length; i++){
//     document.write(userDetails[i] +"</br>")
// }
// document.write(obj.name, obj.age, obj.address);

// function greet(username){
//     document.write("assalam-o-alikum "+ username)
// }
// greet(prompt("enter name"))


function voteChecker(age){
if(age>60){
    document.write("Too much olders")
}else if(age<18){
    document.write("you can vote")
}
}
voteChecker(prompt("enter your age"))






