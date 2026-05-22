import React, { useRef } from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Animated,
  StatusBar,
  Image,
  Pressable,
} from "react-native";
import PagerView from "react-native-pager-view";
import { useNavigation } from "@react-navigation/native";

const slideImageOne = require("../../../assets/onBoardSlides/SlideOne.png");
const slideImageTwo = require("../../../assets/onBoardSlides/SlideTwo.png");
const slideImageThree = require("../../../assets/onBoardSlides/SlideThree.png");

const SlideOne = () => {
  return (
    <View style={slideStyles.container}>
      <StatusBar barStyle={"light-content"} />
      <Image
        source={slideImageOne}
        resizeMode="stretch"
        style={slideStyles.slideImgBackground}
      />
      <View style={slideStyles.textContainer}>
        <Text style={slideStyles.title}>Discover a world of flavor.</Text>
        <Text style={slideStyles.subtitleText}>
          Explore diverse cuisines from local favorites to gourmet delights.
        </Text>
      </View>
    </View>
  );
};

const SlideTwo = () => {
  return (
    <View style={slideStyles.container}>
      <Image
        source={slideImageTwo}
        resizeMode="stretch"
        style={slideStyles.slideImgBackground}
      />
      <View style={slideStyles.textContainer}>
        <Text style={slideStyles.title}>Order with a Tap.</Text>
        <Text style={slideStyles.subtitleText}>
          Simple checkout and effortless Simple checkout and effortless.
        </Text>
      </View>
    </View>
  );
};

export default function OnBoardScreen() {
  const pagerRef = useRef(null);

  const navigation = useNavigation();

  const SlideThree = () => {
    return (
      <View style={slideStyles.container}>
        <Image
          source={slideImageThree}
          resizeMode="stretch"
          style={slideStyles.slideImgBackground}
        />
        <View style={slideStyles.textContainer}>
          <Text style={[slideStyles.title, { padding: 0, fontSize: 36 }]}>
            Track in Real-Time & Enjoy.
          </Text>
          <Text style={slideStyles.subtitleText}>
            Watch your food arrive, fresh and delicious, exactly when expected.
          </Text>
          <Pressable
            style={slideStyles.btn}
            onPress={() => navigation.navigate("LoginScreen")}
          >
            <Text
              style={{
                fontSize: 18,
                fontWeight: "bold",
                color: "white",
              }}
            >
              Get started
            </Text>
          </Pressable>
        </View>
      </View>
    );
  };

  const PAGES = [
    { id: "1", content: SlideOne, color: "white" },
    {
      id: "2",
      content: SlideTwo,
      color: "white",
    },
    {
      id: "3",
      content: SlideThree,
      color: "white",
    },
  ];

  const animatedPagePosition = useRef(new Animated.Value(0)).current;

  const handlePageScroll = (e) => {
    const { position, offset } = e.nativeEvent;
    animatedPagePosition.setValue(position + offset);
  };

  const handleDotPress = (index) => {
    pagerRef.current?.setPage(index);
  };

  return (
    <View style={styles.container}>
      <StatusBar />
      <PagerView
        ref={pagerRef}
        style={styles.pagerView}
        initialPage={0}
        onPageScroll={handlePageScroll}
      >
        {PAGES.map((page) => {
          const Component = page.content;

          return (
            <View style={{ backgroundColor: page.color }} key={page.id}>
              <Component />
            </View>
          );
        })}
      </PagerView>

      {/* Smooth Animated Pagination Dots Container */}
      <View style={styles.paginationContainer}>
        {PAGES.map((_, index) => {
          const inputRange = [index - 1, index, index + 1];

          const dotWidth = animatedPagePosition.interpolate({
            inputRange,
            outputRange: [10, 24, 10],
            extrapolate: "clamp",
          });

          const dotColor = animatedPagePosition.interpolate({
            inputRange,
            outputRange: ["#fcd7bd", "#fd832f", "#fcd7bd"],
            extrapolate: "clamp",
          });

          return (
            <TouchableOpacity
              key={index}
              activeOpacity={0.8}
              onPress={() => handleDotPress(index)}
            >
              <Animated.View
                style={[
                  styles.dot,
                  {
                    width: dotWidth,
                    backgroundColor: dotColor,
                  },
                ]}
              />
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#171717",
  },
  pagerView: {
    flex: 1,
  },
  page: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  titleText: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 8,
  },
  subtitleText: {
    fontSize: 18,
    color: "#F1F1F1",
    opacity: 0.8,
  },
  paginationContainer: {
    position: "absolute",
    bottom: 50,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  dot: {
    height: 10,
    borderRadius: 5,
  },
});

const slideStyles = StyleSheet.create({
  container: {
    flex: 1,
    position: "relative",
  },
  slideImgBackground: {
    height: "65%",
    width: "100%",
  },
  textContainer: {
    flex: 1,
    position: "absolute",
    bottom: 120,
    alignItems: "center",
    width: "100%",
    backgroundColor: "white",
    borderTopRightRadius: 30,
    borderTopLeftRadius: 30,
    padding: 20,
    paddingTop: 30,
  },
  title: {
    fontSize: 40,
    fontWeight: "bold",
    textAlign: "center",
    fontFamily: "sans-serif-medium",
  },
  subtitleText: {
    paddingTop: 10,
    fontSize: 18,
    textAlign: "center",
    fontFamily: "Roboto",
  },
  btn: {
    position: "absolute",
    bottom: -43,
    backgroundColor: "#fd832f",
    padding: 12,
    paddingHorizontal: 80,
    borderRadius: 50,
  },
});
