import React from "react";
import UserContex from "./UserContext";
 
const Userprovider=({children})=>{
    const [user,setUser]=React.useState(null)
        return(
            <UserContex.Provider value={{user ,setUser}}>
                {children}
            </UserContex.Provider>
            
            
        )

}
export default Userprovider