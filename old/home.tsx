import React, { useState, useEffect } from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Dimensions,
    Image,
    Modal,
    Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import MapView, { Marker } from "react-native-maps";
import styles from "@/assets/style";
import Header from "@/components/header";
import * as Updates from "expo-updates";

interface TodayStats {
    totalCollected: number;
    categoriesFound: number;
    timeSpent: string;
    lastCollection: string;
}

interface LitterData {
    category: string;
    count: number;
    color: string;
    icon: string;
}

const todayData: LitterData[] = [
    { category: "Restafval", count: 12, color: "#4a4a4a", icon: "trash" },
    { category: "Plastic", count: 45, color: "#f5a623", icon: "bottle" },
    { category: "Papier", count: 10, color: "#4ab0e4", icon: "document" },
    { category: "Metaal", count: 5, color: "#d4af37", icon: "hardware-chip" },
    { category: "Glas", count: 3, color: "#007aff", icon: "wine" },
    { category: "Organisch", count: 2, color: "#6acb00", icon: "leaf" },
    { category: "Overig", count: 7, color: "#9b9b9b", icon: "help-circle" },
];

const mockTodayStats: TodayStats = {
    totalCollected: 69,
    categoriesFound: 4,
    timeSpent: "45 min",
    lastCollection: "2 hours ago",
};

const CollectionCard: React.FC<{ data: LitterData[] }> = ({ data }) => {
    return (
        <View style={styles.collectionCard}>
            <View style={styles.collectionHeader}>
                <Text style={styles.collectionTitle}>
                    Mijn verzamelde afval
                </Text>
                <Ionicons name="arrow-forward" size={20} color="#4a4a4a" />
            </View>

            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.collectionScroll}
            >
                <View style={styles.collectionGrid}>
                    {data.map((item, index) => (
                        <View key={index} style={styles.collectionItem}>
                            <View
                                style={[
                                    styles.collectionIcon,
                                    { backgroundColor: item.color },
                                ]}
                            >
                                <Ionicons
                                    name={item.icon as any}
                                    size={20}
                                    color="white"
                                />
                            </View>
                            <Text style={styles.collectionCategory}>
                                {item.category}
                            </Text>
                            <Text
                                style={[
                                    styles.collectionCount,
                                    { color: item.color },
                                ]}
                            >
                                {item.count} stuks
                            </Text>
                        </View>
                    ))}
                </View>
            </ScrollView>
        </View>
    );
};

const LocationCard: React.FC = () => {
    return (
        <View style={styles.locationCard}>
            <View style={styles.locationHeader}>
                <Text style={styles.locationTitle}>Afvallocaties</Text>
                <Ionicons name="arrow-forward" size={20} color="#4a4a4a" />
            </View>

            <View style={styles.mapContainer}>
                <MapView
                    style={styles.map}
                    initialRegion={{
                        latitude: 52.3676,
                        longitude: 4.9041,
                        latitudeDelta: 0.0922,
                        longitudeDelta: 0.0421,
                    }}
                >
                    <Marker
                        coordinate={{
                            latitude: 52.3676,
                            longitude: 4.9041,
                        }}
                        title="Plastic Bottles"
                        description="Found 5 plastic bottles"
                        pinColor="#EF4444"
                    />
                    <Marker
                        coordinate={{
                            latitude: 52.3706,
                            longitude: 4.9071,
                        }}
                        title="Paper Waste"
                        description="Found paper litter"
                        pinColor="#6acb00"
                    />
                    <Marker
                        coordinate={{
                            latitude: 52.3646,
                            longitude: 4.9011,
                        }}
                        title="General Waste"
                        description="Mixed waste found"
                        pinColor="#4ab0e4"
                    />
                </MapView>
            </View>
        </View>
    );
};

export default function Home() {
    const [currentTime, setCurrentTime] = useState(new Date());
    const [todayStats] = useState(mockTodayStats);
    const [showConsent, setShowConsent] = useState(false);

    useEffect(() => {
        const checkConsent = async () => {
            const consentGiven = await AsyncStorage.getItem("consentGiven");
            if (!consentGiven) {
                setShowConsent(true);
            }
        };
        checkConsent();

        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 60000);
        return () => clearInterval(timer);
    }, []);

    const handleAccept = async () => {
        await AsyncStorage.setItem("consentGiven", "true");
        setShowConsent(false);
    };

    const handleDecline = () => {
        Alert.alert(
            "Toestemming vereist",
            "U moet akkoord gaan met de voorwaarden om de app te gebruiken.",
            [
                {
                    text: "Sluiten",
                    onPress: () => Updates.reloadAsync(),
                },
            ]
        );
    };

    return (
        <>
            <Modal visible={showConsent} animationType="slide" transparent>
                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>
                            Toestemming vereist
                        </Text>
                        <ScrollView>
                            <Text style={styles.modalText}>
                                De gebruiker van de app verleent met het
                                downloaden en gebruik van de app aan Stichting
                                Avans en Stichting Hoger Onderwijs Nederland
                                (hierna Kennisinstellingen) een niet-exclusief,
                                kosteloos, onherroepelijk en onvoorwaardelijk
                                voortdurend niet-opzegbaar gebruiksrecht van de
                                foto’s die met behulp van de app worden gemaakt,
                                uitsluitend met als doel om te worden gebruikt
                                om zwerfafval te verminderen. De
                                Kennisinstellingen zijn niet gehouden de naam
                                van de maker van de foto te vermelden. De
                                Kennisinstellingen zijn gerechtigd de foto’s te
                                bewerken overeenkomstig het doel van de app en
                                om te voldoen aan de Algemene Verordening
                                Gegevensbescherming. De gebruiker garandeert dat
                                hij de enige rechthebbende is op de foto’s en
                                vrijwaart de Kennisinstellingen voor aanspraken
                                van derden.
                            </Text>
                        </ScrollView>
                        <View style={styles.modalButtons}>
                            <TouchableOpacity
                                style={styles.modalButtonAccept}
                                onPress={handleAccept}
                            >
                                <Text style={styles.modalButtonText}>
                                    Akkoord
                                </Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.modalButtonDecline}
                                onPress={handleDecline}
                            >
                                <Text style={styles.modalButtonText}>
                                    Niet akkoord
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            <ScrollView style={styles.container}>
                <Header text="Home" />

                <View style={styles.litterStickSection}>
                    <Text style={styles.litterStickTitle}>Litter Stick 1</Text>

                    <View style={styles.batteryContainer}>
                        <Ionicons
                            name="battery-half"
                            size={16}
                            color="#4a4a4a"
                        />
                        <Text style={styles.batteryText}>50%</Text>
                    </View>
                </View>

                <CollectionCard data={todayData} />

                <LocationCard />
            </ScrollView>
        </>
    );
}
