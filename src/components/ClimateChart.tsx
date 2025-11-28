"use client";

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    Filler,
} from "chart.js";
import { Line, Bar } from "react-chartjs-2";

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

export function TemperatureChart() {
    const options = {
        responsive: true,
        plugins: {
            legend: {
                position: "top" as const,
            },
            title: {
                display: true,
                text: "Global Temperature Anomaly (1880-2023)",
            },
        },
        scales: {
            y: {
                grid: {
                    color: "rgba(0, 0, 0, 0.05)",
                },
            },
            x: {
                grid: {
                    display: false,
                },
            },
        },
    };

    const labels = ["1880", "1900", "1920", "1940", "1960", "1980", "2000", "2020", "2023"];

    const data = {
        labels,
        datasets: [
            {
                fill: true,
                label: "Temperature Anomaly (°C)",
                data: [-0.16, -0.08, -0.27, 0.12, -0.03, 0.26, 0.54, 1.02, 1.17],
                borderColor: "rgb(255, 99, 132)",
                backgroundColor: "rgba(255, 99, 132, 0.2)",
                tension: 0.4,
            },
        ],
    };

    return <Line options={options} data={data} />;
}

export function EmissionsChart() {
    const options = {
        responsive: true,
        plugins: {
            legend: {
                position: "top" as const,
            },
            title: {
                display: true,
                text: "Global CO2 Emissions (Gt)",
            },
        },
    };

    const labels = ["1950", "1960", "1970", "1980", "1990", "2000", "2010", "2020"];

    const data = {
        labels,
        datasets: [
            {
                label: "CO2 Emissions",
                data: [6, 9, 15, 19, 22, 25, 33, 35],
                backgroundColor: "rgba(53, 162, 235, 0.6)",
            },
        ],
    };

    return <Bar options={options} data={data} />;
}
