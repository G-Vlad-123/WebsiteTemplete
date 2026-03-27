
import { Box, styled } from "@mui/material"

interface Props {
    toolbarHeight: number | string,
    footerHeight: number | string,
    openMenuWidth: number | string,

    gap: string,

    menuColor?: string,
    menuColorUnselected?: string,
    menuColorSelected?: string,

    footerColor?: string,

    menuList?: React.ReactNode[],
    footerList?: React.ReactNode[],

    children?: React.ReactNode[],
}

const Body = (
    {
        toolbarHeight,
        footerHeight,
        openMenuWidth,

        gap,

        menuColor,
        menuColorUnselected,
        menuColorSelected,

        footerColor,

        menuList,
        footerList,

        children,
    }: Props
) => {
    if (menuColorUnselected === undefined) {
        menuColorUnselected = menuColor
    }

    if (menuColorSelected === undefined) {
        menuColorSelected = menuColor
    }
    // const halfLife = 0.4

    // if (menuOpen) {
    //     setMenuWidth(1.0 + (menuWidth - 1.0)*Math.pow(2.0, -deltaTime/halfLife))
    // } else {
    //     setMenuWidth(menuWidth*Math.pow(2.0, -deltaTime/halfLife))
    // }

    const BodyBox = styled(Box)(
        {
            backgroundColor: "green",
            position: "relative",

            minHeight: `calc(100vh - ${toolbarHeight})`,
            height: `calc(100% - ${toolbarHeight}`,
        }
    )

    const Menu = styled(Box)(
        {
            position: "absolute",

            display: "flex",
            flexDirection: "column",
            overflowY: "scroll",
            overflowX: "hidden",
            scrollbarWidth: "none",

            alignItems: "flex-start",
            gap: gap,

            backgroundColor: menuColorUnselected,

            paddingTop: gap,
            paddingLeft: "1ch",
            width: "0",
            height: `calc(100% - ${gap})`,

            transition: "0.25s",

            ":hover": {
                paddingLeft: "2ch",
                width: openMenuWidth,
                backgroundColor: menuColorSelected,
            },
        }
    )

    const Page = styled(Box)(
        {
            position: "absolute",

            display: "flex",
            flexDirection: "column",
            alignItems: "center",

            overflowY: "scroll",
            overflowX: "visible",

            width: "100%",

            gap: gap,
        }
    )

    const Footer = styled(Box)(
        {
            display: "flex",

            position: "sticky",

            bottom: `calc(0ch - ${footerHeight})`,
            
            height: footerHeight,
            width: "calc(100vw - 0.1ch)",
            // marginLeft: "0.5ch",
            
            marginTop: "1ch",

            backgroundColor: footerColor,
        }
    )

    return (
        <>
            <BodyBox>
                <Page>
                    <Box sx={{height: `calc(100vh - ${footerHeight})`}}>
                        {/* <Button>Menu</Button> */}
                        {children}
                        <Footer>
                            <>{/* here because it removes an error for some reason */}</>
                            {footerList}
                        </Footer>
                    </Box>
                </Page>
                <Menu>
                    <>{/* here because it removes an error for some reason */}</> 
                    {menuList}
                </Menu>
            </BodyBox>
        </>
    )
}

export default Body
