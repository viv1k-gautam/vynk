import axios from "axios";  


import { createContext, useState, useEffect } from 'react';

export const UserContext = createContext({})

export function UserContextProvider({children}) {
    const [user, setUser] = useState(null);
    useEffect(() => {
        let active = true;
        axios.get('/profile')
            .then(({ data }) => {
                if (active) setUser((currentUser) => currentUser || data);
            })
            .catch(() => {
                if (active) setUser((currentUser) => currentUser || null);
            });

        return () => { active = false; };
    }, []);
  
    return (
        <UserContext.Provider value={{user, setUser}}>
            {children}
        </UserContext.Provider>
    )   
}
