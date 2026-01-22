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
  ToastAndroid
} from "react-native";
import Toast from "react-native-toast-message"

export default function Login({ navigation }: any) {
  const [email, setEmail] = useState("");
  let count=1;
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup= async () => {
    if (!email || !password) {
     Toast.show({
      type:"error",
      text1:"please enter the email and passoword",
     })
      return;
    }

    setLoading(true);
    try{
      let patientid="P00"+count;
      count++
    let dt=await fetch("http://10.0.2.2:3000/signup",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify({email:email,password:password})
    })
    let jdt=await dt.json();
    console.log(jdt);
    if(jdt==0){
       Toast.show({
        type:"error",
        text1:"user already exist"
      })
      return;
    }
    if(jdt==1.5){
       Toast.show({
        type:"success",
        text1:"error in signing up try later"
      })
      return;
    }
    if (jdt==1){
      Toast.show({
        type:"success",
        text1:"user sign up succesfully"
      })
      setTimeout(()=>{
      navigation.reset({
        index:0,
        routes:[{name:"login"}]
      })
    },1000);
    }
  }catch(error){
    console.log(error);
  }finally{
    setLoading(false);
  };
  };
  return (
    <KeyboardAvoidingView
      className="flex-1 bg-white px-6"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View className="mt-24 mb-12">
        <Text className="text-4xl font-bold text-blue-600">Welcome 👋</Text>
        <Text className="text-gray-500 mt-2">
          Signup to continue and explore doctors near you.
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
        onPress={handleSignup}
        className="bg-blue-600 rounded-2xl py-4 mt-8"
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text className="text-center text-white text-lg font-semibold">
            Signup
          </Text>
        )}
      </TouchableOpacity>
      <View className="flex-row justify-center mt-6">
        <Text className="text-gray-500">already have an account Login here</Text>
        <TouchableOpacity onPress={() => navigation.navigate("login")}>
          <Text className="text-blue-600 font-semibold">Login</Text>
        </TouchableOpacity>
      </View>
      <Toast/>
    </KeyboardAvoidingView>

  );
}