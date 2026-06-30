import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const currency = "usd";
const deliveryCharge = 2;

const placeOrder = async(req,res)=>{

}

const verifyOrder = async(req,res)=>{

}

const userOrders = async(req,res)=>{

}

const listOrders = async(req,res)=>{

}

const updateStatus = async(req,res)=>{

}

export {
placeOrder,
verifyOrder,
userOrders,
listOrders,
updateStatus
}