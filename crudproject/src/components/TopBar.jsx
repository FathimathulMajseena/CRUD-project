import React from 'react'
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import Button from 'react-bootstrap/Button';
import Table from 'react-bootstrap/Table';
import { Link } from 'react-router-dom';

function TopBar() {
  return (
    <div>
  
      <Navbar className="bg-primary">
      <Container>
        <Navbar.Brand href ="#home" className='text-white'>EMPLOYMENT-CRUD</Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse className="justify-content-end">
<Button as={Link} to='/register' variant="secondary">ADD NEW</Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    
      
    </div>
  )
}

export default TopBar
