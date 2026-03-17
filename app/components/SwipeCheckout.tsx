import React, { useState } from "react";
import {
    Dimensions,
    StyleSheet,
    Text,
    View
} from "react-native";

import {
    Gesture,
    GestureDetector,
    GestureHandlerRootView,
} from "react-native-gesture-handler";

import Animated, {
    runOnJS,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from "react-native-reanimated";
import { clockOutAttendance } from "../services/employeeService";

const WIDTH = Dimensions.get("window").width - 40;
const BUTTON_WIDTH = 60;

interface Props {
  userId: number;
  token: string;
  selectedDate: string;
  onSuccess: () => void;
}

export default function SwipeClockOut({ userId, token, selectedDate, onSuccess }: Props) {
  const translateX = useSharedValue(0);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const completeSwipe = async () => {
    setLoading(true);

  try {
    const response = await clockOutAttendance(
      userId,
      selectedDate,
      token
    );

    if (response?.errCode === 0) {
      setSuccess(true);
      onSuccess();
      // refresh attendance from parent
      // onSuccess && onSuccess();
      console.log("Call fetch_employee_attendance_details()");
    } else {
      console.log("Clock-in failed:", response);
    }
  } catch (err) {
    console.log("API error:", err);
  }

  setLoading(false);

  setTimeout(() => {
    setSuccess(false);
    translateX.value = withSpring(0);
  }, 1500);
  };

  const gesture = Gesture.Pan()
    .onUpdate((event) => {
      if (
        event.translationX > 0 &&
        event.translationX < WIDTH - BUTTON_WIDTH
      ) {
        translateX.value = event.translationX;
      }
    })
    .onEnd(() => {
      if (translateX.value > WIDTH * 0.7) {
        translateX.value = withSpring(WIDTH - BUTTON_WIDTH);
        runOnJS(completeSwipe)();
      } else {
        translateX.value = withSpring(0);
      }
    });

  const sliderStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
    };
  });

  return (
    <GestureHandlerRootView style={{ width: "100%" }}>
      <View style={styles.container}>
        <View style={styles.track}>
          <Text style={styles.text}>Swipe to Clock Out</Text>

          <GestureDetector gesture={gesture}>
            <Animated.View style={[styles.slider, sliderStyle]}>
              <Text style={styles.arrow}>→</Text>
            </Animated.View>
          </GestureDetector>
        </View>
      </View>

      {/* <Modal visible={loading || success} transparent>
        <View style={styles.overlay}>
          {loading && (
            <>
              <ActivityIndicator size="large" color="#3B82F6" />
              <Text style={styles.status}>Checking In...</Text>
            </>
          )}

          {success && (
            <>
              <Text style={styles.check}>✓</Text>
              <Text style={styles.status}>Successfully Checked In</Text>
            </>
          )}
        </View>
      </Modal> */}
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginTop: 25,
  },

  track: {
    height: 60,
    borderRadius: 15,
    backgroundColor: "rgb(218 105 105)",
    justifyContent: "center",
    overflow: "hidden",
  },

  text: {
    position: "absolute",
    alignSelf: "center",
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  slider: {
    width: BUTTON_WIDTH,
    height: 60,
    borderRadius: 15,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },

  arrow: {
    fontSize: 20,
    fontWeight: "600",
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },

  status: {
    marginTop: 15,
    fontSize: 18,
    fontWeight: "600",
    color: "#fff",
  },

  check: {
    fontSize: 70,
    color: "#22c55e",
  },
});