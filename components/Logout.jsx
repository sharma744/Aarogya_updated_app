import React from 'react'
import {View,Button} from "react-native"
import {useState,useEffect} from "react"
import AsyncStorage from "@react-native-async-storage/async-storage"
export default function Logout({navigation}) {
    let onbtm=async()=>{
        await AsyncStorage.removeItem("patientid")
      navigation.reset({
        index:0,
        routes:[{name:"login"}]
      })
    }
  return (
  <View>
  <Button title="logout" onPress={()=>{
    onbtm();
  }}></Button>
  </View>
  )
}

