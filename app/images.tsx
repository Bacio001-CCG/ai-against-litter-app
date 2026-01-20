import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Animated,
    Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface LitterItem {
    id: string;
    imageUrl: string;
    detectedCategory: string;
    confidence: number;
}

const mockLitterItems: LitterItem[] = [
    {
        id: "1",
        imageUrl: "bottle.jpg",
        detectedCategory: "Plastic Bottle",
        confidence: 0.92,
    },
    {
        id: "2",
        imageUrl: "can.jpg",
        detectedCategory: "Aluminum Can",
        confidence: 0.87,
    },
    {
        id: "3",
        imageUrl: "wrapper.jpg",
        detectedCategory: "Food Wrapper",
        confidence: 0.74,
    },
    {
        id: "4",
        imageUrl: "cigarette.jpg",
        detectedCategory: "Cigarette Butt",
        confidence: 0.89,
    },
];

export default function Images() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [items, setItems] = useState(mockLitterItems);
    const [swipeAnimation] = useState(new Animated.Value(0));
    const [scaleAnimation] = useState(new Animated.Value(1));

    const screenWidth = Dimensions.get("window").width;
    const currentItem = items[currentIndex];

    const handleSwipe = (direction: "left" | "right") => {
        const isCorrect = direction === "right";

        Animated.parallel([
            Animated.timing(swipeAnimation, {
                toValue: direction === "right" ? screenWidth : -screenWidth,
                duration: 300,
                useNativeDriver: true,
            }),
            Animated.timing(scaleAnimation, {
                toValue: 0.8,
                duration: 300,
                useNativeDriver: true,
            }),
        ]).start(() => {
            handleCategorization(currentItem, isCorrect);

            if (currentIndex < items.length - 1) {
                setCurrentIndex(currentIndex + 1);
                swipeAnimation.setValue(0);
                scaleAnimation.setValue(1);
            } else {
                handleAllItemsCompleted();
            }
        });
    };

    const handleCategorization = (item: LitterItem, isCorrect: boolean) => {
        console.log(
            `Item ${item.id}: ${item.detectedCategory} - ${
                isCorrect ? "Correct" : "Incorrect"
            }`
        );
    };

    const handleAllItemsCompleted = () => {
        console.log("All items categorized!");
        setCurrentIndex(0);
        swipeAnimation.setValue(0);
        scaleAnimation.setValue(1);
    };

    if (!currentItem) {
        return (
            <View style={styles.container}>
                <Text style={styles.completedText}>
                    All items categorized! 🎉
                </Text>
                <TouchableOpacity
                    style={styles.resetButton}
                    onPress={() => setCurrentIndex(0)}
                >
                    <Text style={styles.resetButtonText}>Start Over</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Is this category correct?</Text>

            <View style={styles.progressContainer}>
                <Text style={styles.progressText}>
                    {currentIndex + 1} of {items.length}
                </Text>
            </View>

            <Animated.View
                style={[
                    styles.card,
                    {
                        transform: [
                            { translateX: swipeAnimation },
                            { scale: scaleAnimation },
                        ],
                    },
                ]}
            >
                <View style={styles.imagePlaceholder}>
                    <Ionicons name="image" size={60} color="#ccc" />
                    <Text style={styles.imagePlaceholderText}>
                        Litter Image
                    </Text>
                </View>

                <View style={styles.categoryInfo}>
                    <Text style={styles.categoryLabel}>Detected Category:</Text>
                    <Text style={styles.categoryName}>
                        {currentItem.detectedCategory}
                    </Text>
                    <Text style={styles.confidenceText}>
                        Confidence: {(currentItem.confidence * 100).toFixed(0)}%
                    </Text>
                </View>
            </Animated.View>

            <View style={styles.buttonContainer}>
                <TouchableOpacity
                    style={[styles.actionButton, styles.noButton]}
                    onPress={() => handleSwipe("left")}
                >
                    <Ionicons name="close" size={30} color="white" />
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.actionButton, styles.resetButtonMiddle]}
                    onPress={() => {
                        swipeAnimation.setValue(0);
                        scaleAnimation.setValue(1);
                    }}
                >
                    <Ionicons name="refresh" size={30} color="white" />
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.actionButton, styles.yesButton]}
                    onPress={() => handleSwipe("right")}
                >
                    <Ionicons name="checkmark" size={30} color="white" />
                </TouchableOpacity>
            </View>

            <Text style={styles.instructionText}>
                Swipe right if correct, left if incorrect
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f5f5f5",
        padding: 20,
        justifyContent: "center",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 20,
        color: "#333",
    },
    progressContainer: {
        alignItems: "center",
        marginBottom: 20,
    },
    progressText: {
        fontSize: 16,
        color: "#666",
    },
    card: {
        backgroundColor: "white",
        borderRadius: 20,
        padding: 20,
        marginHorizontal: 20,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        minHeight: 300,
    },
    imagePlaceholder: {
        height: 200,
        backgroundColor: "#f0f0f0",
        borderRadius: 15,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 20,
    },
    imagePlaceholderText: {
        marginTop: 10,
        color: "#999",
        fontSize: 16,
    },
    categoryInfo: {
        alignItems: "center",
    },
    categoryLabel: {
        fontSize: 16,
        color: "#666",
        marginBottom: 5,
    },
    categoryName: {
        fontSize: 22,
        fontWeight: "bold",
        color: "#333",
        marginBottom: 10,
    },
    confidenceText: {
        fontSize: 14,
        color: "#888",
    },
    buttonContainer: {
        flexDirection: "row",
        gap: 20,
        justifyContent: "space-around",
        marginTop: 40,
        marginBottom: 20,
    },
    actionButton: {
        width: 100,
        height: 60,
        borderRadius: 30,
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "row",
        gap: 8,
    },
    noButton: {
        backgroundColor: "#ff4458",
    },
    yesButton: {
        backgroundColor: "#6acb00",
    },
    resetButtonMiddle: {
        backgroundColor: "#808080",
    },
    buttonText: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold",
    },
    instructionText: {
        textAlign: "center",
        color: "#666",
        fontSize: 14,
    },
    completedText: {
        fontSize: 24,
        textAlign: "center",
        color: "#333",
        marginBottom: 30,
    },
    resetButton: {
        backgroundColor: "#007AFF",
        paddingHorizontal: 30,
        paddingVertical: 15,
        borderRadius: 25,
        alignSelf: "center",
    },
    resetButtonText: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold",
    },
});
