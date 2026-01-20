import React, { useState, useEffect } from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Dimensions,
    Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import MapView, { Marker } from "react-native-maps";
import styles from "@/assets/style";

export default function Header({ text }: { text: string }) {
    return (
        <View style={styles.header}>
            <Text style={styles.headerTitle}>{text}</Text>
            <View style={styles.languageSelector}>
                <Image
                    source={{ uri: "https://flagcdn.com/w20/nl.png" }}
                    style={styles.flag}
                />
                <Text style={styles.languageText}>NL</Text>
            </View>
        </View>
    );
}
