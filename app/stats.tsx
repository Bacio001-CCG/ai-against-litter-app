import React, { useState, useEffect } from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Dimensions,
    Modal,
    Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import * as Updates from "expo-updates";
import Header from "@/components/header";
import styles from "@/assets/style";
import { getGlobalStats } from "@/lib/stats";

interface LitterData {
    category: string;
    count: number;
    color: string;
    icon: string;
}

const personalData: LitterData[] = [
    {
        category: "Restafval",
        count: 25,
        color: "#4a4a4a",
        icon: "trash",
    },
    {
        category: "Plastic",
        count: 18,
        color: "#f5a623",
        icon: "bottle",
    },
    {
        category: "Papier",
        count: 15,
        color: "#4ab0e4",
        icon: "document",
    },
    {
        category: "Groenafval",
        count: 12,
        color: "#6acb00",
        icon: "leaf",
    },
];

const globalData: LitterData[] = [
    {
        category: "Restafval",
        count: 15420,
        color: "#4a4a4a",
        icon: "trash",
    },
    {
        category: "Plastic",
        count: 12850,
        color: "#f5a623",
        icon: "bottle",
    },
    {
        category: "Papier",
        count: 9630,
        color: "#4ab0e4",
        icon: "document",
    },
    {
        category: "Groenafval",
        count: 7240,
        color: "#6acb00",
        icon: "leaf",
    },
];

interface SimpleDonutChartProps {
    data: LitterData[];
    size: number;
}

const SimpleDonutChart: React.FC<SimpleDonutChartProps> = ({ data, size }) => {
    const total = data.reduce((sum, item) => sum + item.count, 0);
    const centerSize = size * 0.4;

    return (
        <View style={[styles.chartContainer, { width: size, height: size }]}>
            {/* Outer circle segments */}
            <View
                style={[
                    styles.chartOuter,
                    { width: size, height: size, borderRadius: size / 2 },
                ]}
            >
                {data.map((item, index) => {
                    const percentage = item.count / total;
                    const angle = percentage * 360;

                    return (
                        <View
                            key={index}
                            style={[
                                styles.chartSegment,
                                {
                                    backgroundColor: item.color,
                                    width: size,
                                    height: size / 2,
                                    transform: [
                                        {
                                            rotate: `${data
                                                .slice(0, index)
                                                .reduce(
                                                    (sum, prevItem) =>
                                                        sum +
                                                        (prevItem.count /
                                                            total) *
                                                            360,
                                                    0
                                                )}deg`,
                                        },
                                    ],
                                },
                            ]}
                        />
                    );
                })}
            </View>

            {/* Inner circle (creates donut effect) */}
            <View
                style={[
                    styles.chartInner,
                    {
                        width: centerSize,
                        height: centerSize,
                        borderRadius: centerSize / 2,
                        top: (size - centerSize) / 2,
                        left: (size - centerSize) / 2,
                    },
                ]}
            >
                <Text style={styles.chartCenterNumber}>{total}</Text>
                <Text style={styles.chartCenterLabel}>Total Items</Text>
            </View>
        </View>
    );
};

const ProgressBar: React.FC<{ data: LitterData[] }> = ({ data }) => {
    const total = data.reduce((sum, item) => sum + item.count, 0);

    return (
        <View style={styles.progressBarContainer}>
            <View style={styles.progressBar}>
                {data.map((item, index) => {
                    const percentage = (item.count / total) * 100;
                    return (
                        <View
                            key={index}
                            style={[
                                styles.progressSegment,
                                {
                                    backgroundColor: item.color,
                                    flex: item.count,
                                },
                            ]}
                        />
                    );
                })}
            </View>
        </View>
    );
};

