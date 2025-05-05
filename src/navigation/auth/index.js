import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Createaccount, Fitnesslevel, Goals,  Onboardingscreen, Splashscreen, Subcription, Workouts } from "../../screen";
import LoginScreen from "../../screen/auth/login.screen";
 

 

const AuthStack = createNativeStackNavigator();

const AuthNavigation = () => {
  return (
    <AuthStack.Navigator screenOptions={{ headerShown: false }}>
       
      <AuthStack.Screen name="splashscreen" component={Splashscreen} />
      <AuthStack.Screen name="onboarding" component={Onboardingscreen} />
      <AuthStack.Screen name="loginscreen" component={LoginScreen} />
      <AuthStack.Screen name="createaccount" component={Createaccount} />
      <AuthStack.Screen name="goals" component={Goals} />
      <AuthStack.Screen name="fitnesslevel" component={Fitnesslevel} />
      <AuthStack.Screen name="workouts" component={Workouts} />
       <AuthStack.Screen name="subscription" component={Subcription}/>
       
       
    </AuthStack.Navigator>
  );
};

export default AuthNavigation;
