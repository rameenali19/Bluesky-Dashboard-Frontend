<script lang="ts">
    import { onMount } from "svelte";

    import {
        Chart,
        LineController,
        LineElement,
        PointElement,
        LinearScale,
        CategoryScale,
        Tooltip,
        Legend,
    } from "chart.js";

    import type { ActivityPerMinute } from "#lib/types/dashboard.js";

    Chart.register(
        LineController,
        LineElement,
        PointElement,
        LinearScale,
        CategoryScale,
        Tooltip,
        Legend,
    );

    interface Props {
        activities: ActivityPerMinute[];
    }

    let { activities }: Props = $props();

    let canvas: HTMLCanvasElement;
    let chart = $state<Chart | undefined>(undefined);

    onMount(() => {
        chart = new Chart(canvas, {
            type: "line",

            data: {
                labels: [],

                datasets: [
                    {
                        label: "Posts",
                        data: [],
                        borderColor: "#64748b",
                        backgroundColor: "rgba(100, 116, 139, 0.08)",
                        borderWidth: 2,
                        pointRadius: 2,
                        tension: 0.3,
                    },
                    {
                        label: "Likes",
                        data: [],
                        borderColor: "#94a3b8",
                        backgroundColor: "rgba(148, 163, 184, 0.08)",
                        borderWidth: 2,
                        pointRadius: 2,
                        tension: 0.3,
                    },
                    {
                        label: "Reposts",
                        data: [],
                        borderColor: "#475569",
                        backgroundColor: "rgba(71, 85, 105, 0.08)",
                        borderWidth: 2,
                        pointRadius: 2,
                        tension: 0.3,
                    },
                ],
            },

            options: {
                responsive: true,
                maintainAspectRatio: false,

                plugins: {
                    legend: {
                        position: "top",
                        labels: {
                            color: "#64748b",
                            usePointStyle: true,
                            boxWidth: 8,
                        },
                    },
                },

                scales: {
                    x: {
                        ticks: {
                            color: "#94a3b8",
                            maxTicksLimit: 12,
                        },
                        grid: {
                            color: "#f1f5f9",
                        },
                    },

                    y: {
                        beginAtZero: true,
                        ticks: {
                            color: "#94a3b8",
                            precision: 0,
                        },
                        grid: {
                            color: "#e2e8f0",
                        },
                    },
                },
            },
        });

        return () => {
            chart?.destroy();
        };
    });

    $effect(() => {
        const data = activities;

        if (!chart) return;

        chart.data.labels = data.map((item) =>
            new Date(item._id).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
            }),
        );

        chart.data.datasets[0].data = data.map((item) => item.posts);
        chart.data.datasets[1].data = data.map((item) => item.likes);
        chart.data.datasets[2].data = data.map((item) => item.reposts);

        chart.update();
    });
</script>

<div class="rounded-xl border border-slate-200 bg-white p-5">
    <h2 class="mb-5 text-lg font-semibold text-slate-900">
        Activity Per Minute
    </h2>

    <div class="h-80">
        <canvas bind:this={canvas}></canvas>
    </div>
</div>
