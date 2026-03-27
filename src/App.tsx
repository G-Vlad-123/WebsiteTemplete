
import { Children, useState } from 'react'
import Toolbar from './Toolbar'
import Body from './Body'
import { Button, styled } from '@mui/material'
import Account from './Account'

type Login = undefined | "login" | "register" | "verify"

const App = () => {
  // temp
  var ls = [<div>Start</ div>]
  for(var i = 1; i <= 100; i += 1) {
    ls.push(
      <div>{i}</div>
    )
  }
  ls.push(<div>Last</div>)

  const LoginButton = styled(Button)(
    {
      backgroundColor: 'lightblue',
    }
  )

  // settings
  const toolbarLeft = Children.toArray(
    <>
      <div>hi</div>
      <div>hi</div>
      <div>hello</div>
      <div>hi</div>
      <div>hi</div>
      <div>hello</div>
      <div>hi</div>
      <div>hi</div>
    </>
  )

  const toolbarRight = Children.toArray(
    <>
      <div>hello</div>
      <div>hi</div>
      <LoginButton onClick={() => { setLogin("login") }}> Sign In </LoginButton>
      <LoginButton onClick={() => { setLogin("register") }}> Sign Up </LoginButton>
    </>
  )

  const menu = Children.toArray(
    <>
      <div>Start</div>
      <div>hello</div>
      <div>hi</div>
      <div>hello</div>
      <div>hi</div>
      <div>hello</div>
      <div>hi</div>
      <div>hello</div>
      <div>hi</div>
      <div>hello</div>
      <div>hi</div>
      <div>hello</div>
      <div>hi</div>
      <div>hello</div>
      <div>hi</div>
      <div>hello</div>
      <div>hi</div>
      <div>hello</div>
      <div>hi</div>
      <div>hello</div>
      <div>hi</div>
      <div>hello</div>
      <div>hi</div>
      <div>hello</div>
      <div>hi</div>
      <div>hello</div>
      <div>hi</div>
      <div>hello</div>
      <div>hi</div>
      <div>hello</div>
      <div>hi</div>
      <div>Last</div>
    </>
  )

  const toolbarHeight = "3rem"
  const footerHeight = "3rem"

  // code
  
  const [login, setLogin] = useState<Login>(undefined);

  return (
    <>
      <Toolbar
        height={toolbarHeight}
        padding='2ch'
        gap='1ch'
        color='yellow'
        leftList={toolbarLeft}
        rightList={toolbarRight}
      >
        Hello!
      </Toolbar>
      <Body
        toolbarHeight={toolbarHeight}
        footerHeight={footerHeight}

        openMenuWidth="20%"

        menuColorSelected='lime'
        menuColorUnselected='red'
        menuList={menu}

        footerColor='blue'

        gap="0.5rem"
      >
        {ls}
      </Body>
        <Account
          color="lightpink"
          offsetDown={toolbarHeight}
          loginPage={login}
          onLoginPageChange={(login) => { setLogin(login) }}
        />
    </>
  )
}

export default App
