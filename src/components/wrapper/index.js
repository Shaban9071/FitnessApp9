import React from "react";
import { View } from "react-native";
import { appstyle } from "../../services";

export default function ({
    children, key, style, index, iswidth, height,

    // OnBoard
    isOnBoardSwiper,
    isOnBoardTextView,
    isOnBoardIndicator,

    // BoarderGradient
    isBorderGradientView,

    // HEADING
    isHeadingMenuiconview,
    isBoarderLine,
    isNotificationView,
    isProfileBoader,

    // Week view
    isWeekView,

    // Border width
    isBoaderWxxTiny,

    // Border radius
    isBorderRadiusf20,

    // Border color
    isBoadersilver,
    isBorderdarkpink,
    isbgsilver,

    // Bg
    isBgWhite,
    isBgDarkPink,

    // Align item
    isAligncenter,

    // Justify content
    isJustifycenter,
    isJustifyend,
    isJustifySpaceAround,
    isJustifySpaceBetween,

    // Flex direction
    isRowdirection,

    // Bottom
    isBottomReg,

    // Checkbox
    islogincheckbox,
    isCreatecheckbox,

    // Flex
    isflex1,
    isflexwrap,

    // Line under text
    isline,

    // Placeholder
    isuppertextview,
    isTextinputview,

    // Padding vertical
    isPaddingVerticalSmall,
    isPaddingVerTiny,

    // Padding horizontal
    isPaddingHorizsmall,
    isPaddingHorizf2,
    isPaddingHorizReg,
    isPaddingHorizf4plus,
    isPaddinHorizLarge,

    // Text views
    isText1view,

    // MinibuttonViews
    isMinibuttonview,
//Calender
isCalenderMonthWraper,
isCalenderArrowView ,
isCalenderWeekRow,
isCalenderDefaultDay,
isCalenderGradientBorderInner,


    // Modal view
    isAboutModalview,
    isFreeTrailmodalView,
    isSuccessModalView,
    isCommentsModalView,
    isPressCommentsModal,
    isBuyModalView,
    isDayModalContent,
    isCancleSubModal,
    isSuccessCancelModal,
    isDownloadModalView,
    isInfoModal,
    isPlayListModal,
    isCreatePlayListModal,
    // Margin left
    isMarginLeftMedium,
    isMarginLeftlarge,
    isMarginLeftxl,
    isMarginLeftxxl,
    isMarginLeftSmall,
    isMarginLeftSmallplus,
    isMarginLeftReg,

    // Margin horizontal
    isMarginHorizantalTiny,
    isMarginHorizantalSmall,
    isMarginHorizantalSmallPlus,
    isMarginHorizantalReg,
    isMarginHorizantalRegPlus,
    isMarginHorizantalMed,
    isMarginHorizantalLg,
    //Margin
    isMarginTiny,
    isMarginSmall,
    isMarginMedium,
    isMarginRegular,

    // Margin vertical
    isMarginVerSmall,
    isMarginVerRegular,
    isMarginVerTiny,
    isMarginVerMedium,
    //margin left
    isMarginRightSmall,
    isMarginRightRegular,
    isMarginRightTiny,
    isMarginRightMedium,
    //index
    isIndex1view,
    isIndex2view,
    // Icon View
    isPLayIconView,
    isTenVideoView,
    isPressIconView,
    isLockiconview,
    isPlusIconView,
    isDownloadPLayIconView,
    // Work type view
    isWorkTypeView,
    isFilteroptionview,
    isLinearWorkouttype,
    isLowerLockicon,
    //ImageView
    isImageBottomView,


    //notfication 
    isListview,


    isProfileEditIcon,

isSupportTextInputView,
    isMonthDayView,
    isFiltercontainer,
}) {
    return (
        <View style={[
            { key },
            style,
            { height },

            // BG colors
            isBgWhite && appstyle.whitebg,
            isBgDarkPink && appstyle.DarkPinkBg,
            isbgsilver && appstyle.bgSilver,

            //Calender
isCalenderMonthWraper && appstyle.CalendermonthWrapper,
isCalenderArrowView && appstyle.CalenderArrowContainer,
isCalenderWeekRow && appstyle.CalenderWeekRow,
isCalenderDefaultDay && appstyle.CalenderDefaultDayWrapper,
isCalenderGradientBorderInner && appstyle.CalenderGradientBorderInner,
            // Border width
            isBoaderWxxTiny && appstyle.BoaderWidthxxTiny,

            // Border radius
            isBorderRadiusf20 && appstyle.BorderRadiusf20,

            // Border color
            isBoadersilver && appstyle.BoaderSilver,
            isBorderdarkpink && appstyle.BoaderDarkPink,

            // Width
            iswidth && appstyle.Width,

            // Border Gradient
            isBorderGradientView && appstyle.BorderGradientView,
            //index
            isIndex1view && appstyle.index1view,
            isIndex2view && appstyle.index2view,
            // Heading
            isHeadingMenuiconview && appstyle.HeadingMenuIcon,
            isBoarderLine && appstyle.BorderLine,
            isNotificationView && appstyle.notificationview,
            isProfileBoader && appstyle.ProfileBoader,

            // Week view
            isWeekView && appstyle.weekcontainer,

            // OnBoard
            isOnBoardSwiper && appstyle.onBoardswiper,
            isOnBoardTextView && appstyle.onBoardtextView,
            isOnBoardIndicator && appstyle.OnBoardindicator,

            // Bottom
            isBottomReg && appstyle.BottomRegular,

            // Align item
            isAligncenter && appstyle.isAlligncenter,

            // Justify content
            isJustifycenter && appstyle.isjustifycenter,
            isJustifySpaceAround && appstyle.JustifySpaceAround,
            isJustifySpaceBetween && appstyle.JustifySpaceBetween,
            isJustifyend && appstyle.JustifyEnd,

            // Checkbox View
            islogincheckbox && appstyle.logincheckboxview,
            isCreatecheckbox && appstyle.createcheckboxview,

            // Flex
            isflex1 && appstyle.Flex1,
            isflexwrap && appstyle.FlexWrap,
            isRowdirection && appstyle.isFlexDirectionrow,

            // Line
            isline && appstyle.Lineundertext,

            // Placeholder
            isuppertextview && appstyle.textinputuppertextview,
            isTextinputview && appstyle.TextinputContainer,

            // Padding vertical
            isPaddingVerticalSmall && appstyle.PaddingVerticalSmall,
            isPaddingVerTiny && appstyle.PaddingVerticalTiny,

            // Padding horizontal
            isPaddingHorizsmall && appstyle.paddingHorizontalSmall,
            isPaddingHorizf2 && appstyle.paddingHorizontalf2,
            isPaddingHorizReg && appstyle.paddingHorizontalRegular,
            isPaddingHorizf4plus && appstyle.paddingHorizontalf4plus,
            isPaddinHorizLarge && appstyle.paddingHorizontalLarge,

            // Text views
            isText1view && appstyle.subcribetextview,

            // Mini buttons
            isMinibuttonview && appstyle.minibuttonview,

            // Modal views
            isAboutModalview && appstyle.Aboutsmodalview,
            isFreeTrailmodalView && appstyle.Viewtrailmodal,
            isSuccessModalView && appstyle.SuccessModalView,
            isCommentsModalView && appstyle.CommmentsmodalView,
            isPressCommentsModal && appstyle.PressCommentsModal,
            isBuyModalView && appstyle.BuyModalView,
            isDayModalContent && appstyle.DaymodalContent,
            isCancleSubModal && appstyle.CancleSubscriptionModal,
            isSuccessCancelModal && appstyle.SuccesfullyCancelModal,
            isDownloadModalView && appstyle.DownloadModalview,
            isInfoModal && appstyle.Infomodalview,
            isPlayListModal && appstyle.PlayListModal,
            isCreatePlayListModal && appstyle.CreateplaylistModal,
            // Margin left
            isMarginLeftSmall && appstyle.MarginLeftSmall,
            isMarginLeftSmallplus && appstyle.MarginLeftSmallplus,
            isMarginLeftReg && appstyle.MarginLeftRegular,
            isMarginLeftMedium && appstyle.MarginLeftMedium,
            isMarginLeftlarge && appstyle.MarginLeftLarge,
            isMarginLeftxl && appstyle.MarginLeftxl,
            isMarginLeftxxl && appstyle.MarginLeftxxl,

            // Margin horizontal
            isMarginHorizantalTiny && appstyle.MarginHorizantalTiny,
            isMarginHorizantalSmall && appstyle.MarginHorizantalSmall,
            isMarginHorizantalSmallPlus && appstyle.MarginHorizantalSmallPlus,
            isMarginHorizantalReg && appstyle.MarginHorizantalReg,
            isMarginHorizantalRegPlus && appstyle.MarginHorizantalRegPlus,
            isMarginHorizantalMed && appstyle.MarginHorizantalMed,
            isMarginHorizantalLg && appstyle.MarginHorizantalLarge,

            // Margin vertical
            isMarginVerSmall && appstyle.MarginVerticalSmall,
            isMarginVerMedium && appstyle.MarginVerticalMedium,
            isMarginVerRegular && appstyle.MarginVerticalRegular,
            isMarginVerTiny && appstyle.MarginVerticalTiny,
            //margin
            isMarginSmall && appstyle.MarginSmall,
            isMarginTiny && appstyle.MarginTiny,
            isMarginRegular && appstyle.MarginRegular,
            isMarginMedium && appstyle.MarginMedium,
            //margin left
            isMarginRightSmall && appstyle.MarginRightSmall,
            isMarginRightRegular && appstyle.MarginRightRegular,
            isMarginRightTiny && appstyle.MarginRightTiny,
            isMarginRightMedium && appstyle.MarginRightMedium,
            // Icon views
            isPLayIconView && appstyle.playiconview,
            isDownloadPLayIconView && appstyle.DownloadModalplayiconview,
            isTenVideoView && appstyle.TenVideoIconView,
            isPressIconView && appstyle.iconview,
            isLockiconview && appstyle.lockiconView,
            isPlusIconView && appstyle.plusicon,
            isLowerLockicon && appstyle.LowerLockicon,

            // Work type
            isWorkTypeView && appstyle.worktypeview,
            isFilteroptionview && appstyle.filterOptionView,
            isLinearWorkouttype && appstyle.linearworkouttype,
            //ImageView
            isImageBottomView && appstyle.imagebottomview,
            //notfication 
            isListview && appstyle.todaylistview,

            isMonthDayView && appstyle.Monthdaysview,

            isFiltercontainer && appstyle.MarkDayfilterContainer,
            isProfileEditIcon && appstyle.Profileediticon,


            isSupportTextInputView && appstyle.SupportTextinputview,
        ]}>
            {children}
        </View>
    );
}
