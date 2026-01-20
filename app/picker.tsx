import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Header from "@/components/header";
import styles from "@/assets/style";

export default function Picker() {
    return (
        <View style={styles.container}>
            <Header text="Litter Picker" />

            {/* Litter Stick Card */}
            <View style={pickerStyles.cardContainer}>
                <View style={pickerStyles.card}>
                    {/* Litter Stick Icon */}
                    <View style={pickerStyles.iconContainer}>
                        <View style={pickerStyles.stickIcon}>
                            <View style={pickerStyles.stickTop} />
                            <View style={pickerStyles.stickHandle} />
                        </View>
                    </View>

                    {/* Device Info */}
                    <View style={pickerStyles.deviceInfo}>
                        <Text style={pickerStyles.deviceName}>
                            Litter stick from Avans
                        </Text>

                        <View style={pickerStyles.batteryContainer}>
                            <Ionicons
                                name="battery-half-outline"
                                size={20}
                                color="#6B7280"
                            />
                            <Text style={pickerStyles.batteryText}>50%</Text>
                        </View>
                    </View>

                    {/* Connection Status Icon */}
                    <View style={pickerStyles.connectionIcon}>
                        <Ionicons
                            name="log-in-outline"
                            size={24}
                            color="#6acb00"
                        />
                    </View>
                </View>

                {/* Connect Button */}
                <TouchableOpacity
                    style={pickerStyles.connectButton}
                    onPress={() => console.log("Connect litter stick")}
                >
                    <Text style={pickerStyles.connectButtonText}>
                        CONNECT A LITTERSTICK
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const pickerStyles = StyleSheet.create({
    cardContainer: {
        paddingHorizontal: 20,
        paddingTop: 20,
    },
    card: {
        backgroundColor: "#FFFFFF",
        borderRadius: 20,
        padding: 20,
        flexDirection: "row",
        alignItems: "center",
        gap: 15,
        marginBottom: 20,
    },
    iconContainer: {
        width: 60,
        height: 60,
        justifyContent: "center",
        alignItems: "center",
    },
    stickIcon: {
        width: 40,
        height: 60,
        justifyContent: "flex-start",
        alignItems: "center",
    },
    stickTop: {
        width: 30,
        height: 25,
        borderWidth: 3,
        borderColor: "#374151",
        borderBottomWidth: 0,
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15,
    },
    stickHandle: {
        width: 3,
        height: 35,
        backgroundColor: "#374151",
    },
    deviceInfo: {
        flex: 1,
    },
    deviceName: {
        fontSize: 16,
        fontWeight: "600",
        color: "#374151",
        marginBottom: 8,
    },
    batteryContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
    },
    batteryText: {
        fontSize: 16,
        fontWeight: "500",
        color: "#6B7280",
    },
    connectionIcon: {
        width: 40,
        height: 40,
        justifyContent: "center",
        alignItems: "center",
    },
    connectButton: {
        backgroundColor: "#6acb00",
        borderRadius: 15,
        paddingVertical: 18,
        alignItems: "center",
    },
    connectButtonText: {
        fontSize: 16,
        fontWeight: "700",
        color: "#FFFFFF",
        letterSpacing: 0.5,
    },
});
