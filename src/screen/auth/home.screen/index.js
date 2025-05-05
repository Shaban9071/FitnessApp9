import React from "react";
import LinearGradient from "react-native-linear-gradient";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Text,Wrapper } from "../../../components";
import {   appstyle, colour } from "../../../services";
import Icon from "react-native-vector-icons/MaterialCommunityIcons"
import { useNavigation } from "@react-navigation/native";
import { Community, Favourite, Home, Schedule } from "../../app";
 
const Tab = createBottomTabNavigator();

const Homescreen = () => {
  const navigation = useNavigation()

  const tabs = [
    { name: 'Home', icon: 'home', label: 'Home', screen: Home },
    { name: 'Favourite', icon: 'star', label: 'Favourite', screen: Favourite },
    { name: 'Schedule', icon: 'calendar-month', label: 'Schedule', screen: Schedule },
    { name: 'Community', icon: 'tooltip-account', label: 'Community', screen: Community },
  ];
  return (

    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={({ state, navigation }) => (
        <LinearGradient
          colors={['rgba(47, 212, 228, 1)', 'rgba(202, 100, 239, 1)']}  // Gradient colors
          start={{ x: 0, y: 0 }}  // Starting point of the gradient
          end={{ x: 1, y: 1 }}    // Ending point of the gradient (diagonal gradient)
          style={{
            height: 65,
            justifyContent: 'center',
            alignItems: 'center',
            width: '100%',
            position: 'absolute',
            bottom: 0,
          }}
        >
          <Wrapper isRowdirection isJustifySpaceAround iswidth>
            {tabs.map((tab, index) => (
              <Wrapper   style={state.index === index ? appstyle.Tabselectedview : null}>
                <Icon
                  name={tab.icon}
                  color={state.index === index ? colour.pink : colour.white}
                  size={size}
                  onPress={() => navigation.navigate(tab.screen)}
                />
                {state.index === index && (
                  <Text  isLatoBoldReg isBlue>{tab.label}</Text>
                )}
              </Wrapper>
            ))}
          </Wrapper>
        </LinearGradient>
      )}
    >
      {tabs.map((tab) => (
        <Tab.Screen key={tab.name} name={tab.name} component={tab.screen} />
      ))}
    </Tab.Navigator>

  )
}

const size = 30;


export default Homescreen;