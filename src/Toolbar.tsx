
import { Box, List, styled } from "@mui/material"

interface Params {
    height?: number | string,
    color?: string,
    gap?: string,
    padding?: string,

    leftList?: React.ReactNode[],
    rightList?: React.ReactNode[],

    children?: React.ReactNode,
}

const Toolbar = (
    {
        height,
        color,
        gap,
        padding,

        leftList,
        rightList,
        
        children, // elementul din mijloc
    }: Params
) => {
    const ToolbarBox = styled(Box)(
        {
            width: "100%",
            height: height,
            backgroundColor: color,

            display: "flex",

            justifyContent: "space-between",
            alignItems: "center",
        }
    )

    const LeftList = styled(List)(
        {
            display: "flex",
            alignContent: "center",
            paddingLeft: padding,
            gap: gap,
        }
    )

    const RightList = styled(List)(
        {
            display: "flex",
            alignContent: "center",
            gap: gap,
            paddingRight: padding,
        }
    )

    return (
        <>
            <ToolbarBox>
                <LeftList>
                    {leftList}
                </LeftList>
                <div>
                    {children}
                </div>
                <RightList>
                    {rightList}
                </RightList>
            </ToolbarBox>
        </>
    )
}

export default Toolbar
