import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import {
  Account, Challenges, ChangePassword, ContactSupport,
  EditFitnesslevel, EditGoals, Editsubscriptionplan,
  EditWorkouts, Favourite, Home, Homescreen, Notifications,
  Playlistscreen, Pressvideo, Profile, Scheduleworkout, SearchScreen,
  Workschedule, AnnouncementDetail
} from "../../screen"





const AppStack = createNativeStackNavigator();

const AppNavigation = () => {
  return (
    <AppStack.Navigator screenOptions={{ headerShown: false }}>

      <AppStack.Screen name="homescreen" component={Homescreen} />
      <AppStack.Screen name="home" component={Home} />
      <AppStack.Screen name="favourite" component={Favourite} />
      <AppStack.Screen name="AnnouncementDetail" component={AnnouncementDetail} />
      <AppStack.Screen name="Pressvideo" component={Pressvideo} />
      <AppStack.Screen name="playlistscreen" component={Playlistscreen} />
      <AppStack.Screen name="Search" component={SearchScreen} />
      <AppStack.Screen name="workschedule" component={Workschedule} />
      <AppStack.Screen name="Challenges" component={Challenges} />
      <AppStack.Screen name="Profile" component={Profile} />
      <AppStack.Screen name="editgoals" component={EditGoals} />
      <AppStack.Screen name="Changepassword" component={ChangePassword} />
      <AppStack.Screen name="contactsupport" component={ContactSupport} />
      <AppStack.Screen name="editsubscription" component={Editsubscriptionplan} />
      <AppStack.Screen name="editfitnesslevel" component={EditFitnesslevel} />
      <AppStack.Screen name="Account" component={Account} />
      <AppStack.Screen name="editworkout" component={EditWorkouts} />
      <AppStack.Screen name="notifications" component={Notifications} />
      <AppStack.Screen name="ScheduleWorkout" component={Scheduleworkout} />

    </AppStack.Navigator>
  );
};

export default AppNavigation;
