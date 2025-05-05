import React, { useState } from "react";
import { ImageBackground, StyleSheet, TouchableOpacity } from "react-native"
import { appstyle, boxGradient, colour, images } from "../../../services";
import { useResponsive, responsiveFont, heightPercentageToDP as responsiveheight, widthPercentageToDP as responsivewidth, heightPercentageToDP, widthPercentageToDP } from "react-native-responsive-hook";
import LinearGradient from "react-native-linear-gradient";
import { Videos, Weeks, Homeheading, Spacer, Wrapper, ScrollView, TextInputs, Text,Image} from "../../../components";
import { GradientBorderView } from "@good-react-native/gradient-border";
import { useNavigation } from "@react-navigation/native";
import { Icon } from "@rneui/base";

const Home = () => {
    const navigation = useNavigation()

    const [search, setsearch] = useState(false)

    const workouts = [
        { id: 1, workout: images.squat1, play: true, headingone: "Split Strenght", headingtwo: "Training" },
        { id: 2, workout: images.jumpingjack2, play: false, headingone: "Split Strenght", headingtwo: "Training" },
        { id: 3, workout: images.backwardlunge3, play: false, headingone: "Split Strenght", headingtwo: "Training" },
        { id: 4, workout: images.squat4, play: true, headingone: "Split Strenght", headingtwo: "Training" },
        { id: 5, workout: images.jumpingjack5, play: false, headingone: "Split Strenght", headingtwo: "Training" },
        { id: 6, workout: images.squat6, play: true, headingone: "Split Strenght", headingtwo: "Training" },
    ];

    const handlepress = (index) => {
        setchoose(index)
    }

    const Challenges = [
        { id: 1, headingname: "Weekly Challenges", Month: false, image: images.weekchallenge },
        { id: 2, headingname: "Monthly Challenges", Month: true, image: images.monchallenge },
        { id: 3, headingname: "", image: images.squatchallenge }
    ];

    const days = [
        { name: "M", id: 1, date: 11 },
        { name: "T", id: 2, date: 14 },
        { name: "W", id: 3, date: 15 },
        { name: "T", id: 4, date: 16 },
        { name: "F", id: 5, date: 16 },
        { name: "S", id: 6, date: 17 },
        { name: "S", id: 7, date: 18 },
    ];

    const [selectedindex, setselectedindex] = useState(1);

    const handleDayPress = (index) => {
        setselectedindex(index);
    };
    return (
        <Wrapper isflex1 isBgWhite>
            <Homeheading />
            <ScrollView   >
                <Wrapper isMarginHorizantalMed >
                    <Wrapper isRowdirection isAligncenter>
                        <Text isLatoBoldxL isBlack>Welcome John Doe!</Text>
                        <Image source={images.catlogo}  isHomeHeading />
                    </Wrapper>
                       <Spacer issmallplus/>
                    <Text isLatoBoldMed isBlack>July 2022</Text>
                    <Spacer isxtiny/>
                    <Weeks
                        daysData={days}
                        selectedDayIndex={selectedindex}
                        onPressDay={handleDayPress}
                    />
                </Wrapper>
                   <Spacer issmall/>
                <Wrapper isAligncenter>
                    <TouchableOpacity onPress={() => navigation.navigate('Search', { choosed: false })}>
                        <TextInputs
                            placeholder={'Search...'}
                            searchbar={true}
                            noTouchable={true}
                        />
                    </TouchableOpacity>
                </Wrapper>
                <Spacer isregular />
                <Wrapper isAligncenter>
                    <ImageBackground source={images.homeimage} style={appstyle.Homeimageview} >
                        <LinearGradient
                            colors={[colour.linearblack, 'transparent']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={[StyleSheet.absoluteFillObject, { borderRadius: responsivewidth(5.5) }]}
                        />
                        <Wrapper isMarginLeftReg>
                            <Spacer islarge />

                            <Text isLatoBlackh1 iswhite>Your Daily</Text>
                            <Text isLatoBlackh1 iswhite>Workout</Text>

                            <GradientBorderView
                                gradientProps={{
                                    colors: boxGradient.colors,
                                    end: boxGradient.end,
                                    start: boxGradient.start
                                }}
                                style={appstyle.BorderGradient}
                            >
                                <Wrapper isBorderGradientView>
                                    <Text isLatoBoldTiny iswhite>See More</Text>
                                    <Icon name='chevron-right' type="feather" color={colour.white} size={15} />
                                </Wrapper>
                            </GradientBorderView>
                        </Wrapper>
                    </ImageBackground>
                </Wrapper>

                <Spacer isregular />
                <Wrapper isRowdirection isJustifySpaceBetween isAligncenter isMarginHorizantalRegPlus>
                    <Text isLatoBoldMed isBlack>Challenges</Text>

                    <LinearGradient
                        colors={boxGradient.colors}
                        end={boxGradient.end}
                        start={boxGradient.start}
                        style={appstyle.bordergradientjoin}
                    >
                        <TouchableOpacity style={appstyle.joinview} onPress={() => navigation.navigate("Challenges")}>
                            <Wrapper isMarginHorizantalSmall isRowdirection>
                                <Text isLatoSemiBoldTiny isBlack>Join my Challenge</Text>
                                <Icon name={'chevron-right'} type="feather" color={colour.black} size={13} />
                            </Wrapper>
                        </TouchableOpacity>
                    </LinearGradient>
                </Wrapper>
                <Wrapper isRowdirection isJustifySpaceBetween isMarginHorizantalRegPlus>
                    {
                        Challenges.map((item, index) => (
                            <TouchableOpacity
                                key={item.id}
                                disabled={index === 2}
                                onPress={() => {
                                    if (index === 0 || index === 1) {
                                        navigation.navigate("ScheduleWorkout", {
                                            Month: item.Month,
                                            headingname: item.headingname
                                        });
                                    }
                                }}
                            >
                                <Image source={item.image} isChallengeImages />
                            </TouchableOpacity>
                        ))
                    }
                </Wrapper>

                <Spacer istiny/>
                <Wrapper isMarginHorizantalRegPlus>
                    <Text isLatoBoldMed isBlack>Recommended Workouts</Text>
                </Wrapper>
                   <Spacer issmallplus/>
                <Videos data={workouts} staricon={true} OnVideoPress={(item, index) => navigation.navigate("Pressvideo", { item, index })} />
            </ScrollView>
            <Spacer isxxlarge />
        </Wrapper>
    )
}


export default Home;