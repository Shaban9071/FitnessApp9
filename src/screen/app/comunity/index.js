import React from "react";
import { TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { colour, images } from "../../../services";
import { Homeheading, Spacer, Text, Wrapper } from "../../../components";
import { Icon } from "@rneui/base";
import Image from "../../../components/image";

const Community = () => {
  const navigation = useNavigation();

  const announcement = [
    {
      id: 1,
      image: images.annoucement1,
      text: "Hi everyone the LINDA ACTIVE custom viewer workout raffle submission are now open",
    },
    {
      id: 2,
      image: images.annoucement2,
      text: "M WALL! Your LINDA ACTIVE custom workout is ready! You wanted a cheerleader style aerobics I have",
    },
    {
      id: 3,
      image: images.annoucement3,
    },
  ];

  const Announcement = ({ item }) => {
    return (
      <Wrapper isMarginHorizantalMed  >
        <Image source={item.image} isCommuityImage />
        <Spacer issmall />
        {item.text && (
          <>
           
            <Text isPopinRegTiny isDarkSilver>{item.text}</Text>
            <Spacer issmall />
            <Wrapper isRowdirection isJustifySpaceBetween>
              <TouchableOpacity
                style={{ flexDirection: "row" }}
                onPress={() => navigation.navigate("AnnouncementDetail", { item })}
              >
                <Wrapper isRowdirection isAligncenter>
                  <Icon type="material" name="sms" size={18} color={colour.darkpink} />
                  <Spacer issmall horizantal />
                  <Text isPopinRegTiny isDarkPink>10 comments</Text>
                </Wrapper>
              </TouchableOpacity>
              <Text isDarkSilver isPopinRegTiny>2 min ago</Text>
            
            </Wrapper>
            <Spacer issmall />
          </>
        )}
      </Wrapper>
    );
  };
  

  return (
    <Wrapper isflex1 isBgWhite>
      <Homeheading />
      <Spacer issmall />
      <Wrapper isRowdirection isAligncenter isMarginHorizantalMed>
        <Text isLatoBoldxL isBlack>Announcements</Text>
           <Image source={images.catlogo}  isHomeHeading />
      </Wrapper>
      <Spacer issmallplus />
      {announcement.map((item) => (
        <Announcement key={item.id} item={item} />
      ))}

    </Wrapper>
  );
};

export default Community;
