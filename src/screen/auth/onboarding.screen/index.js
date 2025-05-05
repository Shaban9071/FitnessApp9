import React, { useEffect, useRef, useState } from "react";
import { FlatList, ImageBackground } from "react-native"
import { images, colour, appstyle } from "../../../services";
import { useResponsive, responsiveFont, heightPercentageToDP as responsiveheight, widthPercentageToDP as responsivewidth, heightPercentageToDP, widthPercentageToDP } from "react-native-responsive-hook";
import { Button, Spacer, Wrapper, Text, Image } from "../../../components";
import { useNavigation } from "@react-navigation/native";
import LinearGradient from "react-native-linear-gradient";





const Onboardingscreen = () => {

    const ref = useRef(null)
    const navigation = useNavigation();

    const swiper = [
        {

            id: "1",
            image: images.onboarding1,
            text1: "Workouts",
            text2: images.firstonboard,
            text3: "At Every Stage of Life"


        },
        {
            id: "2",
            image: images.onboarding2,
            text2: images.secondonboard,
            text3: "Just try it! You've got ",
            text4: "Nothing To Lose!"

        },
        {
            id: "3",
            image: images.onboarding3,
            text2: images.thirdonboard,
            text3: "What are you doing For?"

        },
    ]
    const [currentslide, setcurrentslide] = useState(0)
    const updateslideindex = (e) => {
        const contentoffsetX = e.nativeEvent.contentOffset.x
        const currentindex = Math.round(contentoffsetX / responsivewidth(100))
        setcurrentslide(currentindex)
        console.log("Current Index", currentindex)

    }
    const goNextslide = () => {
        const nextslideindex = currentslide + 1;
        if (currentslide < swiper.length - 1) {

            const offset = nextslideindex * responsivewidth(100)
            ref?.current?.scrollToOffset({ offset })
            setcurrentslide(nextslideindex)
        } else {
            navigation.navigate("loginscreen")
        }

    }

    useEffect(() => {

        const interval = setInterval(() => {
            if (currentslide < swiper.length - 1) {
                const nextSlide = currentslide + 1;
                const offset = nextSlide * responsivewidth(100);
                ref?.current?.scrollToOffset({ offset });
                setcurrentslide(nextSlide);
            } else {
                const nextSlide = currentslide - 2;
                const offset = nextSlide * responsivewidth(100);
                ref?.current?.scrollToOffset({ offset });
                setcurrentslide(nextSlide)
            }
        }, 2000);

        return () => clearInterval(interval);
    }, [currentslide]);




    const Slide = ({ item }) => {

        return (
            <Wrapper isflex1>
                <ImageBackground source={item.image} style={appstyle.OnBoardimage} />
                <LinearGradient
                    colors={['transparent', 'rgba(255, 255, 255, 1)']}
                    style={appstyle.OnboardgradientOverlay}
                />
                <Wrapper isOnBoardTextView>
                    <Spacer isregular />
                    <Text isKulimItalicxL textcolors>{item.text1}</Text>
                    <Image source={item.text2} isOnBoardTextImage />
                    <Text isKulimItalicxL textcolor >{item.text3}</Text>
                    <Text isKulimItalicxL textcolor>{item.text4}</Text>
                </ Wrapper>

            </Wrapper>
        )
    }




    return (

        <Wrapper isflex1 isBgWhite>
            <FlatList
                ref={ref}
                data={swiper}
                pagingEnabled
                onMomentumScrollEnd={updateslideindex}
                showsHorizontalScrollIndicator={false}
                horizontal
                renderItem={({ item, index }) => <Slide item={item} index={index} />}

            />
            <Wrapper isAligncenter>
                <Wrapper isOnBoardSwiper>
                    {
                        swiper.map((_, index) => <Wrapper key={index.toString()} isOnBoardIndicator style={currentslide === index && {
                            backgroundColor: colour.white, width: responsivewidth(7)
                        }} />)
                    }
                </Wrapper>
            </Wrapper>
            <Button name={"Get Started"} onpress={goNextslide} color={colour.white} bgcolor={"gradient"} />
            <Spacer ismedium />

        </Wrapper>



    )
}


export default Onboardingscreen;