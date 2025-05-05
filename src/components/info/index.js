import React from "react";
import { colour, images } from "../../services";
import { Text, Image, Wrapper, Spacer, Button } from "../../components";
const Infomodal = ({ handlecontinue }) => {
    return (
        <Wrapper isInfoModal>
            <Spacer isregular />
            <Image source={images.infocircle} isInfoModalImage />

            <Wrapper isMarginHorizantalMed isMarginVerRegular>
                <Text isRedBoldMed isBlack isAlligncenter>"Permanent own this video even if you cancle your subscription.You will recieve the electronic downloadable version of this video to copy onto and view with any compatibale device.Once Downloaded,you will not need an internet connection to view it </Text>
            </Wrapper>
            <Button name={"Continue"} bgcolor={"gradient"} color={colour.white} onpress={handlecontinue} />

        </Wrapper>
    )
}
export default Infomodal;