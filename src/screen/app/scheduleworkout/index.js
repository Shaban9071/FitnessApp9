import React, { useState } from "react";
import {  TouchableOpacity, ImageBackground } from "react-native"
import { useNavigation, useRoute } from "@react-navigation/native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons"
import {
    heightPercentageToDP as responsiveheight, responsiveFont,
    widthPercentageToDP as responsivewidth
} from "react-native-responsive-hook";
import Modal from "react-native-modal"
import { appFonts, appstyle, boxGradient, colour, images } from "../../../services";
import LinearGradient from "react-native-linear-gradient";
import { MonthModal, Success, Button, Playlist, BuyModal, Heading,ScrollView, Spacer, Text, DayModal, Wrapper } from "../../../components";

const Scheduleworkout = () => {
    const navigation = useNavigation();

    const route = useRoute();


    const headingname = route.params?.headingname || "Workout";
    const Month = route.params?.Month || false;


    const [downloadmodal, setdownloadmodal] = useState(false)
    const monthday = [{ day: 1 }, { day: 2 }, { day: 3 }, { day: 4 }, { day: 5 }, { day: 6 }, { day: 7 }, { day: 8 }, { day: 9 }, { day: 10 }, { day: 11 }, { day: 12 }, { day: 13 }, { day: 14 }, { day: 15 }, { day: 16 }, { day: 17 }, { day: 18 }, { day: 19 }, { day: 20 }, { day: 21 }, { day: 22 }, { day: 23 }, { day: 24 }, { day: 25 }, { day: 26 }, { day: 27 }, { day: 28 }]



    const [modalday, setmodalday] = useState(false)


     

    const weekly = [{ day: 1 }, { day: 2 }, { day: 3 }, { day: 4 }, { day: 5 }, { day: 6 }, { day: 7 }]
    const [monthSelections, setMonthSelections] = useState(Array(monthday.length).fill(false));
    const [weekSelections, setWeekSelections] = useState(Array(weekly.length).fill(false));




   

    const resetclick = () => {
        console.log("Reset click triggered");
    };

    const [playlistmodal, setplaylistmodal] = useState(false)
    const [star, setstar] = useState(false)


    const [continuemodal, setcontinuemodal] = useState(false)

    const [showmonth, setshowmonth] = useState(false)




    return (
        <Wrapper isflex1 isBgWhite  >

            <Heading heading={headingname} onPress={() => navigation.goBack()} />
            <ScrollView>
                <Spacer issmallplus />
                < >
                    <Wrapper isRowdirection isJustifySpaceBetween isMarginLeftReg isAligncenter>
                        <Text style={{ fontFamily: appFonts.latobold, color: colour.black, fontSize: responsiveFont(15) }}>Mark Days Completed</Text>
                        {Month && (
                            <TouchableOpacity style={{ marginRight: responsivewidth(6) }} onPress={() => setshowmonth(!showmonth)}>
                                <Icon name={showmonth ? "chevron-down" : "chevron-up"} size={25} color={colour.black} />
                            </TouchableOpacity>



                        )}

                    </Wrapper>
                    <Spacer issmallplus />
                    <Wrapper isRowdirection isMarginHorizantalSmallPlus style={{ flexWrap: 'wrap' }}>
                        {
                            showmonth
                                ? <MonthModal data={monthday} selection={monthSelections} setSelection={setMonthSelections} />
                                : <MonthModal data={weekly} selection={weekSelections} setSelection={setWeekSelections} />

                        }

                    </Wrapper>



                </>
                < >
                    <Spacer issmall />
                    <LinearGradient
                        colors={boxGradient.colors}
                        start={boxGradient.start}
                        end={boxGradient.end}
                        style={{ height: responsiveheight(50), width: responsivewidth(100), alignItems: "center", justifyContent: "center" }}

                    >
                        <TouchableOpacity onPress={() => setcontinuemodal(true)}>
                            <ImageBackground
                                source={images.squat1}
                                style={{ height: responsiveheight(45), width: responsivewidth(90) }}
                                imageStyle={{ borderRadius: 22 }}
                            >
                                <Wrapper isRowdirection isJustifyend isMarginRightRegular isMarginVerRegular>

                                    <TouchableOpacity style={appstyle.PressUppericon} onPress={() => setdownloadmodal(true)} >
                                        <Icon name='arrow-collapse-down' size={22} style={{ color: colour.white }} />
                                    </TouchableOpacity>
                                    <Modal visible={downloadmodal} transparent={true} style={{ marginTop: responsiveheight(50) }}>
                                        <BuyModal setupgrade={setdownloadmodal} resetclick={resetclick} />
                                    </Modal>



                                    <>
                                        <TouchableOpacity style={appstyle.PressUppericon} onPress={() => setplaylistmodal(true)} >
                                            <Icon name='play' size={22} style={{ color: colour.white }} />

                                            <Wrapper isPlusIconView>
                                                <Icon name='plus' size={10} style={{ color: colour.white }} />
                                            </Wrapper>
                                        </TouchableOpacity>
                                        <Modal isVisible={playlistmodal} transparent={true} style={{ margin: 0 }} animationInTiming={800}>
                                            <Playlist setaddplaylist={() => setplaylistmodal(false)} />
                                        </Modal>


                                    </>

                                </Wrapper>

                                < Wrapper isAligncenter>

                                    <Spacer isxxlarge />


                                    <Wrapper isPressIconView isBgWhite>
                                        <Icon name="play" size={45} color={colour.darkpink} />
                                    </Wrapper>

                                </Wrapper>

                                <Wrapper isImageBottomView>
                                    <Wrapper isAligncenter isJustifycenter isRowdirection isMarginLeftSmall ma>
                                        <Icon name="clock-outline" type="material-community" size={12} color={colour.white} />
                                        <Spacer horizantal istiny />
                                        <Text isPopinLightTiny iswhite style={{ top: 1 }}>45 Minutes</Text>
                                        <Spacer horizantal isregular />
                                        <Icon name="run-fast" type="material-community" size={12} color={colour.white} />
                                        <Spacer horizantal istiny />
                                        <Text isPopinLightTiny iswhite>Intermidiate</Text>
                                    </Wrapper>
                                    <TouchableOpacity style={{ marginRight: responsivewidth(2) }} onPress={() => setstar(!star)}>
                                        <Icon name="star" size={18} type="material-community" color={star ? colour.redstar : colour.white} />
                                    </TouchableOpacity>



                                </Wrapper>


                            </ImageBackground>
                            <Modal isVisible={continuemodal} style={{ margin: 0 }} animationInTiming={800}>
                                <Success name={"Congratulations you have completed today's workout!"} onpress={() => setcontinuemodal(false)} />

                            </Modal>
                        </TouchableOpacity>


                    </LinearGradient>


                    < Wrapper isMarginLeftMedium>
                        <Spacer issmallplus />
                        <Text isLatoBoldReg isBlue>Split Strenght Training</Text>
                        <Wrapper  >
                            <Spacer issmall />
                            <Text isPopinRegTiny isDarkSilver>The lower abdomen and hips are the most difficult areas of the body to reduce when we are on a diet.Even so,in this area , especially the legs as a whole,you can reduce weight even if use don't use tools</Text>
                        </Wrapper>
                    </Wrapper>

                    <Spacer isregular />

                    <Button name={"Go to Schedule"} color={colour.white} bgcolor={"gradient"} onpress={() => setmodalday(true)} />



                </>

                <Modal isVisible={modalday} animationInTiming={800} style={{ margin: 0 }}>
                    <DayModal
                        isVisible={modalday}
                        onClose={() => setmodalday(false)}
                        onContinue={() => setmodalday(false)}
                        daysData={monthday}
                        selection={monthSelections}
                        setSelection={setMonthSelections}
                    />


                </Modal>

            </ScrollView>


        </Wrapper>
    )
}





export default Scheduleworkout;