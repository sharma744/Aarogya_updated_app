import React from 'react'
import {View,ScrollView,Text,TouchableOpacity} from "react-native"
import { LinearGradient } from "react-native-linear-gradient";
import Ionicons from 'react-native-vector-icons/Ionicons';

import "/Users/aayushsharma/tailwindcss/myapp/global.css"
export default function SecondIntro({navigation}) {
  return (
    <LinearGradient
      colors={["#0f766e", "#14b8a6", "#5eead4"]}
      className="flex-1 justify-center items-center"
    >
      {/* App Title */}
      <Text className="text-white text-4xl font-extrabold mb-10 tracking-wide">
        Welcome Back 👋
      </Text>

      {/* Card Container */}
      <View className="bg-white rounded-3xl p-6 w-11/12 max-w-md shadow-2xl">
        <Text className="text-xl font-semibold text-center text-gray-700 mb-6">
          Login As
        </Text>

        {/* Doctor Option */}
        <TouchableOpacity
          className="flex-row items-center justify-between bg-teal-50 border border-teal-300 rounded-2xl p-4 mb-4 active:scale-95"
        onPress={()=>{navigation.navigate("dsignin")}}
        >
          <View className="flex-row items-center">
            <Ionicons name="medkit-outline" size={28} color="#0f766e" />
            <Text className="ml-3 text-lg font-medium text-gray-800">
              Doctor
            </Text>
          </View>
          <Ionicons name="chevron-forward-outline" size={24} color="#0f766e" />
        </TouchableOpacity>

        {/* Patient Option */}
        <TouchableOpacity
          className="flex-row items-center justify-between bg-teal-50 border border-teal-300 rounded-2xl p-4 active:scale-95"
           onPress={()=>{navigation.navigate("login")}}
        >
          <View className="flex-row items-center">
            <Ionicons name="person-circle-outline" size={28} color="#0f766e" />
            <Text className="ml-3 text-lg font-medium text-gray-800">
              Patient
            </Text>
          </View>
          <Ionicons name="chevron-forward-outline" size={24} color="#0f766e" />
        </TouchableOpacity>
      </View>

      {/* Footer */}
      <Text className="text-white mt-10 text-sm opacity-80">
        Your health, our priority 💚
      </Text>
    </LinearGradient>
  )
}

