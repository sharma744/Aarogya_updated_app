import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  StatusBar,
  ScrollView,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import  Ionicons  from "react-native-vector-icons/Ionicons";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import * as Animatable from "react-native-animatable";

export default function Schemes({ navigation }: any) {
  const [schemes, setSchemes] = useState([
    {
      id: "1",
      title: "Ayushman Bharat Health Insurance",
      desc: "Free hospitalization up to ₹5 lakh per family per year for secondary and tertiary care.",
      image: "https://cdn-icons-png.flaticon.com/512/2966/2966327.png",
      link: "https://pmjay.gov.in/",
    },
    {
      id: "2",
      title: "Pradhan Mantri Jan Aushadhi Yojana",
      desc: "Access affordable generic medicines at government-run stores.",
      image: "https://cdn-icons-png.flaticon.com/512/4320/4320354.png",
      link: "https://janaushadhi.gov.in/",
    },
    {
      id: "3",
      title: "Mission Indradhanush",
      desc: "Free immunization for children and pregnant women against life-threatening diseases.",
      image: "https://cdn-icons-png.flaticon.com/512/4108/4108941.png",
      link: "https://nhm.gov.in/",
    },
    {
      id: "4",
      title: "National Health Mission",
      desc: "Comprehensive healthcare access for rural and urban populations through NHM initiatives.",
      image: "https://cdn-icons-png.flaticon.com/512/2966/2966322.png",
      link: "https://nhm.gov.in/",
    },
  ]);

  return (
    <LinearGradient colors={["#0f766e", "#134e4a"]} style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* 🩺 Header Section */}
        <View style={styles.header}>
          <View>
            <Animatable.Text
              animation="fadeInDown"
              duration={800}
              style={styles.welcomeText}
            >
              Welcome Back 👋
            </Animatable.Text>
            <Animatable.Text
              animation="fadeInUp"
              duration={1000}
              style={styles.headerTitle}
            >
              Discover New Medical Schemes
            </Animatable.Text>
          </View>
          <Ionicons name="person-circle-outline" size={50} color="white" />
        </View>

        {/* 🌟 Featured Scheme */}
        <Animatable.View animation="fadeInUp" delay={200}>
          <LinearGradient colors={["#e0f7fa", "#f1f8e9"]} style={styles.featureCard}>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Image
                source={{ uri: schemes[0].image }}
                style={styles.featureImage}

              />
              <View style={{ flex: 1 }}>
                <Text style={styles.featureTitle}>{schemes[0].title}</Text>
                <Text style={styles.featureDesc}>{schemes[0].desc}</Text>
              </View>
            </View>
            <TouchableOpacity
              style={styles.featureButton}
              onPress={() =>
                navigation.navigate("SchemeDetail", { scheme: schemes[0] })
              }
            >
              <Text style={styles.featureButtonText}>Explore Now</Text>
              <Ionicons name="arrow-forward-circle" size={20} color="white" />
            </TouchableOpacity>
          </LinearGradient>
        </Animatable.View>

        {/* 📜 Section Header */}
        <View style={styles.sectionHeader}>
          <MaterialCommunityIcons name="hospital-building" size={22} color="#e0f2f1" />
          <Text style={styles.sectionTitle}>Latest Schemes</Text>
        </View>

        {/* 📋 List of Schemes */}
        <FlatList
          data={schemes.slice(1)} // skip the featured one
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <Animatable.View
              animation="fadeInUp"
              delay={100 * index}
              style={styles.card}
            >
              <LinearGradient
                colors={["#ffffff", "#e0f2f1"]}
                style={styles.gradient}
              >
                <TouchableOpacity
                  onPress={() =>
                    navigation.navigate("SchemeDetail", { scheme: item })
                  }
                  activeOpacity={0.8}
                >
                  <View style={styles.row}>
                    <Image source={{ uri: item.image }} style={styles.image} />
                    <View style={{ flex: 1 }}>
                      <Text style={styles.title}>{item.title}</Text>
                      <Text style={styles.desc}>{item.desc}</Text>
                    </View>
                  </View>
                  <View style={styles.footer}>
                    <Ionicons name="information-circle" size={20} color="#00695c" />
                    <Text style={styles.linkText}>Learn More</Text>
                  </View>
                </TouchableOpacity>
              </LinearGradient>
            </Animatable.View>
          )}
          contentContainerStyle={styles.listContainer}
          scrollEnabled={false}
        />
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 30,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  welcomeText: {
    color: "white",
    fontSize: 16,
    opacity: 0.8,
  },
  headerTitle: {
    color: "white",
    fontSize: 24,
    fontWeight: "700",
    marginTop: 4,
  },
  featureCard: {
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    elevation: 5,
  },
  featureImage: {
    width: 70,
    height: 70,
    marginRight: 14,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#004D40",
  },
  featureDesc: {
    fontSize: 13,
    color: "#004D40",
    marginTop: 4,
  },
  featureButton: {
    backgroundColor: "#00796B",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    marginTop: 10,
  },
  featureButtonText: {
    color: "white",
    fontWeight: "600",
    marginRight: 6,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    color: "#e0f2f1",
    fontWeight: "600",
    marginLeft: 8,
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 30,
  },
  card: {
    marginBottom: 16,
    borderRadius: 20,
    overflow: "hidden",
    elevation: 3,
  },
  gradient: {
    padding: 16,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  image: {
    width: 55,
    height: 55,
    marginRight: 12,
  },
  title: {
    fontSize: 15,
    fontWeight: "700",
    color: "#004D40",
  },
  desc: {
    fontSize: 12,
    color: "#004D40",
    marginTop: 3,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  linkText: {
    color: "#00695c",
    marginLeft: 6,
    fontWeight: "600",
  },
});
