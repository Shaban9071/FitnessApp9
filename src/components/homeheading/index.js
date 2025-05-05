import React from "react";
import {
    TouchableOpacity
} from "react-native"
import LinearGradient from "react-native-linear-gradient";
import { colour, boxGradient, images, appstyle } from "../../services";
import { useNavigation } from "@react-navigation/native";
import { Wrapper, Image } from "../../components";
import { Icon } from "@rneui/base";
const Homeheading = () => {
    const navigation = useNavigation();
    return (

        <>
            <Wrapper isRowdirection isJustifySpaceBetween isAligncenter isMarginHorizantalReg>
                <Image source={images.homelogo} isHomeLogo />
                <Wrapper isRowdirection isAligncenter  >
                    <TouchableOpacity onPress={() => navigation.navigate("notifications")}>
                        <Wrapper isNotificationView >
                            <Icon name={'notifications'} type="material" size={22} color={colour.textcolour} />
                        </Wrapper>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => navigation.navigate("Account")}>
                        <LinearGradient
                            colors={boxGradient.colors}
                            end={boxGradient.end}
                            start={boxGradient.start}
                            style={appstyle.ProfileLinearBoader}
                        >
                            <Wrapper isProfileBoader>
                                <Image source={images.onboarding2} isHeadingProfile />
                                <Wrapper isHeadingMenuiconview>
                                    <Icon type="material" name={'menu'} size={12}  color={colour.blue }/>
                                </Wrapper>

                            </Wrapper>
                        </LinearGradient>
                    </TouchableOpacity>
                </Wrapper>
            </Wrapper>
            <Wrapper isBoarderLine />


        </>
    )

}


export default Homeheading;