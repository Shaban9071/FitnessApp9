import React from "react";
import { Image, Text, View, ScrollView, StyleSheet } from "react-native";
import { appFonts, appstyle, colour, fontsizes, images } from "../../services";
import {
    responsiveFont,
  heightPercentageToDP as responsiveheight,
  widthPercentageToDP as responsivewidth,
} from "react-native-responsive-hook";

const Comments = () => {
  const members = [
    {
      id:1,
      name: "@Bill-Gates",
      image: images.commentimg1,
      time: "1-hour ago",
      comment: "Great workout! I feel stronger after every session.",
    },
    {
      id:2,
      name: "@Sophie",
      image: images.commentimg2,
      time: "1-hour ago",
      comment: "Love how easy it is to track my progress and set new goals!",
    },
    {
      id:3,
      name: "@Liam",
      image: images.commentimg3,
      time: "1-hour ago",
      comment: "The exercise variety keeps things exciting and challenging.",
    },
    {
      id:4,
      name: "@Olivia",
      image: images.commentimg4,
      time: "1-hour ago",
      comment: "The guided workouts help me stay on track and motivated.",
    },
    {
      id:5,
      name: "@Maya",
      image: images.commentimg5,
      time: "1-hour ago",
      comment: "I can feel the burn! The workouts are definitely pushing me to my limits.",
    },
    {
      id:6,
      name: "@Ava",
      image: images.commentimg6,
      time: "1-hour ago",
      comment: "I appreciate the personalized workout plans, they make a big difference.",
    },
    {
      id:7,
      name: "@Max",
      image: images.commentimg7,
      time: "1-hour ago",
      comment: "The nutrition tracker is so helpful in staying on top of my diet.",
    },
    {
      id:8,
      name: "@Zane",
      image: images.commentimg8,
      time: "1-hour ago",
      comment: "Love how I can connect with my friends and see their progress too!",
    },
  ];

  return (
    <View style={{   flex:1  }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {members.map((item, index) => (
          <View key={item.id} style={{ marginBottom: responsiveheight(2)  }}>
            <View style={{ alignItems: "center", flexDirection: "row" }}>
              <View style={{width:responsivewidth(100),top:responsiveheight(8),position:"absolute",height:responsiveheight(.2),backgroundColor:colour.bordersilver}}/>
              <Image
                source={item.image}
                style={appstyle.commentsimage}
              />

              <View style={{ flex: 1, marginLeft: responsivewidth(3) }}>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginBottom: responsiveheight(0.2),
                    marginTop: responsiveheight(.5),
                    marginRight: responsivewidth(5),
                  }}
                >
                  <Text style={appstyle.text7}>{item.name}</Text>
                  <Text style={[appstyle.text7,{fontSize:fontsizes.tinyminus}]}>{item.time}</Text>
                </View>

                <Text style={appstyle.text8}>{item.comment}</Text>
            
              </View>
             
            </View>
           
          </View>
        ))}
      </ScrollView>
    </View>
  );
};
 
export default Comments;
