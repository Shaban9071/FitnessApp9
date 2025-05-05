import React, { useState } from "react";
import { ImageBackground,} from "react-native"
import {  appstyle, colour } from "../../services";
import {
    heightPercentageToDP as responsiveheight, responsiveFont,
    widthPercentageToDP as responsivewidth
} from "react-native-responsive-hook";

import Modal from "react-native-modal"
import { Spacer, Wrapper, TextInputs, Text, Success, Infomodal,Button } from "../../components"
import { Icon } from "@rneui/base";

const Download = ({ item, setdownload }) => {


    const [info, setinfo] = useState(false)
    const [mainmodal, setmainmodal] = useState(true)
    const [purchase, setpurchase] = useState(false)


    const handleinfo = () => {
        setmainmodal(false)
        setinfo(true)
    }

    const handlecontinue = () => {
        setmainmodal(false)
        setinfo(false)
        setdownload(false)

    }
    const handlecancle = () => {
        setdownload(false)
        setmainmodal(false)

    }




    return (
        <Wrapper isflex1>

            <Wrapper isDownloadModalView>
                <Spacer islarge />
                <Text isRedBoldLarge isBlack>Download Video</Text>

                <ImageBackground source={item.workout} style={appstyle.DownloadModalimgview} imageStyle={{ borderRadius: responsivewidth(6)}}>
                    <Wrapper isDownloadPLayIconView>
                        <Icon name="play" type="material-community" size={40} color={colour.darkpink} style={{ padding: responsivewidth(1) }} />
                    </Wrapper>
                </ImageBackground>
                <Spacer isregulars />
                <Text isRedBoldLarge isBlack >$5.99 to buy</Text>
                <Spacer isregular />
                <Button name={"More info"} bgcolor={"Dark-pink"} color={colour.white} onpress={handleinfo} />
                <Spacer isregular />
                <TextInputs placeholder={"032790***"} uppertext={"Payment Method"} noTouchable={true} icon={true}
                    firsticon={"chevron-right"}
                    secondicon={"chevron-down"}
                    type={"feather"}
                />
                <Spacer isregular />
                <Button name={"Buy Now"} bgcolor={"gradient"} color={colour.white} onpress={() => setpurchase(true)} />
                <Spacer issmall />
                <Button name={"Cancle"} bgcolor={"white"} border={colour.bordersilver} color={colour.blue} onpress={handlecancle} />
            </Wrapper>
            <Modal isVisible={info} style={{ margin: 0 }} animationInTiming={800}>
                <Infomodal handlecontinue={handlecontinue} />
            </Modal>
            <Modal isVisible={purchase} animationInTiming={800} style={{ margin: 0 }}>
                <Success name={"You have been purchased successfully !"} onpress={() => setdownload(false)} />
            </Modal>



        </Wrapper>
    )
} 
export default Download;