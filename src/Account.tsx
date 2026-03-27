import { Box, Button, styled } from "@mui/material";
import Login, { type SignInData } from "./Account/Login";
import Register, { type SignUpData } from "./Account/Register";
import Verify, { type VerifyData } from "./Account/Verify";

interface Props {
    loginPage: undefined | "login" | "register" | "verify",

    onLoginPageChange: (loginPage: undefined | "login" | "register" | "verify") => void,
    
    onSignIn: (sign_in_data: SignInData) => void,
    onSignUp: (sign_up_data: SignUpData) => void,
    onVerify: (verify_data: VerifyData) => void,

    offsetDown?: string,

    color: string,
}

const Account = (
    {
        loginPage,

        onLoginPageChange,

        onSignIn,
        onSignUp,
        onVerify,

        offsetDown,

        color,
    }: Props
) => {
    var child = undefined;

    switch (loginPage) {
        case "login":
            child = <Login
                onSignIn={onSignIn}
                onLoginPageChange={onLoginPageChange}
            />
            break
        case "register":
            child = <Register
                onSignUp={onSignUp}
                onLoginPageChange={onLoginPageChange}
            />
            break
        case "verify":
            child = <Verify
                onVerify={onVerify}
                onLoginPageChange={onLoginPageChange}
            />
            break
    }

    const AccountBox = styled(Box)(
        {
            position: "absolute",

            right: "0.5rem",
            top: `calc(0.5rem + ${offsetDown})`,

            borderRadius: "0.56em",

            width: "45%",
            height: "50%",
            backgroundColor: color,

            transition: "0.25s",

            ":hover": {
                right: "0.25rem",
                top: `calc(0.25rem + ${offsetDown})`,

                width: "calc(45% + 0.5rem)",
                height: "calc(50% + 0.5rem)",
            }
        }
    )

    const CloseButton = styled(Button)(
        {
            position: "absolute",

            right: "0%",

            width: "5vh",
            height: "5vh",

            backgroundColor: `color-mix(blue #000000 0.1)`,

            borderRadius: "20%",

            fontSize: "0.5rem",
        }
    )

    if (child !== undefined) {
        return (
            <AccountBox>
                <CloseButton onClick={() => { onLoginPageChange(undefined) }}>✖️</CloseButton>
                {child}
            </AccountBox>
        )
    }

    return <div />
}

export default Account
