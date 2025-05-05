import React from "react";
import { useRoute, useNavigation } from "@react-navigation/native";
import { Icon } from "@rneui/base";
import { useResponsive, responsiveFont, heightPercentageToDP as responsiveheight, widthPercentageToDP as responsivewidth, heightPercentageToDP, widthPercentageToDP } from "react-native-responsive-hook";
import { Wrapper, Spacer, Text, TextInputs, Heading, Comments } from "../../../components";
import Image from "../../../components/image";
import { colour } from "../../../services";

const AnnouncementDetail = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { item } = route.params;

  return (
    <Wrapper isflex1 isBgWhite>
      <Heading heading="Announcement" onPress={() => navigation.goBack()} />
      <Wrapper isAligncenter>
        <Image source={item.image} isCommuityImage />
        <Spacer issmall />

        {item.text && (
          <Wrapper isMarginHorizantalRegPlus>
            <Text isPopinRegTiny isDarkSilver>{item.text}</Text>
          </Wrapper>
        )}
      </Wrapper>
      <Spacer istiny />
      <Wrapper isJustifySpaceBetween isRowdirection isMarginHorizantalMed>
        <Wrapper isRowdirection isAligncenter>
          <Icon name="sms" type="material" size={18} color={colour.darkpink} />
          <Spacer issmall horizantal />
          <Text isPopinRegTiny isDarkPink>10 comments</Text>
        </Wrapper>
        <Text isDarkSilver isPopinRegTiny>2 min ago</Text>
      </Wrapper>
      <Spacer issmall />
      <Wrapper isAligncenter>
        <Wrapper isCommentsModalView>
          <Wrapper isMarginVerSmall isMarginLeftReg>
            <Text isPopinSBSmallp isBlack>24 COMMENTS</Text>
          </Wrapper>
          <Wrapper isbgsilver height={responsiveheight(0.3)} />
          <Comments />
          <Wrapper isAligncenter isJustifycenter isBgWhite height={responsiveheight(7)}>
            <TextInputs
              placeholder="Message"
              type="material-community"
              commentsicon={true}
            />
          </Wrapper>
          <Spacer isxxlarge />
          <Spacer islarge />
        </Wrapper>
      </Wrapper>
    </Wrapper>
  );
};

export default AnnouncementDetail;
