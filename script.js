// const data =[
//     {
//     player : "Pradeep",
//     score : 34
// },

// {
//     player : "Jen",
//     score : 45
// }
// ];

// const jeneBtn = document.getElementById('jane-btn');
// jeneBtn.addEventListener("click", function(){
//     console.log(data[0].score);
// })

// function generateSentence(desc, arr){
//     let baseString = `The ${arr.length} ${desc} are `;
//     const lastIndex = arr.length -1;    
//     arr.forEach(function(item, index){
//         if(index === lastIndex){
//             baseString += item + ".";   
//         } else {
//             baseString += item + ", ";
//         }   
//     });
//     return baseString;
// }

// const sentence = generateSentence("best fruits", ["apple", "banana", "orange", "mango"]);
// console.log(sentence);


const imgs = [
    "images/nat4.jpg",
    "images/nat5.jpg",
    "images/nat6.jpg",
]

const container = document.getElementById("container");
function renderImags(){
    for(let i = 0; i < imgs.length; i++){
        container.innerHTML += `<img src = "${imgs[i]}" alt="nature image">`;
    }
}

renderImags();

const totalPrice = 420.69235632455;
const btn = document.getElementById("purchase-btn");
btn.textContent = `Buy ${totalPrice.toFixed(2)}`;
// const modifiedPrice = totalPrice.toFixed(2);
// btn.textContent = `Buy $${modifiedPrice}`;
// console.log(modifiedPrice);
// //how to round the price with two decimal price 420.69235632455

