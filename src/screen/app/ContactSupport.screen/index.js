import React, { useState } from "react";
import {   StyleSheet, TextInput } from "react-native"
import Icon from "react-native-vector-icons/MaterialIcons"
import { useResponsive, heightPercentageToDP as responsiveheight, widthPercentageToDP as responsivewidth, heightPercentageToDP, widthPercentageToDP, responsiveFont } from "react-native-responsive-hook";
import { useNavigation } from "@react-navigation/native";
import { appFonts, appstyle, colour, images } from "../../../services";
import Modal from "react-native-modal"
import { Success, Button, Heading, Wrapper, Text, Spacer,Image } from "../../../components";

const ContactSupport = () => {
    const navigation = useNavigation();


    const data = [
        { type: "icon", name: "mail", source: null },
        { type: "image", source: images.facebook },
        { type: "image", source: images.instagram },
        { type: "image", source: images.youtubelogo },
    ]


    const [messagemodal, setmessagemodal] = useState(false)

    const handlemessage = () => {
        setmessagemodal(false)
        navigation.goBack()
    }



    const [value, setValue] = useState('');

    return (
        <Wrapper isflex1 isBgWhite>
            <Heading heading={"Contact Support"} onPress={() => navigation.goBack()} />
            <Wrapper isAligncenter>
                <Spacer isxlarge />
                <Text isPopinBoldMed isBlack>Contact Linda</Text>
                <Spacer isregular />
                <Wrapper isRowdirection>
                    {
                        data.map((item, index) => (
                            item.type === "icon" ? (
                                <Icon
                                    key={index}
                                    name={item.name}
                                    size={28}
                                    color={colour.darkpink}
                                    
                                />
                            ) : (
                                <Image
                                    key={index}
                                    source={item.source}

                                    isSupportLogoImage
                                   
                                />
                            )
                        ))
                    }
                </Wrapper>
                <Spacer islarge />
                <Text isPopinBoldMed isBlack>Or</Text>
            </Wrapper>
            <Spacer ismedium />
            <Wrapper isMarginLeftMedium>
                <Text textcolor isRedRegSmall>Write me a message</Text>
                <Spacer istiny />
            </Wrapper>
            <Wrapper isAligncenter>

                <Wrapper >



                    <TextInput
                        onChangeText={setValue}
                        value={value}
                        numberOfLines={7}
                        multiline={true}
                        style={appstyle.SupportTextinputview}
                        placeholderTextColor={colour.bordersilver}

                    />




                    {
                        value === '' && (
                            <Text isPlaceholderdefaulttext isDarkSilver pointerEvents="none" >
                                Type here...
                            </Text>
                        )
                    }

                </Wrapper>



            </Wrapper>
            <Spacer ismedium />
            <Button bgcolor={"gradient"} name={'Send Message'} color={colour.white} onpress={() => setmessagemodal(true)} />

            <Modal isVisible={messagemodal} style={{ margin: 0 }} animationInTiming={800}>

                <Success name={'Your message has been sent to Linda successfully!'} onpress={handlemessage} />

            </Modal>
        </Wrapper>
    )
}
 

export default ContactSupport;