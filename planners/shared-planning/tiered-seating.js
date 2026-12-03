(function () {
    // All distances are metres from the front-left corner. Rows share one elevation
    // model with the shell, coverage overlays, seat picking and acoustic estimates.
    function hallLayout({width, depth, height = 3}) {
        if (!RoomScheduler.isTiered(width, depth) || width < 4 || width > 30 || depth < 5 || depth > 50) return null;
        const start = Math.min(3.25, depth * .34);
        const pitch = Math.min(1.5, (depth - start - 1.6) / 2);
        const rows = Math.max(2, 1 + Math.floor((depth - 2.15 - start) / pitch));
        const rise = Math.min(.115, Math.max(0, height - 2.22) / (rows - 1));
        const bank = Math.max(1, Math.floor((width / 2 - 1.35) / 1.03));
        const tiers = [], seats = [];
        for (let row = 0; row < rows; row++) {
            const z = start + row * pitch, top = .02 + row * rise;
            tiers.push({start:z, end:row === rows-1 ? depth : z+pitch, top});
            for (let column = 0; column < bank * 2; column++) {
                const side = column < bank ? -1 : 1;
                const index = column < bank ? bank-column-1 : column-bank;
                const x = width/2 + side*(.71 + (.5+index)*(width/2-1.10)/bank);
                seats.push({row, column, x, y:z+pitch*.47, rise:top});
            }
        }
        return {tiers, seats, bank, rows};
    }
    globalThis.TieredSeating = {hallLayout};
})();
