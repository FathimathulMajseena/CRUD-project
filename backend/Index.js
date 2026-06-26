import mongoose from "mongoose"
import express from "express"
import cors from "cors"
import { Server } from "node:http"
import { Employee } from "./models/employee.js"
import { exists } from "node:fs"



mongoose.connect('mongodb://localhost:27017/EMS')
.then(()=>{console.log("MongoDB connected successfully")})
.catch((error)=>{console.log("connection Failed")})


const server=express();
server.use(express.json());

server.use(cors({origin:"http://localhost:5173"}))

server.listen(5000,()=>{console.log("server started at port 5000")});

server.post("/addEmp",async(req,res)=>{
    try{
        const{name,age,designation,salary}=req.body
        console.log(name,age,designation,salary)
        const exists=await Employee.findOne({name:name})
        if(exists){
            return res.status(400).json({message:"employee already registered"});
         } 
         const newemp=new Employee({
          name:name,
          age:age,
          designation:designation,
          salary:salary, 

         })
         await newemp.save();
         return res.status(200).json({message:"employee registered successfully"});

        }
        catch(e)
    {
        console.log(e)
        return res.status(500).json({message:"server error"})
    }
    
})

server.get("/getEmp",async(req,res)=>{
    try{
      const allemployee=await Employee.find()
      return res.status(200).json({message:"get successfully",Employees:allemployee});
    }
    catch(e){
        console.log(e)
    }
})
server.get("/getEmpDetails/:id",async(req,res)=>{
     try{
        const id=req.params.id
        // console.log("Hit",id);
        const details=await Employee.findById(id)
        return res.status(200).json({message:"success",details});
    }
    catch(e){
        console.log(e)
        return res.status(500).json({message:"server error"})
    }

})
server.put("/saveEmployeeDetails/:id",async(req,res)=>{
    try{
        const id=req.params.id
        const{name,age,designation,salary}=req.body
        console.log(req.body)
        console.log(id);
        if(!id|| !name|| !age|| !designation|| !salary){
            return res.status(400).json({message:"not found"})

        }
        const update=await Employee.findByIdAndUpdate(id,{
            name:name,age:age,designation:designation,salary:salary
        })
        return res.status(200).json({message:"success"})
        
    }
    catch(e){
        console.log(e)
        return res.status(500).json({message:"server error"})
    }
})
server.delete("/deleteEmployeeDetails/:id",async(req,res)=>{
    try{
        const id=req.params.id
        console.log(id);
    
       const deleteEmployee=await Employee.findByIdAndDelete(id)
       return res.status(200).json({message:"deleted"})

      }
         catch(e)
       {
        console.log(e)
        return res.status(500).json({message:"server error"})

       }
})