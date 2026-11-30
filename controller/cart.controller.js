const Courses = require('../model/courses.model')
const mongoose = require('mongoose');
const Carts = require('../model/cart.model')

const addCart = async (req, res) => {
    try {

        console.log("req.body", req.body);


        const userCart = await Carts.findOne({ user_id: new mongoose.Types.ObjectId(req.body.user_id) })

        console.log("userCart", userCart);


        if (!userCart) {
            const AddCart = await Carts.create(req.body);

            return res.status(200).json({
                success: true,
                data: AddCart,
                message: "Cart added"
            });
        } else {
            userCart.items=[...userCart.items, ...req.body.items]
            await userCart.save()

            const newCart = await userCart
            console.log("newCart",newCart);
            

            return res.status(200).json({
                success: true,
                data: newCart,
                message: "Cart added"
            });
        }




    } catch (error) {
        console.log("Add Cart Error:", error);

        return res.status(500).json({
            success: false,
            data: null,
            message: "Internal server error: " + error.message
        });
    }
};

module.exports = {
    addCart
}