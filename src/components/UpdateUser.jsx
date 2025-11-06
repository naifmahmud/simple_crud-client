import React from 'react';
import { useLoaderData, useNavigate } from 'react-router';

const UpdateUser = () => {

    const navigate= useNavigate();


    const user= useLoaderData();
    // console.log(user);
    
    const hanldeUpdate=(e)=>{
        e.preventDefault();
        const name= e.target.name.value;
        const email= e.target.email.value;
        // console.log({name,email});
        const updateUser={name,email};

               
        
        // send data to server
        fetch(`http://localhost:3000/users/${user._id}`,{
            method: 'PATCH',
            headers:{
                'content-type':'application/json'
            },
            body: JSON.stringify(updateUser),
        })
        .then(res=> res.json())
        .then(data=> {
            console.log('after update',data);  
            if(data.modifiedCount) {
                alert('User modiified')
            }         
        })
    }
    return (
        <div className='bg-gray-800 p-5'>
           <h2 className='text-white'>Update user info</h2>
           <form className=' p-5 my-5' onSubmit={hanldeUpdate}>
            <input type="text" name='name' defaultValue={user.name} className='bg-white mb-5'  />
            <br />
            <input type="email" name="email" defaultValue={user.email} id=""  className='bg-white' /> <br />
           <button className='btn btn-primary'>Update</button>
           </form>

           <button onClick={()=>navigate(-1)} className='btn'>Go back</button>
        </div>
    );
};

export default UpdateUser;