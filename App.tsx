/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import Login from './components/login';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer, NavigationIndependentTree } from '@react-navigation/native';
import Intropage from './components/intro';
import Home from './components/homes';
import Loading from './loading';
import Signup from './components/signup';
import SecondIntro from "./components/doctorside/intropage"
import Doctorsignin from "./components/doctorside/doctorssignin"

let Stack=createNativeStackNavigator()
export default function App() {
  return (
<NavigationContainer>
  <Stack.Navigator screenOptions={{headerShown:false}}>
  <Stack.Screen name="intro" component={Intropage}></Stack.Screen>
    <Stack.Screen name="secndintro" component={SecondIntro}></Stack.Screen>
     <Stack.Screen name="dsignin" component={Doctorsignin}></Stack.Screen>
    <Stack.Screen  name="login" component={Login} ></Stack.Screen>
    <Stack.Screen name='signup' component={Signup}></Stack.Screen>
    <Stack.Screen name='loading' component={Loading}></Stack.Screen>
  <Stack.Screen  name="home" component={Home} options={{headerShown:false}}></Stack.Screen>
  </Stack.Navigator>
  </NavigationContainer>
  )
}