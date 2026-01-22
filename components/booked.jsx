import React from "react"
import {View,Text,ScrollView} from "react-native"
import {useState,useEffect,useCallback} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {useFocusEffect} from "@react-navigation/native"

export default function Book({navigation}){
  let [bookingdata,setbookingdata]=useState([]);
  let [patientdata,setpatiendata]=useState({});
  let [havebooking,sethavebooking]=useState(false);
let load=()=>{
   let fnd=async()=>{
    let patientid=await AsyncStorage.getItem("patientid")
    let dt=await fetch("http://10.0.2.2:3000/totaldt",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify({patientid:patientid})
    })
   let data=await dt.json();
   console.log(data);
   setbookingdata(data);
  
   }
   fnd();
}
useFocusEffect(
  useCallback(()=>{
     load();
  },[])
)
  return(
    <ScrollView>
    { 
      bookingdata.map((value,index)=>(
  <View className="bg-white mx-5 my-5 rounded-3xl shadow-lg p-6">
    <Text className="text-2xl font-extrabold text-center text-teal-700 mb-6">
      Appointment Receipt
    </Text>

    <View className="flex-row items-center bg-teal-50 rounded-2xl p-4 mb-5 shadow-sm">
      {/* <Image
        source={{ uri: bookingdata.image }}
        className="w-20 h-20 rounded-full mr-4 border-2 border-teal-400"
      /> */}
      <View className="flex-1">
        <Text className="text-lg font-semibold text-gray-800">{value.doctnm}</Text>
        <Text className="text-sm text-gray-500">{value.specialist}</Text>
        {/* <Text className="text-sm text-gray-600 mt-1">📞 {bookingdata.number}</Text> */}
      </View>
    </View>

    <View className="bg-gray-50 rounded-2xl p-4 mb-4">
      <Text className="text-base font-semibold text-gray-700 mb-2">👤 Patient Details</Text>
      <Text className="text-gray-600 ml-2">Name: {value.patientnm}</Text>
      <Text className="text-gray-600 ml-2">Address: {value.patientadrress}</Text>
    </View>

    <View className="bg-gray-50 rounded-2xl p-4 mb-4">
      <Text className="text-base font-semibold text-gray-700 mb-2">📅 Appointment Info</Text>
      {/* <Text className="text-gray-600 ml-2">
        Time: {new Date(patientdata.time).toLocaleString()}
      </Text> */}
      <Text className="text-gray-600 ml-2 text-green-600 font-semibold">
        Status: Confirmed ✅
      </Text>
    </View>

    <View className="items-center mt-6">
      <Text className="text-sm text-gray-500">
        Thank you for booking with us 💙
      </Text>
    </View>
  </View>
      )
      )
    }
   </ScrollView>
    
)
}