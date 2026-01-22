import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Toast from "react-native-toast-message"

export default function Login({ navigation }: any){
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Toast.show({
        type:"error",
        text1:"please enter the email and password"
      })
      return;
    }

    setLoading(true);
   let getdata=async()=>{
    let dt=await fetch("http://10.0.2.2:3000/login",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify({email:email,password:password})
    })
    let jdt=await dt.json();
    console.log(jdt);
    if (jdt!==0){
      AsyncStorage.setItem("patientid",jdt.patientid);
      navigation.reset({
        index:0,
        routes:[{name:"loading"}]
      })
    }
    else{
      Toast.show({
        type:"success",
        text1:"don't have an account signup here"
      })
      setTimeout(()=>{
      navigation.navigate("signup")
    },1000)
   }
   setLoading(false)
  }
   getdata();
  };

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-white px-6"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View className="mt-24 mb-12">
        <Text className="text-4xl font-bold text-blue-600">Welcome Back </Text>
        <Text className="text-gray-500 mt-2">
          Login to continue and explore doctors near you.
        </Text>
      </View>
      <View className="space-y-4">
        <TextInput
          className="border border-gray-300 rounded-xl px-4 py-3 text-base"
          placeholder="Email"
          placeholderTextColor="#9ca3af"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          className="border border-gray-300 rounded-xl px-4 py-3 text-base"
          placeholder="Password"
          placeholderTextColor="#9ca3af"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
      </View>
      <TouchableOpacity
        onPress={handleLogin}
        className="bg-blue-600 rounded-2xl py-4 mt-8"
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text className="text-center text-white text-lg font-semibold">
            Login
          </Text>
        )}
      </TouchableOpacity>
      <View className="flex-row justify-center mt-6">
        <Text className="text-gray-500">Don’t have an account? </Text>
        <TouchableOpacity onPress={() => navigation.navigate("signup")}>
          <Text className="text-blue-600 font-semibold">Sign Up</Text>
        </TouchableOpacity>
      </View>
      <Toast/>
    </KeyboardAvoidingView>
      
  );

}
