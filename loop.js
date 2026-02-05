// // loops -- repeating code blocks
// // 1 1 1 1 1 1 
// // 1 2 3 4 5 6

// // for loop
// // why use for-loop? when you know how many times you want to repeat a block 
// // print 1 to 10 --> console.log(1); console.log(2); .. console.log"(10);
// // kya thi javanu chhe --> kaya sudhi javanu chhe --> kevi rite javanu chhe 
// // for (ex. 1 -> 50) increment by 1)
// //(start; end; change)
// // for (let i = 1; i <= 10; i++) {
// //     console.log(i);
// // }
// // for(let i=20; i >=10; i--) {
// //     console.log(i);
// // }

// // while loop -- do while loop
// // kya thi javanu chhe --> kaya rokavanu chhe --> kevi rite javanu chhe
// // while (ex. 1 --> Hello world -> stop when condition false)
// // start
// // while (end) {
// // code
// // change
// // }
// // let j = 10;
// // while (j <= 20) {
// //     console.log("j :" , j);
// //     j++;
// // }

// // loop
// // let k = 50;
// // while (k = 20) {
// //     console.log(k);
// //     k++;
// // }

// // // let a = 60;
// // while (a <= 20) {
// //     console.log(a);
// //     a++;
// // }

// // let c = 30;
// // while (c > 20) {
// //     console.log(c);
// //     c++;
// // }

// // let d = 30;
// // while (d > 20) {
// //     console.log(d);
// //     d++;
// // }

// // let f = 30;
// // while (f > 20) {
// //     console.log(f);
// //     f--;
// // }

// // let q = 30;
// // while (q > 20) {
// //     console.log(q);
// //     --q;
// // }

// // do while loop
// // do {} while (end);
// // start 
// // do{
// // code
// // change}
// // let g = 10;
// // do {
// //     console.log("do while : ", g);
// //     g++;
// // } while (g <= 20);

// // let h = 10;
// // do {
// //     console.log("do while :",h);
// //     h--;
// // } while (h >= 1);

// // break
// for (let k=1; k<=201; k++) {
//     console.log(k);
//     if (k === 32) {
//         break;
//     }
// }

// continue
// for (let a=1; a<=201; a++) {
//     if (a === 32) {
//         continue;
//     }
//      console.log(a);
// }

// for (let m=900; m<=999; m++) {
//     if (m === 950 ) {
//         continue;
//     }
//     console.log(m);
// }

// for-of, for each for array
// for-in for objects

// EXAMPLES :

// ex.1
// for (a=1; a<=10; a++) {
//     console.log(a);
// }

// ex.2
// let b = 10;
// while (b >= 1) {
//     console.log(b);
//     b--;
// }

// ex.3
// for(let c=1; c<=20; c++){
//     if(c%2 ===0){
//     console.log(c);
//     }
// }

// ex.4
// let d= 1;
// while(d<=15){
//     if((d%2 ===1)){ 
//     console.log(d);
//     }
//     d++;
// }

// ex.5
// for(let e=1; e<=10; e++){
//     console.log(`5 x ${e} = ${5*e}`);
// }

// ex.6
// let sum = 0;
// for(let f=1; f<=100; f++){
//     sum = sum + f;
// }
// console.log(sum);

// ex.7
// for(let g=1; g<=50; g++){
//     if(g%3 === 0){
//         console.log(g);
//     }
// }

// // ex.8
// let num = prompt("give a number");
// for(let h=1; h <=num; h++){
//     if(h%2 ===0){
//         console.log(h, " is even");
//     }else{
//         console.log(h, " is odd");
//     }
// }

// ex.9
// for(let i=1; i<=100; i++){
//     if(i%3 ===0 || i%5 ===0){
//         console.log(i);
//     }
// }

// // ex.10
// for(let j=1; j<=100; j++){
//     console.log(j);
//     if(j%7 ===0){
//         break;
//     }
// }

// ex.11
// for(let k=1; k=20; k++){
//     if(k%3 ===0){
//         continue;
//     }
//     console.log(k);

// }

// ex.12
// count = 0;
// for(let l =1; l<=100; l++){
//     if(l%2 ===1){
//         count++;
//         console.log(l)
//     }
//     console.log(l);
//     if(count ===5){
//         break;
//     }
// }