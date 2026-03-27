
import { Box, TextField, Button } from "@mui/material"

export interface SignUpData {
    usage?: "email" | "username",
    data: string,
    password: string,
}

interface Props {
    onLoginPageChange: (loginPage: undefined | "login" | "register" | "verify") => void,
    
    onSignUp: (sign_up_data: SignUpData) => void,
}

const Register = (
    {
        /* ... */
    }: Props
) => {
    return (
        <>
            Register
        </>
    )
}

export default Register
