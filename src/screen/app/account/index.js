import React from "react";
import { TouchableOpacity } from "react-native"
import { Heading, Spacer, Wrapper, Text, Image } from "../../../components";
import { useResponsive, heightPercentageToDP as responsiveheight, widthPercentageToDP as responsivewidth, heightPercentageToDP, widthPercentageToDP, responsiveFont } from "react-native-responsive-hook";
import { Icon } from '@rneui/base';
import { buttonGradient, colour, images } from "../../../services";
import { useNavigation } from "@react-navigation/native";
import LinearGradient from "react-native-linear-gradient";
import MaskedView from "@react-native-masked-view/masked-view";

const Account = () => {
    const navigation = useNavigation();
    const options = [
        { name: "Profile", icon: "user", id: 1, screen: "Profile", type: "feather" },
        { name: "Edit Goals & Info", icon: "weight", id: 2, screen: "editgoals", type: "material-community" },
        { name: "Change Password", icon: "lock", id: 3, screen: "Changepassword", type: "material-community" },
        { name: "Contact Support", icon: "support-agent", id: 4, screen: "contactsupport", type: "material" },
        { name: "Subscription Plan", icon: "crown-outline", id: 5, screen: "editsubscription", type: "material-community" },
        { name: "Logout", icon: "logout", id: 6, screen: "Logout", type: "material" },
    ]

    const List = ({ item, index }) => {

        const handlepress = () => {
            if (item.name === "Logout") {
                navigation.navigate('auth', { screen: "loginscreen" })
            } else {
                navigation.navigate(item.screen);
            }
        }


        return (
            <TouchableOpacity onPress={handlepress}>
                <Spacer issmall/>
                <Wrapper isAligncenter isRowdirection isJustifySpaceBetween style={{ width: responsivewidth(70) }}>
                    
                    <Wrapper isRowdirection isAligncenter  >
                        {
                            index === 5 ? <LinearGradient
                                colors={[colour.darkpink, colour.darkpink]}
                                end={buttonGradient.end}
                                start={buttonGradient.start}
                                style={{ borderRadius: responsivewidth(4) }}
                            >
                                <Icon name={item.icon} size={responsiveFont(18)} type={item.type} style={{ padding: responsivewidth(1) }} color={colour.white} />
                            </LinearGradient> : <LinearGradient
                                colors={buttonGradient.colors}
                                end={buttonGradient.end}
                                start={buttonGradient.start}
                                style={{ borderRadius: responsivewidth(4) }}
                            >
                                <Icon name={item.icon} size={responsiveFont(20)} type={item.type} style={{ padding: responsivewidth(1) }} color={colour.white} />
                            </LinearGradient>
                        }
                        <Wrapper isMarginLeftSmallplus>
                            <Text isLeaugeRegReg isBlack>{item.name}</Text>
                        </Wrapper>
                    </Wrapper>
                    <MaskedView
                        maskElement={
                            <Icon
                                name={'arrow-right'}
                                size={responsiveFont(30)}
                                color="black"
                                type="material"
                            />
                        }
                        style={{ marginBottom: responsiveheight(2) }}
                    >
                        <LinearGradient
                            colors={[colour.darkpink, colour.skyblue]}
                            start={buttonGradient.start}
                            end={buttonGradient.end}
                            style={{ height: 20, width: 20 }}
                        />
                    </MaskedView>
                </Wrapper>
            </TouchableOpacity>
        )
    }

    return (


        <Wrapper isflex1 isBgWhite  >
            <Heading heading={"Account"} onPress={() => navigation.goBack()} />
            <Wrapper isAligncenter   >
                <Spacer ismedium />
                <Image source={images.profilepic} isProfileImage />
                <Text isPopinBoldMed isBlack>John Doe</Text>
                <Text isPopinLightTiny isBlack>johndoe@example.com</Text>
                <>
                    <Spacer isregular />
                    {
                        options ? <Wrapper>
                            {
                                options.map((item, index) => <List key={item.id} item={item} index={index} />)
                            }

                        </Wrapper> : <Text>Loading</Text>
                    }
                </>
            </Wrapper>

        </Wrapper>
    )
}

export default Account;