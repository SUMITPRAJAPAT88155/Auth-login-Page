import React, { useContext } from 'react'
import UserContex from '../Context/UserContext'

function Profile() {
    const {user}=useContext(UserContex)

 if(!user)return<div>plese login</div>
 return <div> wellcome {user.username}</div>
  
}

export default Profile
