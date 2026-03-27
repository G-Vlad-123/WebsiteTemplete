
import { Box, TextField, Button, Typography, styled } from "@mui/material"
import { useState } from "react"

export interface SignInData {
    username: string,
    email: string,
    password: string,

    birthday?: {
        day?: number,
        month: string,
        year: number,
    }
}

interface Props {
    onLoginPageChange: (loginPage: undefined | "login" | "register" | "verify") => void,
    
    onSignIn: (sign_in_data: SignInData) => void,

    textFieldColor?: string,
    buttonColor?: string,
}

const Login = (
    {
        onLoginPageChange,
        onSignIn,

        textFieldColor,
        buttonColor,
    }: Props
) => {
    const LoginBox = styled(Box)(
        {
            display: "flex",
            flexDirection: "column",

            width: "100%",
            height: "100%",

            justifyContent: "center",
            alignItems: "center",

            gap: "0.2em",

            ":user-invalid": {}
        }
    )

    const LoginButton = styled(Button)(
        {
            backgroundColor: buttonColor,
        }
    )

    const LoginTextField = styled(TextField)(
        {
            backgroundColor: textFieldColor,
        }
    )

    const [username, setUsername] = useState<string>("")
    const [email, setEmail] = useState<string>("")
    const [password, setPassword] = useState<string>("")

    const handleFail = ( errorMsg: string ) => {
        console.log(errorMsg);
        /// TODO show this error to the user
    }

    const handleLogin = () => {
        if (username === "") {
            return handleFail("No username provided!")
        }

        if (email === "") {
            return handleFail("No email provided!")
        }

        if (password === "") {
            return handleFail("No password provided!")
        }

        onSignIn(
            {
                username: username,
                email: email,
                password: password,
            }
        )
    }

    return (
        <LoginBox>

            <Typography variant="h5" component="h1" textAlign="center" fontWeight="bold">
                Log in!
            </Typography>

            <LoginTextField
                onChange={
                    (field) => {
                        setUsername(field.target.value)
                    }
                }
                placeholder="username"
                size="small"
            />

            <LoginTextField
                onChange={
                    (field) => {
                        setEmail(field.target.value)
                    }
                }
                placeholder="email"
                size="small"
            />

            <LoginTextField
                onChange={
                    (field) => {
                        setPassword(field.target.value)
                    }
                }
                placeholder="password"
                size="small"
            />

            <LoginButton onClick={handleLogin}>submit</LoginButton>

        </LoginBox>
    )
}

export default Login
