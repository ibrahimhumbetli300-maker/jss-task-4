//1

// let num = Number(prompt("İki rəqəmli ədəd daxil edin:"));
// while (num<100) {
//     num +=7
// }
// console.log("Son dəyər:" , num);


//2

// let N = Number(prompt("Neçə dəfə yazmaq istəyirsiz?"));
// for (let  i= 0;  i<N; i++) {
//     console.log("I know how to use cycles");   
// }


//3

// for (let i = 100; i <=990;   i+= 10) {
//   console.log(i);
// }


//4

// let sum = 0;
// for (let i = 10; i <=99; i++) {
//    if (i % 2 !==0) sum+=i;   
// }
// console.log(sum);


//5

// let num = +prompt("Ədəd daxil edin");
// let total = 0;
// for (let i = 100; i <= 999; i++) {
//     if (i % num==0) {
//         total += i;
//         // console.log(i);
        
//     }
    
// }
// console.log(total);





//6

// let num = +prompt("Yazdığınız ədədə qədər olan sadə ədədlər (azalan sırayla):");
// for (let i = num; i >= 2; i--) {
//   let sade = true;
//   for (let j = 2; j < i; j++) {
//     if (i % j === 0) {
//       sade = false;
//       break;
//     }
//   }
//   if (sade) {
//     console.log(i);
// }
// }







//7

// let hasil = 0;
// for (let i = 1; i <= 10; i++) {
//     if (i % 2 !==0) hasil +=i;      
// }
// console.log(hasil);





//8

// let text = prompt("Mətn daxil edin");
// console.log(text.split("").reverse().join(""));

//reverse - ilə hərflərin sırasını tərsinə çeviririk




//9

// // 1. İstifadəçidən mətn daxil etməsini istəyirik
// let text = prompt("Mətn daxil edin:");

// // 2. "." işarəsinin ilk indeksini tapırıq
// let index = text.indexOf(".");

// // 3. Əgər "." tapılıbsa, indeksi göstəririk
// if (index !== -1) {
//   console.log('İlk "." işarəsinin indeksi:', index);
// } else {
//   console.log('Mətn daxilində "." işarəsi yoxdur.');
// }



//8 

// let str = "Hello";
// let reversedStr = ""
// for (let i = str.length - 1; i >=0; i-- ){
// reversedStr+=str[i]
// }

// console.log(reversedStr);


//10

// let str ="Barcelona";
// let number = false;

//    for (let i = 0; i < str.length; i++) {
//         if (!isNaN(str[i])) {
//           number = true;
//         }
//     }
//     if (number) {
//         console.log("Reqem var");
        
//     } else {
//         console.log("Reqem yoxdur");
        
//     }    