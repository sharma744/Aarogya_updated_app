import React from 'react'
import {View,Button, TextInput,StyleSheet,Image} from "react-native"
import { useEffect } from 'react'
import LinearGradient from 'react-native-linear-gradient'
export default function Intropage(props:any){
    useEffect(()=>{
    let timer=setTimeout(()=>{
     props.navigation.navigate("loading")
    },3000)
    return ()=>clearTimeout(timer)
},[])
    return(
        <View style={styles.main}>
        <View style={styles.container}>
            <Image  style={styles.img} source={require("/Users/aayushsharma/tailwindcss/myapp/assetes/WhatsApp Image 2025-10-26 at 13.26.33.jpeg")
}></Image>
        </View>
        </View>
    )
}
let styles=StyleSheet.create({
    main:{
   backgroundColor:"white",
   width:"100%",
   height:"100%"
    },
   container:{
    height:"60%",
    width:"85%",
    alignContent:"center",
    justifyContent:"center",
    marginTop:140,
    marginLeft:36,
    color:"white"
   },
   img:{
      height:"100%",
      width:"100%"
   }
})


