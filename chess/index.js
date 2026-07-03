
import data, { data_list } from './data.js'
import {boardRepres} from "./main.js" 
let board = document.getElementById("board");
let preveuse=null
let current=null
function init() {
    for (let i = 1; i < 9; i++) {
        let element = document.createElement("div")
        element.id = i
        element.className = "rows"
        for (let j = 1; j < 9; j++) {
            let square = document.createElement("div")
            square.id = String.fromCharCode(96 + i) + j
            square.className = data_list[square.id].color
            let piece = document.createElement("img")
            piece.id=i+""+j
           
          
            if (data_list[square.id].peice != null) {
                 if(data_list[square.id].p_color=="white"){
                piece.className="White_p"

            }
            else{
                piece.className="black_p"
            }
                piece.src = data_list[square.id].img_src
             }
square.appendChild(piece)
            element.appendChild(square)
        
        board.appendChild(element)
    }
}}
init()
let prev_class=""
board.addEventListener('click',(eve)=>{
    let square=eve.target.closest("div")
    let img_class=document.getElementById(data_list[square.id].img_id).className
    if(img_class==prev_class) preveuse=null
    if(!square||!square.id) return;
    if(preveuse==null){
preveuse=square.id
prev_class=img_class

    }
    else{
        current=square.id
    boardRepres(current,preveuse) 
    preveuse=null  
    
    console.log( "complite")
    }


})
