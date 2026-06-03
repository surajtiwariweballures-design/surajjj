import User from "./user.model.js"


////Create user
export const createUser = async (req,res)=>{

    
        console.log(req.body);
        
    const user =  await User.create(req.body);
    console.log(user);
    
    return  res.status(200).json({
            success: true,
            count: user.length,
            data: user,
        });

    return res.status(404).json({
            data:"get an error"
        })
}
    



///Get all user
export const getUser = async(req,res)=>{

    const user = await User.find();
    
res.status(200).json({
            success: true,
            count: user.length,
            data: user,
        });
}

///get user by id

export const userGetById= async(req,res)=>{

    
    const singleUser= await User.findById(req.params.id);
    res.status(200).json({
        data: singleUser
    })

}

/// update user by id 

export const updateUser= async(req,res)=>{
    
    const findUser= await User.findById(req.params.id);

    if (!findUser){
        console.log("No data found ")
        return res.status(404).json({
            data: "no data found"
        })
        
    } const userUpdate= await User.findByIdAndUpdate(req.params.id,req.body)
    
    console.log("updated")
     return res.status(200).json({

        data: userUpdate
    })
}


////delete user


export const deleteUser =async(req,res)=>{
    const findUser= await User.findById(req.params.id);
     if (!findUser){
        console.log("no data found")

        return res.status(404).json({
            data:"no data found"
        })
     } const deleteTheUser = await User.findByIdAndDelete(req.params.id,req.body)
    console.log("data deleted successfully")
     return res.status(200).json({
        data:"deleted successfully"
     })
}