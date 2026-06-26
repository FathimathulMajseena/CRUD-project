import React, { useEffect, useState } from 'react'
import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import { Link, Navigate } from 'react-router-dom';
import axios from 'axios';

function DataTable() {
    const[AllEmp,setAllEmp]=useState([])
    const getemployee=async()=>{
        try{
        const reqres=await axios.get("http://localhost:5000/getEmp")
        // console.log(reqres.data.Employees)
        setAllEmp(reqres.data.Employees)
    }
    catch(e){
        console.log(e.response)
    }

    }
    useEffect(()=>{getemployee()},[])
    console.log(AllEmp);
    // getemployee();c

    const deleteEmployeeDetails=async(id)=>{
        try{
            console.log("hit")
        const result= await axios.delete(`http://localhost:5000/deleteEmployeeDetails/${id}`)  
            console.log(result)
            alert("delete successfully")
            getemployee();

        }
        catch(e){
            console.log(e)

        }
    }

  return (
    <div>
       <Table striped bordered hover>
      <thead>
        <tr>
          <th>no.</th>
          <th>Name</th>
          <th>AGE</th>
          <th>DESIGNATION</th>
          <th>SALARY</th>
          <th></th>
          <th></th>
          
        </tr>
      </thead>
      <tbody>
        {AllEmp.map((emp,index)=>(
        <tr key={emp._id}>
          <td>{index+1}</td>
          <td>{emp.name}</td>
          <td>{emp.age}</td>
          <td>{emp.salary}</td>
          <td>{emp.designation}</td>
          <td><Button as={Link} to={`/editform/${emp._id}`} variant="primary">Edit</Button></td>
          <td><Button variant="danger" onClick={()=>deleteEmployeeDetails(emp._id)}>Delete</Button></td>
        </tr>
        ))}
        
      </tbody>
    </Table> 
      
    </div>
  )
}

export default DataTable
