export function getUser(req,res){
    res.status(200).json({
        data:{
            name:"Vandana",
            email: "vandanaBharti@gmail.com",
            age:17
        }
    })
}

export function getUsers(req,res){

}

export function createtUser(req,res){

}

export function deleteUser(req,res){

}

export function blocktUser(req,res){

}

// export{
//     getUser,
//     getUsers,
//     createtUser,
//     deleteUser,
//     blocktUser
// }