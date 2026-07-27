import { jwtDecode } from "jwt-decode";
import { createContext, useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

// Create context - special hook thal allows variables, function to be available globally/anywhere
export const AuthContext = createContext()

export const AuthProvider = ({children}) => {
    // Allows programatic navigation from one component to another based on their path
    const navigate = useNavigate()

    // Initial state auth by loading the token
    const [token, setToken] = useState(
        ()=>localStorage.getItem("access_token") || ""
    )

    const[user, setUser] = useState(
        ()=>{
            try
            {
                const stored = localStorage.getItem("user")
                return stored ? JSON.parse(stored): null;
            }
            catch (error)
            {
                return error
            }
        }
    )

    // logout function - clears all the data from the localstorage and take you back to the login component
    // Dependancy are passsed to the callback so as to be accessible
    const Logout = useCallback(() => {
        localStorage.removeItem("access_token")
        localStorage.removeItem("user")
        localStorage.removeItem("refresh")

        setToken("")
        setUser(null)
        navigate("/login")
    }, [navigate]) 


    // Checking if the token is expired
    // run anytime token changes
    // the jwt-decode will check the expiry
    useEffect(() => {
        if (!token) return
        
        try 
        {
            // Decode the access token which was stored inthe local storage which came from the backend
            const decode = jwtDecode(token)

            const isExpired = decode.exp*1000<Date.now()
        } catch (error) {
            Logout()            
        }
    }, [token,Logout])

    // Provider value - global value
    // Everything inside the "value" becomes accessible in tha app
    return(
        <AuthContext.Provider
        value={{
            token, 
            setToken,
            user,
            setUser
        }}>
            {children}
        </AuthContext.Provider>
    )

}