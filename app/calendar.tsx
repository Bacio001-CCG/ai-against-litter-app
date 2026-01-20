import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Header from "@/components/header";
import styles from "@/assets/style";

interface CalendarEvent {
    id: string;
    title: string;
    location: string;
    startTime: string;
    endTime: string;
    startDate: number;
    endDate?: number;
    month: string;
}

const mockEvents: CalendarEvent[] = [
    {
        id: "1",
        title: "Engelermeercross",
        location: "Engelermeer",
        startTime: "09:00",
        endTime: "18:00",
        startDate: 7,
        month: "December",
    },
    {
        id: "2",
        title: "3FM Serious Request 2025",
        location: "De Markt",
        startTime: "00:00",
        endTime: "23:59",
        startDate: 18,
        endDate: 24,
        month: "December",
    },
    {
        id: "3",
        title: "New Year's Eve",
        location: "Throughout the city",
        startTime: "18:00",
        endTime: "23:59",
        startDate: 31,
        month: "December",
    },
    {
        id: "4",
        title: "Wintercircus Pallasso",
        location: "Terrein bij Sportiom",
        startTime: "20:00",
        endTime: "22:00",
        startDate: 18,
        endDate: 31,
        month: "December",
    },
];

const eventDays = [7, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31];

export default function Calendar() {
    const [currentMonth, setCurrentMonth] = useState("December");
    const [currentYear] = useState(2024);

    const daysInMonth = 31;
    const firstDayOfWeek = 0;
    const daysOfWeek = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

    const renderCalendarDays = () => {
        const days = [];
        const totalCells = 35;

        // Add days from previous month if needed
        for (let i = 0; i < firstDayOfWeek; i++) {
            days.push(
                <View key={`empty-${i}`} style={calendarStyles.dayCell}>
                    <Text style={calendarStyles.emptyDay}></Text>
                </View>
            );
        }

        // Add days of current month
        for (let day = 1; day <= daysInMonth; day++) {
            const hasEvent = eventDays.includes(day);
            const isToday = day === 7;

            days.push(
                <TouchableOpacity
                    key={day}
                    style={calendarStyles.dayCell}
                    onPress={() => console.log(`Selected day: ${day}`)}
                >
                    <Text
                        style={[
                            calendarStyles.dayText,
                            isToday && calendarStyles.todayText,
                        ]}
                    >
                        {day}
                    </Text>
                    {hasEvent && <View style={calendarStyles.eventIndicator} />}
                </TouchableOpacity>
            );
        }

        // Fill remaining cells
        const remainingCells = totalCells - days.length;
        for (let i = 1; i <= remainingCells; i++) {
            days.push(
                <View key={`next-${i}`} style={calendarStyles.dayCell}>
                    <Text style={calendarStyles.nextMonthDay}>{i}</Text>
                </View>
            );
        }

        return days;
    };

    const goToPreviousMonth = () => {
        console.log("Previous month");
    };

    const goToNextMonth = () => {
        console.log("Next month");
    };

    return (
        <ScrollView style={styles.container}>
            <Header text="Calendar" />

            {/* Calendar Header */}
            <View style={calendarStyles.calendarHeader}>
                <TouchableOpacity onPress={goToPreviousMonth}>
                    <View style={calendarStyles.navButton}>
                        <Ionicons
                            name="chevron-back"
                            size={24}
                            color="#6acb00"
                        />
                    </View>
                </TouchableOpacity>

                <Text style={calendarStyles.monthTitle}>{currentMonth}</Text>

                <TouchableOpacity onPress={goToNextMonth}>
                    <View style={calendarStyles.navButton}>
                        <Ionicons
                            name="chevron-forward"
                            size={24}
                            color="#6acb00"
                        />
                    </View>
                </TouchableOpacity>
            </View>

            {/* Calendar Grid */}
            <View style={calendarStyles.calendarContainer}>
                {/* Days of week header */}
                <View style={calendarStyles.weekHeader}>
                    {daysOfWeek.map((day) => (
                        <View key={day} style={calendarStyles.weekDayCell}>
                            <Text style={calendarStyles.weekDayText}>
                                {day}
                            </Text>
                        </View>
                    ))}
                </View>

                {/* Calendar days */}
                <View style={calendarStyles.daysGrid}>
                    {renderCalendarDays()}
                </View>
            </View>

            {/* Events Section */}
            <View style={calendarStyles.eventsSection}>
                <Text style={calendarStyles.eventsTitle}>Events</Text>

                {mockEvents.map((event) => (
                    <View key={event.id} style={calendarStyles.eventCard}>
                        <View style={calendarStyles.eventDate}>
                            <Text style={calendarStyles.eventDateNumber}>
                                {event.endDate
                                    ? `${event.startDate}-${event.endDate}`
                                    : event.startDate}
                            </Text>
                            <Text style={calendarStyles.eventDateMonth}>
                                {event.month}
                            </Text>
                        </View>

                        <View style={calendarStyles.eventDetails}>
                            <Text style={calendarStyles.eventTitle}>
                                {event.title}
                            </Text>
                            <Text style={calendarStyles.eventLocation}>
                                Location: {event.location}
                            </Text>
                            <Text style={calendarStyles.eventTime}>
                                Time: {event.startTime} - {event.endTime}
                            </Text>
                        </View>
                    </View>
                ))}
            </View>
        </ScrollView>
    );
}

const calendarStyles = StyleSheet.create({
    calendarHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
        marginBottom: 20,
    },
    navButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: "#FFFFFF",
        justifyContent: "center",
        alignItems: "center",
    },
    monthTitle: {
        fontSize: 24,
        fontWeight: "600",
        color: "#374151",
    },
    calendarContainer: {},
    weekHeader: {
        flexDirection: "row",
    },
    weekDayCell: {
        flex: 1,
        alignItems: "center",
        paddingVertical: 8,
    },
    weekDayText: {
        fontSize: 14,
        fontWeight: "500",
        color: "#6B7280",
    },
    daysGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
    },
    dayCell: {
        width: "14.28%",
        aspectRatio: 1,
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
    },
    dayText: {
        fontSize: 16,
        color: "#374151",
    },
    todayText: {
        fontWeight: "600",
        color: "#374151",
    },
    emptyDay: {
        color: "#D1D5DB",
    },
    nextMonthDay: {
        fontSize: 16,
        color: "#D1D5DB",
    },
    eventIndicator: {
        position: "absolute",
        bottom: -2,
        width: "60%",
        height: 2,
        backgroundColor: "#6acb00",
        borderRadius: 2,
    },
    eventsSection: {
        marginHorizontal: 20,
        marginBottom: 30,
    },
    eventsTitle: {
        fontSize: 20,
        fontWeight: "600",
        color: "#374151",
        marginBottom: 15,
    },
    eventCard: {
        flexDirection: "row",
        borderRadius: 15,
        marginBottom: 15,
        gap: 15,
    },
    eventDate: {
        backgroundColor: "#6acb00",
        borderRadius: 12,
        width: 80,
        height: 80,
        justifyContent: "center",
        alignItems: "center",
    },
    eventDateNumber: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#FFFFFF",
    },
    eventDateMonth: {
        fontSize: 12,
        color: "#FFFFFF",
        marginTop: 2,
    },
    eventDetails: {
        flex: 1,
        justifyContent: "center",
    },
    eventTitle: {
        fontSize: 16,
        fontWeight: "600",
        color: "#374151",
        marginBottom: 4,
    },
    eventLocation: {
        fontSize: 14,
        color: "#6B7280",
        marginBottom: 2,
    },
    eventTime: {
        fontSize: 14,
        color: "#6B7280",
    },
});
