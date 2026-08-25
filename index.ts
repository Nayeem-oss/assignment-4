
function getBatteryStatus(percentage: number): string {
    let finalStatus: string = "";

    if (percentage >= 0 && percentage <= 20) {
        finalStatus = "Low";
    } else if (percentage >= 21 && percentage <= 50) {
        finalStatus = "Medium";
    } else if (percentage >= 51 && percentage <= 90) {
        finalStatus = "High";
    } else if (percentage >= 91 && percentage <= 100) {
        finalStatus = "Full";
    }

    return finalStatus;
}

interface Booking {
    name: string;
    guests: number;
    time: string;
}

function formatBookingConfirmation(booking: Booking): string {
    let clientName: string = booking.name;
    let totalPeople: number = booking.guests;
    let eventTime: string = booking.time;
    
    let textResult: string = clientName + "'s table for " + totalPeople + " guests is confirmed at " + eventTime + ".";
    return textResult;
}


function calculateWeeklyTotal(expenses: number[]): number {
    let totalCost: number = 0;

    for (let i = 0; i < expenses.length; i++) {
        let currentAmount: number = expenses[i];
        totalCost = totalCost + currentAmount;
    }

    return totalCost;
}


type Light = "red" | "yellow" | "green";

function getTrafficAction(light: Light): string {
    let signalAction: string = "";

    if (light === "red") {
        signalAction = "Stop";
    } else if (light === "yellow") {
        signalAction = "Slow Down";
    } else if (light === "green") {
        signalAction = "Go";
    }

    return signalAction;
}


function getQuizSummary(scores: number[]): { total: number; average: number } {
    let totalMarks: number = 0;
    let itemsCount: number = scores.length;

    if (itemsCount === 0) {
        return { total: 0, average: 0 };
    }

    for (let i = 0; i < scores.length; i++) {
        totalMarks = totalMarks + scores[i];
    }

    let averageMarks: number = totalMarks / itemsCount;

    let outputObject = { 
        total: totalMarks, 
        average: averageMarks 
    };

    return outputObject;
}


