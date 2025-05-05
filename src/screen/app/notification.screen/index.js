import React from "react";
import { Heading, Spacer } from "../../../components";
import { useNavigation } from "@react-navigation/native";
import { useResponsive, responsiveFont, heightPercentageToDP as responsiveheight, widthPercentageToDP as responsivewidth, heightPercentageToDP, widthPercentageToDP } from "react-native-responsive-hook";
import { colour, images } from "../../../services";
import { Wrapper, Text, Image, ScrollView } from "../../../components";
import { Icon } from "@rneui/base";



const Notifications = () => {
    const Todaynotify = [{ image: images.notifipic1, id: 1 }, { image: images.notifipic2, id: 2 }, { image: images.notifipic1, id: 3 }, { image: images.notifipic2, id: 4 }]

    const yesterdaynotify = [{ image: images.notifipic3, id: 1 }, { image: images.notifipic1, id: 2 }, { image: images.notifipic1, id: 3 }, { image: images.notifipic1, id: 4 }, { image: images.notifipic2, id: 5 }]

    const navigation = useNavigation();

    const Todaylist = ({ item, index }) => {
        return (
            <Wrapper isListview style={{ backgroundColor: (index === 0 || index === 1) ? 'rgba(0, 115, 230, 0.05)' : 'transparent', borderTopRightRadius: index === 0 ? responsivewidth(4) : null, borderTopLeftRadius: index === 0 ? responsivewidth(4) : null, borderBottomLeftRadius: index === 3 ? responsivewidth(4) : null, borderBottomRightRadius: index === 3 ? responsivewidth(4) : null }}>
                <Image source={item.image} isNotificationImage />
                <Wrapper isMarginHorizantalSmall>
                    <Text textcolor isRobotoRegReg>Lorem ipsum dolor sit amet,conse...</Text>
                    <Text isRobotoRegTiny isDarkSilver>Ut sodales,ex sit amit consectetur accumsan, nibh ex</Text>
                    <Text isRobotoRegTiny isDarkSilver>sollicitudin metus, volupat lacinia arcu nibh vel ante. Pr..</Text>
                    <Text isRobotoRegtinyminus isgrey>9:34 am</Text>
                </Wrapper>
                <Icon name={'chevron-right'} type="material-community" size={responsiveFont(18)} color={colour.black} />
            </Wrapper >
        )
    }

    const Yesterdaylist = ({ item, index }) => {
        return (
            <Wrapper isListview style={{ borderTopRightRadius: index === 0 ? responsivewidth(4) : null, borderTopLeftRadius: index === 0 ? responsivewidth(4) : null, borderBottomLeftRadius: index === 4 ? responsivewidth(4) : null, borderBottomRightRadius: index === 4 ? responsivewidth(4) : null }}>
                <Image source={item.image} isNotificationImage />
                <Wrapper isMarginHorizantalSmall>
                    <Text textcolor isRobotoRegReg>Lorem ipsum dolor sit amet,conse...</Text>
                    <Text isRobotoRegTiny isDarkSilver>Ut sodales,ex sit amit consectetur accumsan, nibh ex</Text>
                    <Text isRobotoRegTiny isDarkSilver>sollicitudin metus, volupat lacinia arcu nibh vel ante. Pr..</Text>
                    <Text isRobotoRegtinyminus isgrey>9:34 am</Text>
                </Wrapper>

                <Icon name={'chevron-right'} size={responsiveFont(18)} color={colour.black} type="material-community" />

            </Wrapper>
        )

    }

    return (
        <Wrapper isBgWhite isflex1>
            <Heading heading={'Notifications'} onPress={() => navigation.goBack()} />
            <ScrollView>
                <Spacer issmall />
                <Wrapper isMarginLeftReg isPaddingVerTiny>
                    <Text isMonteseratboldxl textcolor>Today</Text>
                </Wrapper>
                <Wrapper isAligncenter>
                    {
                        Todaynotify ? Todaynotify.map((item, index) => <Todaylist item={item} index={index} />) : <Text>Loading...</Text>
                    }
                </Wrapper>
                <Spacer isregular />
                <Wrapper isMarginLeftReg isPaddingVerTiny>
                    <Text isMonteseratboldxl textcolor>Yesterday</Text>
                </Wrapper>
                <Wrapper isAligncenter >
                    {
                        yesterdaynotify ? yesterdaynotify.map((item, index) => <Yesterdaylist item={item} index={index} />) : <Text>Loading...</Text>
                    }
                </Wrapper>
            </ScrollView>
            <Spacer issmallplus />
        </Wrapper>
    )
}
export default Notifications;