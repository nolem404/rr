function roundRobin() {
    const n = 4;
    const at = [0, 1, 2, 3];
    const bt = [5, 4, 2, 1];
    const tq = 2;

    const rt = [...bt];
    const wt = Array(n).fill(0);
    const tat = Array(n).fill(0);
    const ct = Array(n).fill(0);

    let current_time = 0, completed = 0;
    const queue = [];

    while (completed < n) {
        for (let i = 0; i < n; i++) {
            if (at[i] <= current_time && rt[i] > 0 && !queue.includes(i)) queue.push(i);
        }

        if (queue.length === 0) {
            current_time++;
            continue;
        }

        const idx = queue.shift();
        const exec_time = Math.min(rt[idx], tq);
        rt[idx] -= exec_time;
        current_time += exec_time;

        for (let i = 0; i < n; i++) {
            if (at[i] <= current_time && rt[i] > 0 && !queue.includes(i)) queue.push(i);
        }

        if (rt[idx] === 0) {
            completed++;
            ct[idx] = current_time;
            tat[idx] = ct[idx] - at[idx];
            wt[idx] = tat[idx] - bt[idx];
        } else queue.push(idx);
    }

    let avg_wt = wt.reduce((a,b)=>a+b,0)/n;
    let avg_tat = tat.reduce((a,b)=>a+b,0)/n;

    console.log("Process\tAT\tBT\tCT\tTAT\tWT");
    for (let i = 0; i < n; i++) {
        console.log(`P${i+1}\t${at[i]}\t${bt[i]}\t${ct[i]}\t${tat[i]}\t${wt[i]}`);
    }

    console.log(`\nAverage Waiting Time: ${avg_wt.toFixed(2)}`);
    console.log(`Average Turnaround Time: ${avg_tat.toFixed(2)}`);
}

roundRobin();
