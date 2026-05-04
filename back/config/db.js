const mongoose =require('mongoose')


function    connects(){

    mongoose.connect(process.env.MONGO_URI)
    .then(()=>console.log('Mongodb connected...'))
    .catch((error)=>{console.log(error)})
}

module.exports = connects
    