const Legend: React.FC<{ data: LitterData[] }> = ({ data }) => {
    const total = data.reduce((sum, item) => sum + item.count, 0);

    return (
        <View style={styles.legend}>
            {data.map((item, index) => {
                const percentage = ((item.count / total) * 100).toFixed(1);
                return (
                    <React.Fragment key={index}>
                        <View style={styles.legendItem}>
                            <View
                                style={[
                                    styles.collectionIcon,
                                    {
                                        backgroundColor: item.color,
                                        width: 30,
                                        height: 30,
                                        borderRadius: 40,
                                        marginBottom: 0,
                                    },
                                ]}
                            >
                                <Ionicons
                                    name={item.icon as any}
                                    size={16}
                                    color="white"
                                />
                            </View>
                            <Text style={styles.legendText}>
                                {item.category}
                            </Text>
                            <View style={styles.legendNumbers}>
                                <Text style={styles.legendCount}>
                                    {item.count.toLocaleString()}
                                </Text>
                                <Text style={styles.legendPercent}>
                                    ({percentage}%)
                                </Text>
                            </View>
                        </View>
                        {index < data.length - 1 && (
                            <View style={styles.legendDivider} />
                        )}
                    </React.Fragment>
                );
            })}
        </View>
    );
};

export default function Stats() {
    const [activeTab, setActiveTab] = useState<"personal" | "global">(
        "personal"
    );
    const [showConsent, setShowConsent] = useState(false);
    const screenWidth = Dimensions.get("window").width;
    const chartSize = Math.min(screenWidth * 0.6, 200);

    const currentData = activeTab === "personal" ? personalData : globalData;
    const personalTotal = personalData.reduce(
        (sum, item) => sum + item.count,
        0
    );
    const globalTotal = globalData.reduce((sum, item) => sum + item.count, 0);

    useEffect(() => {
        const checkConsent = async () => {
            const consentGiven = await AsyncStorage.getItem("consentGiven");
            if (!consentGiven) {
                setShowConsent(true);
            }
        };
        checkConsent();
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
                <View style={consentStyles.modalContainer}>
                    <View style={consentStyles.modalContent}>
                        <Text style={consentStyles.modalTitle}>
                            Toestemming vereist
                        </Text>
                        <ScrollView style={consentStyles.modalScroll}>
                            <Text style={consentStyles.modalText}>
                                De gebruiker van de app verleent met het
                                downloaden en gebruik van de app aan Stichting
                                Avans en Stichting Hoger Onderwijs Nederland
                                (hierna Kennisinstellingen) een niet-exclusief,
                                kosteloos, onherroepelijk en onvoorwaardelijk
                                voortdurend niet-opzegbaar gebruiksrecht van de
                                foto's die met behulp van de app worden gemaakt,
                                uitsluitend met als doel om te worden gebruikt
                                om zwerfafval te verminderen. De
                                Kennisinstellingen zijn niet gehouden de naam
                                van de maker van de foto te vermelden. De
                                Kennisinstellingen zijn gerechtigd de foto's te
                                bewerken overeenkomstig het doel van de app en
                                om te voldoen aan de Algemene Verordening
                                Gegevensbescherming. De gebruiker garandeert dat
                                hij de enige rechthebbende is op de foto's en
                                vrijwaart de Kennisinstellingen voor aanspraken
                                van derden.
                            </Text>
                        </ScrollView>
                        <View style={consentStyles.modalButtons}>
                            <TouchableOpacity
                                style={consentStyles.modalButtonAccept}
                                onPress={handleAccept}
                            >
                                <Text style={consentStyles.modalButtonText}>
                                    Akkoord
                                </Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={consentStyles.modalButtonDecline}
                                onPress={handleDecline}
                            >
                                <Text style={consentStyles.modalButtonText}>
                                    Niet akkoord
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            <ScrollView style={styles.container}>
                {/* Header */}
                <Header text="Statistieken" />

                {/* Tab Selector */}
                <View style={styles.tabContainer}>
                    <TouchableOpacity
                        style={[
                            styles.tab,
                            activeTab === "personal" && styles.activeTab,
                        ]}
                        onPress={() => setActiveTab("personal")}
                    >
                        <Ionicons
                            name="person"
                            size={20}
                            color={
                                activeTab === "personal" ? "#ffffff" : "#9CA3AF"
                            }
                        />
                        <Text
                            style={[
                                styles.tabText,
                                activeTab === "personal" &&
                                    styles.activeTabText,
                            ]}
                        >
                            Persoonlijk
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[
                            styles.tab,
                            activeTab === "global" && styles.activeTab,
                        ]}
                        onPress={() => setActiveTab("global")}
                    >
                        <Ionicons
                            name="globe"
                            size={20}
                            color={
                                activeTab === "global" ? "#ffffff" : "#9CA3AF"
                            }
                        />
                        <Text
                            style={[
                                styles.tabText,
                                activeTab === "global" && styles.activeTabText,
                            ]}
                        >
                            Globaal
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* Stats Summary */}
                <View style={styles.summaryContainer}>
                    <View style={styles.summaryCard}>
                        <Text style={styles.summaryNumber}>
                            {activeTab === "personal"
                                ? personalTotal
                                : globalTotal.toLocaleString()}
                        </Text>
                        <Text style={styles.summaryLabel}>
                            Totaal Items{" "}
                            {activeTab === "personal" ? "Verzameld" : "Globaal"}
                        </Text>
                    </View>

                    <View style={styles.summaryCard}>
                        <Text style={styles.summaryNumber}>
                            {currentData.length}
                        </Text>
                        <Text style={styles.summaryLabel}>Categorieën</Text>
                    </View>
                </View>

                {/* Progress Bar Chart */}
                <View style={styles.chartSection}>
                    <Text style={styles.sectionTitle}>
                        {activeTab === "personal"
                            ? "Jouw Verzameling"
                            : "Globale Verzameling"}{" "}
                        per Categorie
                    </Text>
                    <ProgressBar data={currentData} />
                </View>

                {/* Legend */}
                <View style={styles.legendSection}>
                    <Text style={styles.sectionTitle}>
                        Gedetailleerde Uitsplitsing
                    </Text>
                    <Legend data={currentData} />
                </View>

                {/* Additional Stats */}
                <View style={styles.additionalStats}>
                    <View style={styles.statCard}>
                        <Ionicons
                            name="trending-up"
                            size={24}
                            color="#6acb00"
                        />
                        <Text style={styles.statTitle}>Meest Voorkomend</Text>
                        <Text style={styles.statValue}>
                            {currentData[0]?.category}
                        </Text>
                    </View>

                    <View style={styles.statCard}>
                        <Ionicons name="calendar" size={24} color="#6acb00" />
                        <Text style={styles.statTitle}>Deze Week</Text>
                        <Text style={styles.statValue}>
                            {activeTab === "personal"
                                ? "12 items"
                                : "2.3K items"}
                        </Text>
                    </View>
                </View>
            </ScrollView>
        </>
    );
}

const consentStyles = StyleSheet.create({
    modalContainer: {
        flex: 1,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        justifyContent: "center",
        alignItems: "center",
    },
    modalContent: {
        backgroundColor: "#FFFFFF",
        borderRadius: 20,
        padding: 24,
        marginHorizontal: 20,
        maxHeight: "80%",
        width: "90%",
    },
    modalTitle: {
        fontSize: 24,
        fontWeight: "700",
        color: "#374151",
        marginBottom: 16,
        textAlign: "center",
    },
    modalScroll: {
        maxHeight: 300,
        marginBottom: 20,
    },
    modalText: {
        fontSize: 14,
        color: "#6B7280",
        lineHeight: 22,
        textAlign: "justify",
    },
    modalButtons: {
        gap: 12,
    },
    modalButtonAccept: {
        backgroundColor: "#6acb00",
        borderRadius: 12,
        paddingVertical: 16,
        alignItems: "center",
    },
    modalButtonDecline: {
        backgroundColor: "#EF4444",
        borderRadius: 12,
        paddingVertical: 16,
        alignItems: "center",
    },
    modalButtonText: {
        fontSize: 16,
        fontWeight: "700",
        color: "#FFFFFF",
    },
});
