import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  PermissionsAndroid,
  Platform,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";
import { pick } from "@react-native-documents/picker";
import Geolocation from "react-native-geolocation-service";
import { useFocusEffect } from "@react-navigation/native";
import LinearGradient from "react-native-linear-gradient";

export default function Medicine() {
  const [arrived, setArrived] = useState(false);
  const [arr, setArr] = useState([]);

  useFocusEffect(
    useCallback(() => {
      setArrived(false);
    }, [])
  );

  const onPress = async () => {
    const getPermission = async () => {
      if (Platform.OS === "android") {
        const per = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
        );
        if (per !== PermissionsAndroid.RESULTS.GRANTED) return false;
      }
      return true;
    };

    const getCoords = async () => {
      return new Promise((resolve, reject) => {
        Geolocation.getCurrentPosition(
          (position) => {
            const { latitude, longitude } = position.coords;
            resolve({ latitude, longitude });
          },
          (error) => reject(error),
          { enableHighAccuracy: true, timeout: 5000, maximumAge: 10000 }
        );
      });
    };

    try {
      const per = await getPermission();
      if (!per) {
        console.log("Permission denied");
        return;
      }

      const { latitude, longitude } = await getCoords();
      const [file] = await pick({ type: "*/*" });
      let form = new FormData();
      form.append("file", {
        uri: file.uri,
        name: file.name,
        type: file.type || "application/octet-stream",
      });
      form.append("latitude", latitude);
      form.append("longitude", longitude);

      const response = await fetch("http://10.0.2.2:3000/medicalstore", {
        method: "POST",
        headers: { "Content-Type": "multipart/form-data" },
        body: form,
      });

      const data = await response.json();
      setArrived(true);
      setArr(data);
    } catch (err) {
      console.error("Oops Error:", err);
    }
  };

  return (
    <LinearGradient colors={["#f0fdf4", "#f6fef9"]} className="flex-1 px-4 pt-6">
      {arrived ? (
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Title */}
          <Text className="text-2xl font-extrabold text-emerald-700 mb-5 text-center">
            🌿 Latest Medical Schemes
          </Text>

          {/* Card List */}
          {arr.map((value, index) => (
            <LinearGradient
              key={index}
              colors={["#dcfce7", "#ecfdf5"]}
              className="w-full mb-5 p-5 rounded-2xl shadow-lg border border-emerald-100"
            >
              {/* Header */}
              <View className="flex-row justify-between items-center mb-3">
                <Text className="text-lg font-bold text-emerald-900">
                  🏥 {value.ownername || "Unknown Medical"}
                </Text>
                <Text className="text-xs text-gray-600 bg-white px-2 py-[2px] rounded-full shadow-sm">
                  ID: {value.medicalid}
                </Text>
              </View>

              <View className="h-[1px] bg-emerald-200 my-2" />

              {/* Contact */}
              <View className="flex-row items-center mb-3">
                <Image
                  source={{
                    uri: "https://cdn-icons-png.flaticon.com/512/597/597177.png",
                  }}
                  className="w-5 h-5 mr-2"
                />
                <Text className="text-sm text-gray-700">
                  Contact:{" "}
                  <Text className="font-semibold text-emerald-700">
                    {value.contactno || "Not available"}
                  </Text>
                </Text>
              </View>

              {/* Medicines */}
              <Text className="text-sm text-gray-600 mb-2 font-semibold">
                💊 Available Medicines:
              </Text>

              {value.medicine && value.medicine.length > 0 ? (
                <View className="flex-row flex-wrap">
                  {value.medicine.map((med, medIndex) => (
                    <View
                      key={medIndex}
                      className={`px-3 py-1 rounded-full mr-2 mb-2 ${
                        med.inStock
                          ? "bg-emerald-100"
                          : "bg-red-100 border border-red-200"
                      }`}
                    >
                      <Text
                        className={`text-sm font-medium ${
                          med.inStock ? "text-emerald-800" : "text-red-700"
                        }`}
                      >
                        {med.inStock ? "✅" : "❌"} {med.name} (
                        {med.Quantity || "N/A"})
                      </Text>
                    </View>
                  ))}
                </View>
              ) : (
                <Text className="text-gray-500 text-sm">
                  No medicines listed.
                </Text>
              )}
            </LinearGradient>
          ))}
        </ScrollView>
      ) : (
        // No Data UI
        <View className="flex-1 justify-center items-center">
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/512/2966/2966327.png",
            }}
            className="w-28 h-28 mb-5"
          />
          <Text className="text-gray-600 mb-3 text-lg font-medium">
            No data available
          </Text>
          <TouchableOpacity
            onPress={onPress}
            activeOpacity={0.8}
            className="bg-emerald-600 px-6 py-3 rounded-xl shadow-lg"
          >
            <Text className="text-white font-semibold text-base">
              Upload Reciept
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </LinearGradient>
  );
}
