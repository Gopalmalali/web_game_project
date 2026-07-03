let data_list = {};
import data_json from "./data.json" with { type: "json" };

function data(current, color, peice = null, p_color = null,img_src="",img_id) {
    data_list[current] =
    {
        current,
        color,
        peice,
        p_color,
        img_src,
        img_id
    }



}

let char = 97
let init_color = "white"
let main_peices = ["rook", "knight", "bishop", "queen", "king", "bishop", "knight", "rook"]
let img_src=""
for (let i = 1; i < 9; i++) {
    let piece = null
    let p_color = null
    if (i == 2 || i == 7) {
        piece = "pawn"
        p_color = init_color;
        img_src=data_json[p_color][piece]
    }

    let color = init_color
    for (let j = 1; j < 9; j++) {
        
        if (i == 1 || i == 8) {
    
            piece = main_peices[j - 1]
            p_color = init_color == "white" ? "black" : "white"
              img_src=data_json[p_color][piece]
              
             
        }
        let img_id=i+""+j
        data(String.fromCharCode(char) + j, color, piece, p_color,img_src,img_id)

        color = color == "white" ? "black" : "white"
      

    }
img_src=null
    init_color = init_color == "black" ? "white" : "black"

    char++
}


export default data;
export { data_list }


