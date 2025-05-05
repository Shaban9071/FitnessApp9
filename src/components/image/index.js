import React from "react";
import { Image, StyleSheet }from "react-native"
import {   appstyle } from "../../services";
export default function({source,key,
    height,
    width,
    isSuccesmdalImage,
    resizeMode,
    isLoginLogo,
    isContentImage,
    isOnBoardTextImage,
    isGoalImage,
    isHomeLogo,
    isHeadingProfile,
    isChallengeImages,
    isClockImage,
    isCommuityImage,
    isHomeHeading,
    isNotificationImage,
    isProfileImage,
    isSupportLogoImage,
    isCanclesuccesImage,
    isInfoModalImage,



}){
    return(

<Image  source={source}  
style={[{resizeMode,height,width,key},
    
isLoginLogo &&   styles.LoginLogo,
isSuccesmdalImage && styles.SuccesModalImage,
isContentImage && styles.SubscriptionContentImages,
isOnBoardTextImage &&styles.OnBoardTextImage,
isGoalImage && styles.GoalImage,
isHomeLogo && styles.HomeLogo,
isHeadingProfile && styles.HeadingProfileImage,
isChallengeImages && styles.ChallengeImages,
isClockImage && styles.ClockImage,
isCommuityImage && styles.CommuityImage,
isHomeHeading && styles.HomeHeadingImage,
isNotificationImage && styles.NotificationImage,
isProfileImage && styles.ProfileImage,
isSupportLogoImage && styles.SupportLogoImage,
isCanclesuccesImage && styles.CanclesuucessfullyImage,
isInfoModalImage && styles.InfoModalImage,
]}/>

 

    )
}
const styles =StyleSheet.create({
SuccesModalImage:{
    ...appstyle.SuccesModalImage
},
   LoginLogo:{
    ...appstyle.Loginlogo
   },
   
   SubscriptionContentImages:{
    ...appstyle.SubcriptionContentImage
},
OnBoardTextImage:{
    ...appstyle.onBoardTextImage
},
GoalImage:{
    ...appstyle.Goalimage
},
HomeLogo:{
    ...appstyle.HomeImageLogo
},
HeadingProfileImage:{
    ...appstyle.HeadingProfileimage
},
ChallengeImages:{
     ...appstyle.challengesimage
},

ClockImage:{
    ...appstyle.clockimage
},
CommuityImage:{
    ...appstyle.CommunityImage
},
HomeHeadingImage:{
    ...appstyle.HomeHeadingimage
},
NotificationImage:{
    ...appstyle.Notificationimage
},
ProfileImage:{
    ...appstyle.ProfilePic
},
SupportLogoImage:{
    ...appstyle.Supportlogoimage
},
CanclesuucessfullyImage:{
    ...appstyle.SuccessCancleImage
},
InfoModalImage:{
    ...appstyle.infoModalImage
}
})