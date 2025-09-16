let users = [];

exports.getAllUsers = (req, res) =>{
    res.json(users);
};

exports.getUsersByID =(req, res) =>{
    const id = req.params.id;
    const user = users.find(u=> u.id ===id);
    if(user){
        return res.json(user);
    }else{
        return res.status(404).json({message: "User not found"});
    }
};

exports.creatUser = (req, res)=>{
    const {id,email,name} = req.body;
    const user = {id,email,name};
    users.push(user);
    res.status(201).json(user);
}

exports.updateUser = (req, res) =>{
    const id = req.params.id;
    const {name, email} = req.body;
    const user = users.find(u=> u.id ===id);
    if(user){
        user.name = name;
        user.email = email;
        return res.json(user);
    }else{
        return res.status(404).json({message: "User not found"});
    }
}

exports.deleteUser = (req, res) =>{
    const id = req.params.id;
    const index = users.findIndex(u=> u.id ===id);
    if(index !== -1){
        users.splice(index,1);
        res.status(204).send();
    }else{
        return res.status(404).json({message: "User not found"});
    }   
}