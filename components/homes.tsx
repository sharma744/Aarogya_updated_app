import React from 'react'
import {View,TextInput,Button,Image,StyleSheet} from "react-native"
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { NavigationContainer } from '@react-navigation/native'
import Chatbot from './chatbot'
import Medicine from './medicines'
import Schemes from './schemes'
import Doctors from './doctors'
import Book from "./booked"
import Logout from "./Logout"
import Ionicons from "react-native-vector-icons/Ionicons"
import Entypo from "react-native-vector-icons/Entypo";
import MaterialIcons from "react-native-vector-icons/MaterialIcons"
import Fontisto from "react-native-vector-icons/Fontisto"
import AntDesign from "react-native-vector-icons/AntDesign"
let Tab=createBottomTabNavigator();
export default function Home() {
  return (
   
        <Tab.Navigator screenOptions={{headerShown:false}}>
            <Tab.Screen name="Home" component={Schemes} options={{tabBarIcon:()=>(
                <Ionicons name="home" size={20} ></Ionicons>
            )}}></Tab.Screen>
            <Tab.Screen options={{headerRight:()=><Button title="hello"></Button>
            ,
            tabBarIcon:()=>(<Entypo name="chat" size={20}></Entypo>),
        
        }} name="Chat" component={Chatbot} ></Tab.Screen>
            <Tab.Screen options={{tabBarIcon:()=>(
               <MaterialIcons name="local-pharmacy" size={20}></MaterialIcons>
            )}} name="Pharmacy" component={Medicine}></Tab.Screen>
            <Tab.Screen options={{tabBarIcon:({focused,size,color})=>{
                return(
                <Fontisto name="doctor" size={20}></Fontisto>
  )}}} name="Doctor" component={Doctors}></Tab.Screen>
  <Tab.Screen options={{tabBarIcon:({focused,size,color})=>{
                return(
        <MaterialIcons name="schedule" size={20}></MaterialIcons>
  )}}} name="booking" component={Book}></Tab.Screen>
  <Tab.Screen options={{tabBarIcon:({focused,size,color})=>{
                return(
       <Ionicons name="settings" size={20}></Ionicons>
  )}}} name="Setting" component={Logout}></Tab.Screen>
        </Tab.Navigator>
       
  )
}
let styles=StyleSheet.create({
    img:{
        width:20,
        height:20
    },
    btn:{
        marginRight:6
    }
})
