import React from "react";
import { colour, images } from "../../services"; import { Button, Wrapper, Text, Spacer, Image } from "../../components"
const Success = ({ onpress, name }) => {
    return (
        <Wrapper isSuccessModalView>
            <Spacer isxlarge />
            <Image source={images.check} isSuccesmdalImage />
            <Spacer isregular />
            <Wrapper isMarginHorizantalSmall>
                <Text textcolor isRedBoldLarge isAlligncenter >{name}</Text>
            </Wrapper>
            <Spacer isregular />
            <Button name={"Continue"} bgcolor={"gradient"} color={colour.white} onpress={onpress} />
        </Wrapper>
    )
}

export default Success;