import React from 'react';
import { Link } from 'react-router';

const Users = ({users,setUsers}) => {
    
    const handleAddUser=(e)=>{
        e.preventDefault();
        const name= e.target.name.value;
        const email= e.target.email.value;
        console.log({name,email});
        const newUser={name,email};

        e.target.reset();

        // save data to database
        fetch('http://localhost:3000/users',{
            method:'POST',
            headers:{
                'content-type':'application/json'
            },
            body: JSON.stringify(newUser)
        })
        .then(res=> res.json())
        .then(data=>{
            console.log('After saving data',data);
            if (data.insertedId) {
                newUser._id =data.insertedId;
                const newUsers= [...users,newUser];
                setUsers(newUsers)
                alert('users added successfully')               
            }
        })
    }

    const handleDeleteUser=(id)=>{
        console.log('deleteUser',id);
        fetch(`http://localhost:3000/users/${id}`,{
            method: 'DELETE'
        })
        .then(res=> res.json())
        .then(data=>{
            console.log("after delete",data);
            if(data.deletedCount){
                alert("user deleted");
                const remaning= users.filter(user=> user._id !== id);
                setUsers(remaning);
            }
            
        })
        
    }

    return (
        <div>
            <div className='bg-gray-400 text-white p-5'>
                <h1>add user</h1>
                <form onSubmit={handleAddUser}>
                    <input type="text" name="name" id="" placeholder='name' className='bg-white text-black'/>
                    <br />
                    <br />
                    <input type="email" name="email" id="" placeholder='email' className='bg-white text-black'/>
                    <br />
                    <button className='bg-gray-900 p-2 mt-5'>Add USer</button>
                </form>
            </div>
            <div className='bg-green-500 mt-10'>
                {
                    users.map(user=>
                        <p className='text-2xl mt-2 text-gray-700 p-1' key={user._id}> {user.name}:{user.email}
                        <Link className='btn mx-5' to={`/users/${user._id}`}>Details</Link>

                        <Link className='btn btn-accent mr-2' to={`/update/${user._id}`}>Update</Link>
                         <button className='cursor-pointer btn' onClick={()=>handleDeleteUser(user._id)}>❌</button></p>
                    )
                }
            </div>
        </div>
    );
};

export default Users;