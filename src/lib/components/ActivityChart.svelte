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
        Legend
    } from "chart.js";

    import type { ActivityPerMinute } from "#lib/types/dashboard.js";

    Chart.register(
        LineController,
        LineElement,
        PointElement,
        LinearScale,
        CategoryScale,
        Tooltip,
        Legend
    );

    interface Props {
        activities: ActivityPerMinute[];
    }

    let { activities }: Props = $props();

    let canvas: HTMLCanvasElement;
    let chart: Chart | undefined;

    onMount(() => {
        chart = new Chart(canvas, {
            type: "line",
            data: {
                labels: [],
                datasets: [
                    {
                        label: "Posts",
                        data: [],
                        borderColor: "#38bdf8",
                        tension: 0.3
                    },
                    {
                        label: "Likes",
                        data: [],
                        borderColor: "#f472b6",
                        tension: 0.3
                    },
                    {
                        label: "Reposts",
                        data: [],
                        borderColor: "#a78bfa",
                        tension: 0.3
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });

        return () => chart?.destroy();
    });

    $effect(() => {
        const data = activities;

        if (!chart) return;

        chart.data.labels = data.map(item =>
            new Date(item._id).toLocaleTimeString()
        );

        chart.data.datasets[0].data = data.map(item => item.posts);
        chart.data.datasets[1].data = data.map(item => item.likes);
        chart.data.datasets[2].data = data.map(item => item.reposts);

        chart.update();
    });
</script>

<div class="rounded-xl border border-slate-700 bg-slate-800 p-5">
    <h2 class="mb-5 text-lg font-semibold text-white">
        Activity Per Minute
    </h2>

    <div class="h-80">
        <canvas bind:this={canvas}></canvas>
    </div>
</div>