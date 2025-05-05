import React, { useEffect, useState } from "react";
import { TouchableOpacity } from "react-native";
import { LinearGradient } from "react-native-linear-gradient";
import { Icon } from "@rneui/base";
import { widthPercentageToDP as responsivewidth, heightPercentageToDP as responsiveheight, responsiveFont } from "react-native-responsive-hook";
import { appstyle, boxGradient, colour, images } from "../../../services";
import { Button, Videos, Heading, TextInputs, Wrapper, Spacer, ScrollView, Text } from "../../../components";


const SearchScreen = ({ navigation, route }) => {

    const { choosed = false } = route.params || {};

    const [choose, setChoose] = useState(0);
    const [selection, setselection] = useState(false)

    const worktype = [
        { id: 1, typename: "All" },
        { id: 2, typename: "Lorem Inspum" },
        { id: 3, typename: "Lorem Inspum" },
        { id: 4, typename: "Lorem Inspum" },
        { id: 5, typename: "Lorem Inspum" },
    ]

    const [selectedworkout, setselectedworkout] = useState(false)
    useEffect(() => {
        setselection(choosed)

    }, [choosed])

    const filters = [
        { name: 'All', icon: false, id: 1 },
        { name: 'Workout Type', icon: true, id: 2 },
        { name: 'Fitness Level', icon: true, id: 3 },
        { name: 'Duration', icon: true, id: 4 },
        { name: 'Equipment', icon: true, id: 5 }
    ];
    const workouts = [
        { id: 1, workout: images.squat1, play: true, headingone: "Split Strenght", headingtwo: "Training" },
        { id: 2, workout: images.jumpingjack2, play: false, headingone: "Split Strenght", headingtwo: "Training" },
        { id: 3, workout: images.backwardlunge3, play: false, headingone: "Split Strenght", headingtwo: "Training" },
        { id: 4, workout: images.squat4, play: true, headingone: "Split Strenght", headingtwo: "Training" },
        { id: 5, workout: images.jumpingjack5, play: false, headingone: "Split Strenght", headingtwo: "Training" },
        { id: 6, workout: images.squat6, play: true, headingone: "Split Strenght", headingtwo: "Training" },
    ];
    const handlePress = (index) => {
        setChoose(index);
    };
    const handlechooseworkout = (index) => {
        setselectedworkout(index)
        setChoose(0)
    }
    return (
        <Wrapper isflex1 isBgWhite  >
            <Heading heading={"Search"} onPress={() => navigation.goBack()} />
            <Spacer istiny />
            <Wrapper isAligncenter>
                <TextInputs
                    placeholder={'Search...'}
                    searchbar={true}
                    noTouchable={true}
                />
            </Wrapper>
            <Spacer isregular />
            <Wrapper isRowdirection isAligncenter isMarginHorizantalReg>
                <Text isPopinLightSmall isDarkBlue>Filters</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {
                        filters.map((item, index) => (
                            <Wrapper key={item.name} style={{ marginLeft: responsivewidth(2) }}>
                                <LinearGradient
                                    colors={boxGradient.colors}
                                    start={boxGradient.start}
                                    end={boxGradient.end}
                                    style={

                                        { padding: choose === index ? 1 : 1, borderRadius: responsivewidth(9) }
                                    }
                                >
                                    <TouchableOpacity onPress={() => handlePress(index)} style={[
                                        appstyle.filterOptionView,
                                        { backgroundColor: choose === index ? 'transparent' : 'white', borderRadius: responsivewidth(10) }
                                    ]}>
                                        <Text isPopinRegTiny isBlue={choose !== index} iswhite={choose === index}  >
                                            {item.name}
                                        </Text>
                                        <Spacer horizantal issmall />
                                        {item.icon && <Icon name="chevron-down" type="material-community" size={15} color={choose === index ? colour.white : colour.black} />}
                                    </TouchableOpacity>
                                </LinearGradient>
                            </Wrapper>
                        ))
                    }
                </ScrollView>
            </Wrapper>
            <Wrapper isMarginLeftReg isMarginVerSmall>
                <Text isBlack isLatoBoldMed>Results</Text>
            </Wrapper>
            <Spacer issmall />
            {
                selection ?
                    <Wrapper isflex1>
                        <ScrollView   >
                            <Videos selection={selection} data={workouts} />
                        </ScrollView>
                        <Wrapper isBgWhite>
                            <Spacer issmall />
                            <Button
                                name={"Add"}
                                bgcolor={"gradient"}
                                color={colour.white}
                                onpress={() => navigation.navigate("workschedule")}
                            />
                            <Spacer issmall />
                        </Wrapper>
                    </Wrapper> :
                    <ScrollView>
                        <Videos data={workouts} OnVideoPress={() => { }} />
                    </ScrollView>
            }
            {
                choose === 1 && (
                    <Wrapper isWorkTypeView>
                        {
                            worktype.map((item, index) => <Wrapper isRowdirection key={item.id}  >
                                < >
                                    <LinearGradient
                                        colors={boxGradient.colors}
                                        start={boxGradient.start}
                                        end={boxGradient.end}
                                        style={[{ borderWidth: selectedworkout === index ? 0 : 1 }, appstyle.linearworkouttype]}
                                    >
                                        <TouchableOpacity onPress={() => handlechooseworkout(index)} style={[
                                            appstyle.worktype,
                                            { backgroundColor: selectedworkout === index ? 'transparent' : 'white', padding: selectedworkout === index ? 1 : 0 }
                                        ]}>
                                        </TouchableOpacity>
                                    </LinearGradient>
                                </>
                                <Wrapper isMarginLeftSmallplus>
                                    <Spacer isregular />
                                    <Text isRedRegSmall textcolor >{item.typename}</Text>
                                </Wrapper>
                            </Wrapper>)
                        }
                    </Wrapper>
                )
            }
        </Wrapper>
    );
};

export default SearchScreen;
