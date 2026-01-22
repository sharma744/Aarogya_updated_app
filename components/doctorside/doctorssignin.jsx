import React from 'react'
import {View,Text,TextInput,TouchableOpacity} from "react-native"
import Ionicons from "react-native-vector-icons/Ionicons"
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'
import "/Users/aayushsharma/tailwindcss/myapp/global.css"
export default function Doctorsignin() {
  return (
    <SafeAreaView className="flex-1 bg-teal-50 justify-center px-6">
    {/* Header */}
    <View className="mb-10 items-center">
      <Text className="text-3xl font-bold text-teal-700">Doctor Sign In</Text>
      <Text className="text-gray-600 mt-2">Enter your credentials to continue</Text>
    </View>

    {/* Input Fields */}
    <View className="mb-6">
      <Text className="text-gray-700 mb-2 font-semibold">Email</Text>
      <View className="flex-row items-center border border-gray-300 rounded-lg px-3 py-2 bg-white">
        <Ionicons name="mail-outline" size={20} color="#0f766e" />
        <TextInput
          className="ml-2 flex-1"
          placeholder="doctor@example.com"
          keyboardType="email-address"
        //   value={email}
        //   onChangeText={setEmail}
          autoCapitalize="none"
        />
      </View>
    </View>

    <View className="mb-6">
      <Text className="text-gray-700 mb-2 font-semibold">Password</Text>
      <View className="flex-row items-center border border-gray-300 rounded-lg px-3 py-2 bg-white">
        <Ionicons name="lock-closed-outline" size={20} color="#0f766e" />
        <TextInput
          className="ml-2 flex-1"
          placeholder="Enter password"
          secureTextEntry={true}
        //   value={password}
        //   onChangeText={setPassword}
        />
        <TouchableOpacity >
          <Ionicons
            name="eye-off-outline"
            size={20}
            color="#0f766e"
          />
        </TouchableOpacity>
      </View>
    </View>

    {/* Sign In Button */}
    <TouchableOpacity
      className="bg-teal-600 py-3 rounded-lg items-center"
    //   onPress={handleSignIn}
    >
      <Text className="text-white text-lg font-semibold">Sign In</Text>
    </TouchableOpacity>

    {/* Footer */}
    <View className="mt-6 flex-row justify-center">
      <Text className="text-gray-600">Don't have an account? </Text>
      <TouchableOpacity >
        <Text className="text-teal-700 font-semibold">Sign Up</Text>
      </TouchableOpacity>
    </View>
  </SafeAreaView>
  )
}

