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


const getAllCart = async (req, res) => {
    const cartData = await Carts.find()

    try {
        if (!cartData) {
            return res.status(400).json({
                success: false,
                data: [],
                message: "Data not fetched"
            })
        }

        res.status(200).json({
            success: true,
            data: cartData,
            message: "Data fetched"
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            data: [],
            message: "Internal server error" + error.message
        })
    }
}


const deleteCart = async (req, res) => {
    try {

        console.log("req.params._idreq.params._id", req.params._id);


        const delCart = await Carts.findByIdAndDelete(req.params._id)

        if (!delCart) {
            return res.status(400).json({
                success: false,
                data: null,
                message: "Cart not deleted"
            })
        }
        res.status(200).json({
            success: true,
            data: delCart,
            message: "Cart deleted"
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            data: null,
            message: "Internal server error" + error.message
        })
    }
}





module.exports = {
    addCart,
    getAllCart,
    deleteCart

}