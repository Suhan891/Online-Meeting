import {createContext} from "react"
import axios from 'axios';

export const AuthContext = createContext({})

const client = axios.create({
    baseUrl: "http://localhost:8081/api/v1/users"
})

export const AuthProvider = ({children}) =>{
    const authContext = useContext(AuthContext);

    const [userData, setuserData] = useState(authContext);

    const router = useNavigate();

    const handleRegister = async ({name,username,password}) =>{
        try{
            let request = await client.post('/register',{
                name: name,
                username: username,
                password: password
            }) 

            if(request.status === httpStatus.CREATE){
                return reqest.data.message
            }
        } catch(error) {
            throw error;
        }
    }
    const data = {
        userData, setuserData, handleRegister
    }
    return (
        <AuthContext.Provider value={data}>
            {children}
        </AuthContextProvider>
    )
}