import React, { use, useEffect, useState } from 'react'
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Button from 'react-bootstrap/Button';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';



function EditForm() {
    const [name,Setname]=useState("")
        const [age,Setage]=useState("")
        const [designation,Setdesignation]=useState("")
        const [salary,Setsalary]=useState("")
    const{id}=useParams()
    const navigate=useNavigate()
    
    const saveEmployeeDetails=async(e)=>{
        e.preventDefault()
        const body={name,age,designation,salary}
        try{
       const result=await axios.put(`http://localhost:5000/saveEmployeeDetails/${id}`,body)
        
       console.log(result);
       alert("update successfully")
        navigate('/')
        }
        catch(e){
            console.log(e);

        }
    }
    const getEmployeeDetails=async()=>{

         try{
        const reqres=await axios.get(`http://localhost:5000/getEmpDetails/${id}`)
        console.log(reqres.data.details.name);
        Setname(reqres.data.details.name)
        Setage(reqres.data.details.age)
        Setsalary(reqres.data.details.salary)
        Setdesignation(reqres.data.details.designation)
    }
    catch(e){
        console.log(e);
    }

    }

     useEffect(()=>{getEmployeeDetails()},[])
     
  return (
    <div>
        <Form className="mt-5 w-50 m-auto" onSubmit={saveEmployeeDetails} >
        <Row>
        <Form.Label column lg={2}>
          NAME
        </Form.Label>
        <Col>
          <Form.Control type="text" placeholder="Name of employee" value={name} onChange={(e)=> Setname(e.target.value)}
/>
        </Col>
      </Row>
      <br />
      <Row>
        <Form.Label column lg={2}>
          AGE
        </Form.Label>
        <Col>
          <Form.Control type="text" placeholder="Age" value={age} onChange={(e)=> Setage(e.target.value)} />
        </Col>
      </Row>
      <br />
      <Row>
        <Form.Label column lg={2}>
          DESIGNATION
        </Form.Label>
        <Col>
          <Form.Control type="text" placeholder="Designation"  value={designation} onChange={(e)=> Setdesignation(e.target.value)}/>
        </Col>
      </Row>
      <br />
      <Row>
        <Form.Label column lg={2}>
          SALARY
        </Form.Label>
        <Col>
          <Form.Control type="text" placeholder="Salary" value={salary} onChange={(e)=> Setsalary(e.target.value)} />
            <div className='d-flex justify-content-center'>
           <Button variant="success" type='submit'>SAVE</Button>
           </div>
        </Col>
        
      </Row>
      <br />
      </Form>
      
    </div>
  )
}

export default EditForm
