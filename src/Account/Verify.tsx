
import { Box, TextField, Button } from "@mui/material"

export interface VerifyData {
    usage?: "email" | "username",
    data: string,
}

interface Props {
    onLoginPageChange: (loginPage: undefined | "login" | "register" | "verify") => void,
    
    onVerify: (verify_data: VerifyData) => void,
}

const Verify = (
    {
        /* ... */
    }: Props
) => {
    return (
        <>
            Verify
        </>
    )
}

export default Verify
