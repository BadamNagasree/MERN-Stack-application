import User from "../server/model/userModel.js";
export const create=async(req,res)=>{
    try{
        const newUser=new User(req.body)
        const{email}=newUser;
        const userExist=await User.findOne({email})
        if(userExist){
            return res.status(400).json({message:"User already exists."});
        }
        const saveData=await newUser.save();
        res.status(200).json(saveData);


    }catch(e){
        res.status(500).json({errorMessage:e.message})
    }
}
export const getAllUsers=async(req,res)=>{
    try{
        const userData=await User.find();
        if(!userData || userData.length === 0){
            return res.status(404).json({message:"User data not found"});
        }
        res.status(200).json(userData);
    }catch(e){
        res.status(500).json({errorMessage:e.message});
    }
}