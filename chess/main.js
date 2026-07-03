import data, { data_list } from "./data.js"

function boardRepres(current, prev_square) {
    let path = data_list[prev_square].img_src
    data_list[prev_square].img_src = ""
    data_list[current].img_src = path

  let  src = data_list[current].img_src
    document.getElementById(data_list[current].img_id).src = src
    document.getElementById(data_list[current].img_id).className = document.getElementById(data_list[prev_square].img_id).className
     src = data_list[prev_square].img_src
    document.getElementById(data_list[prev_square].img_id).src = src
document.getElementById(data_list[prev_square].img_id).className = ""


    // let char=97
    // for(let i=1;i<9;i++){

    //     for(let j=1;j<9;j++){


    //     }
    //     char++
    // }
    // console.log(data_list)
}


export { boardRepres }

















