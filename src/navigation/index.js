import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AuthNavigation from "./auth";
import AppNavigation from "./app";
 

const MainStack = createNativeStackNavigator();

const Navigation = () => {
  return (
    <NavigationContainer>
      <MainStack.Navigator screenOptions={{ headerShown: false }}>
        <MainStack.Screen name="auth" component={AuthNavigation} />
        <MainStack.Screen name="app" component={AppNavigation} />
      </MainStack.Navigator>
    </NavigationContainer>
  );
};

export default Navigation;
