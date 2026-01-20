import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Header from "@/components/header";
import styles from "@/assets/style";

export default function Settings() {
    const [firstName, setFirstName] = useState("Firstname");
    const [surname, setSurname] = useState("Surname");
    const [country, setCountry] = useState("Netherlands");
    const [province, setProvince] = useState("Noord-Brabant");
    const [localAuthority, setLocalAuthority] = useState("'s-Hertogenbosch");
    const [email, setEmail] = useState("Mail@mail.com");
    const [password, setPassword] = useState("**************");

    const handleSave = () => {
        console.log("Settings saved");
    };

    const handleProfilePictureChange = () => {
        console.log("Change profile picture");
    };

    return (
        <ScrollView style={styles.container}>
            <Header text="Settings" />

            {/* Profile Picture */}
            <View style={settingsStyles.profileContainer}>
                <View style={settingsStyles.profilePictureWrapper}>
                    <View style={settingsStyles.profilePicture}>
                        <Ionicons name="person" size={80} color="#9CA3AF" />
                    </View>
                    <TouchableOpacity
                        style={settingsStyles.cameraButton}
                        onPress={handleProfilePictureChange}
                    >
                        <Ionicons name="camera" size={20} color="#FFFFFF" />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Personal Section */}
            <View style={settingsStyles.section}>
                <Text style={settingsStyles.sectionTitle}>Personal</Text>

                <View style={settingsStyles.row}>
                    <View style={settingsStyles.inputContainer}>
                        <Text style={settingsStyles.inputLabel}>FIRSTNAME</Text>
                        <TextInput
                            style={settingsStyles.input}
                            value={firstName}
                            onChangeText={setFirstName}
                            placeholder="Firstname"
                        />
                    </View>

                    <View style={settingsStyles.inputContainer}>
                        <Text style={settingsStyles.inputLabel}>SURNAME</Text>
                        <TextInput
                            style={settingsStyles.input}
                            value={surname}
                            onChangeText={setSurname}
                            placeholder="Surname"
                        />
                    </View>
                </View>

                <View style={settingsStyles.inputContainer}>
                    <Text style={settingsStyles.inputLabel}>COUNTRY</Text>
                    <TextInput
                        style={settingsStyles.input}
                        value={country}
                        onChangeText={setCountry}
                        placeholder="Netherlands"
                    />
                </View>

                <View style={settingsStyles.row}>
                    <View style={settingsStyles.inputContainer}>
                        <Text style={settingsStyles.inputLabel}>PROVINCE</Text>
                        <TextInput
                            style={settingsStyles.input}
                            value={province}
                            onChangeText={setProvince}
                            placeholder="Noord-Brabant"
                        />
                    </View>

                    <View style={settingsStyles.inputContainer}>
                        <Text style={settingsStyles.inputLabel}>
                            LOCAL AUTHORITY
                        </Text>
                        <TextInput
                            style={settingsStyles.input}
                            value={localAuthority}
                            onChangeText={setLocalAuthority}
                            placeholder="'s-Hertogenbosch"
                        />
                    </View>
                </View>
            </View>

            {/* Email and Password Section */}
            <View style={settingsStyles.section}>
                <Text style={settingsStyles.sectionTitle}>
                    Email and password
                </Text>

                <View style={settingsStyles.inputContainer}>
                    <Text style={settingsStyles.inputLabel}>EMAIL ADDRESS</Text>
                    <TextInput
                        style={settingsStyles.input}
                        value={email}
                        onChangeText={setEmail}
                        placeholder="Mail@mail.com"
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />
                </View>

                <View style={settingsStyles.inputContainer}>
                    <Text style={settingsStyles.inputLabel}>PASSWORD</Text>
                    <TextInput
                        style={settingsStyles.input}
                        value={password}
                        onChangeText={setPassword}
                        placeholder="**************"
                        secureTextEntry
                    />
                </View>
            </View>

            {/* Save Button */}
            <View style={settingsStyles.buttonContainer}>
                <TouchableOpacity
                    style={settingsStyles.saveButton}
                    onPress={handleSave}
                >
                    <Text style={settingsStyles.saveButtonText}>SAVE</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const settingsStyles = StyleSheet.create({
    profileContainer: {
        alignItems: "center",
        marginTop: 20,
        marginBottom: 30,
    },
    profilePictureWrapper: {
        position: "relative",
    },
    profilePicture: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: "#E5E7EB",
        justifyContent: "center",
        alignItems: "center",
    },
    cameraButton: {
        position: "absolute",
        bottom: 0,
        right: 0,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: "#6acb00",
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 3,
        borderColor: "#FFFFFF",
    },
    section: {
        paddingHorizontal: 20,
        marginBottom: 30,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: "700",
        color: "#374151",
        marginBottom: 16,
    },
    row: {
        flexDirection: "row",
        gap: 12,
    },
    inputContainer: {
        flex: 1,
        marginBottom: 16,
    },
    inputLabel: {
        fontSize: 11,
        fontWeight: "600",
        color: "#9CA3AF",
        marginBottom: 6,
        letterSpacing: 0.5,
    },
    input: {
        backgroundColor: "#FFFFFF",
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#D1D5DB",
        paddingHorizontal: 16,
        paddingVertical: 14,
        fontSize: 16,
        color: "#374151",
    },
    buttonContainer: {
        paddingHorizontal: 20,
        marginBottom: 40,
    },
    saveButton: {
        backgroundColor: "#6acb00",
        borderRadius: 15,
        paddingVertical: 18,
        alignItems: "center",
    },
    saveButtonText: {
        fontSize: 16,
        fontWeight: "700",
        color: "#FFFFFF",
        letterSpacing: 0.5,
    },
});
