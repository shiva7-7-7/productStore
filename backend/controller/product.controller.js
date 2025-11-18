import { sql } from "../config/db.js";

const createProduct=async (req,res,next)=>{
    const {name, image, price}=req.body;
    try {
        if(!name || !image || !price){
            return res.status(400).send({status:"failed", message:"insufficient data"});
        }
        const newData=await sql`INSERT INTO products(name,image,price)
                                VALUES(${name},${image},${price})
                                RETURNING *;`;
        return res.status(201).json({
            status:"Passed",
            data:newData
        });
    } catch (error) {
        return res.status(500).send({
            status:"failed",
            message:error.message
        })
    }
}

const deleteProduct=async (req,res,next)=>{
    try {
       const {id}=req.params;
       if(!id){
        return res.status(400).send({
            status:"failed",
            message:"id not found"
        })
        } 
        const result=await sql`DELETE FROM products WHERE id=${id} RETURNING *;`;
        return res.status(200).json({status:"Passed",data:result[0]})
    } catch (error) {
        return res.status(500).send({
            status:"failed",
            message:error.message
        })
    }
}

const getProduct=async (req,res,next)=>{
    try {
       const {id}=req.params;
       if(!id){
        return res.status(400).send({
            status:"failed",
            message:"id not found"
        })
        } 
        const data=await sql`SELECT * FROM products WHERE id=${id};`;
        if(data.length==0){
            return res.status(404).send({
                status:"failed",
                message:"no product found"
            })  
        }
        return res.status(200).json({status:"Passed",user:data[0]})
    } catch (error) {
        return res.status(500).send({
            status:"failed",
            message:error.message
        })
    }
}

const getProducts=async (req,res,next)=>{
    try {
        const data=await sql`SELECT * FROM products;`;
        if(data.length==0){
            return res.status(404).send({
                status:"failed",
                message:"no product found"
            })  
        }
        return res.status(200).json({status:"Passed",user:data})
    } catch (error) {
        return res.status(500).send({
            status:"failed",
            message:error.message
        })
    }
}

const updateProduct=async (req,res,next)=>{
    try {
        const {id}=req.params;
        if(!id){
            return res.status(400).send({
                status:"failed",
                message:"id not found"
            })
        }
        const {name,image,price}=req.body;


        const result=await  sql`UPDATE products 
                                SET name=${name}, image=${image}, price=${price}
                                WHERE id=${id} RETURNING *;`;
        return res.status(200).json({status:"Passed",data:result[0]});
    } catch (error) {
        return res.status(500).send({
            status:"failed",
            message:error.message
        })
    }
}

export {createProduct, deleteProduct,getProduct,getProducts,updateProduct};