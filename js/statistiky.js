// === 1. KOMPLETNÍ DATA SENIORSKÉ KARIÉRY PAVLA FRANCOUZE ===
const CAREER_STATS = [
    { season: '2022/23', team: 'Colorado Avalanche', league: 'NHL', phase: 'Základní část', gp: 16, w: 8, l: 7, so: 1, gaa: 2.61, sv: 91.5, note: 'Poslední sezóna v kariéře' },
    { season: '2021/22', team: 'Colorado Avalanche', league: 'NHL', phase: 'Play-off', gp: 7, w: 6, l: 0, so: 1, gaa: 2.81, sv: 90.6, note: '🏆 Vítěz Stanley Cupu (bilance 6–0)' },
    { season: '2021/22', team: 'Colorado Avalanche', league: 'NHL', phase: 'Základní část', gp: 21, w: 15, l: 5, so: 2, gaa: 2.55, sv: 91.6, note: '' },
    { season: '2021/22', team: 'Colorado Eagles', league: 'AHL', phase: 'Základní část', gp: 4, w: 3, l: 1, so: 1, gaa: 1.52, sv: 94.5, note: 'Rozchytání po zranění' },
    { season: '2019/20', team: 'Colorado Avalanche', league: 'NHL', phase: 'Play-off', gp: 6, w: 2, l: 4, so: 1, gaa: 3.23, sv: 89.2, note: '' },
    { season: '2019/20', team: 'Colorado Avalanche', league: 'NHL', phase: 'Základní část', gp: 34, w: 21, l: 7, so: 1, gaa: 2.41, sv: 92.3, note: 'První plná sezóna v NHL' },
    { season: '2018/19', team: 'Colorado Avalanche', league: 'NHL', phase: 'Základní část', gp: 2, w: 0, l: 2, so: 0, gaa: 1.96, sv: 94.3, note: 'Debut v NHL' },
    { season: '2018/19', team: 'Colorado Eagles', league: 'AHL', phase: 'Play-off', gp: 4, w: 1, l: 3, so: 0, gaa: 3.31, sv: 89.5, note: '' },
    { season: '2018/19', team: 'Colorado Eagles', league: 'AHL', phase: 'Základní část', gp: 49, w: 27, l: 17, so: 3, gaa: 2.68, sv: 91.8, note: '⭐ AHL All-Star Game' },
    { season: '2017/18', team: 'Traktor Čeljabinsk', league: 'KHL', phase: 'Play-off', gp: 12, w: 6, l: 5, so: 0, gaa: 1.90, sv: 94.9, note: 'Finále Východní konference' },
    { season: '2017/18', team: 'Traktor Čeljabinsk', league: 'KHL', phase: 'Základní část', gp: 35, w: 15, l: 11, so: 5, gaa: 1.80, sv: 94.6, note: '⭐ Nejlepší brankář KHL & 1. All-Star tým' },
    { season: '2017/18', team: 'Česko', league: 'Reprezentace', phase: 'Turnaj', gp: 6, w: 2, l: 2, so: 0, gaa: 2.27, sv: 90.5, note: 'ZOH Pchjongčchang (4. místo)' },
    { season: '2016/17', team: 'Traktor Čeljabinsk', league: 'KHL', phase: 'Play-off', gp: 6, w: 2, l: 4, so: 0, gaa: 2.15, sv: 92.4, note: '' },
    { season: '2016/17', team: 'Traktor Čeljabinsk', league: 'KHL', phase: 'Základní část', gp: 30, w: 14, l: 9, so: 5, gaa: 1.43, sv: 95.3, note: '⭐ Nejlepší SV% v KHL & All-Star Game' },
    { season: '2015/16', team: 'Traktor Čeljabinsk', league: 'KHL', phase: 'Základní část', gp: 18, w: 3, l: 7, so: 0, gaa: 2.21, sv: 92.4, note: 'První sezóna v KHL' },
    { season: '2015/16', team: 'Česko', league: 'Reprezentace', phase: 'Turnaj', gp: 4, w: 3, l: 0, so: 0, gaa: 2.45, sv: 89.6, note: 'MS v Rusku' },
    { season: '2014/15', team: 'HC Verva Litvínov', league: 'Extraliga', phase: 'Play-off', gp: 17, w: 12, l: 5, so: 4, gaa: 1.38, sv: 95.3, note: '🏆 Mistr Extraligy & MVP play-off' },
    { season: '2014/15', team: 'HC Verva Litvínov', league: 'Extraliga', phase: 'Základní část', gp: 46, w: 34, l: 12, so: 7, gaa: 2.08, sv: 93.2, note: '⭐ Nejlepší brankář ELH, nejvíce nul (7)' },
    { season: '2013/14', team: 'HC Verva Litvínov', league: 'Extraliga', phase: 'Play-off', gp: 2, w: 2, l: 0, so: 0, gaa: 1.00, sv: 97.0, note: 'Skupina o umístění (play-out)' },
    { season: '2013/14', team: 'HC Verva Litvínov', league: 'Extraliga', phase: 'Základní část', gp: 48, w: 24, l: 24, so: 6, gaa: 2.02, sv: 93.3, note: '' },
    { season: '2012/13', team: 'HC Verva Litvínov', league: 'Extraliga', phase: 'Play-off', gp: 7, w: 3, l: 4, so: 2, gaa: 2.18, sv: 93.6, note: '' },
    { season: '2012/13', team: 'HC Verva Litvínov', league: 'Extraliga', phase: 'Základní část', gp: 46, w: 26, l: 20, so: 1, gaa: 2.59, sv: 92.1, note: '⭐ Nejlepší brankář ELH' },
    { season: '2012/13', team: 'Česko', league: 'Reprezentace', phase: 'Turnaj', gp: 2, w: 0, l: 0, so: 0, gaa: 0.00, sv: 100.0, note: 'MS ve Švédsku (střídání)' },
    { season: '2011/12', team: 'HC Oceláři Třinec', league: 'Extraliga', phase: 'Základní část', gp: 1, w: 0, l: 1, so: 0, gaa: 6.00, sv: 80.0, note: 'Hostování' },
    { season: '2011/12', team: 'HC Slovan Ústečtí Lvi', league: '1. liga', phase: 'Základní část', gp: 16, w: 12, l: 4, so: 3, gaa: 1.77, sv: 93.9, note: '' },
    { season: '2010/11', team: 'HC Slovan Ústečtí Lvi', league: 'Extraliga', phase: 'Play-off', gp: 6, w: 3, l: 3, so: 1, gaa: 2.28, sv: 92.0, note: 'Baráž o Extraligu' },
    { season: '2010/11', team: 'HC Slovan Ústečtí Lvi', league: '1. liga', phase: 'Play-off', gp: 10, w: 9, l: 1, so: 0, gaa: 1.79, sv: 94.4, note: '🏆 Vítěz 1. ligy' },
    { season: '2010/11', team: 'HC Slovan Ústečtí Lvi', league: '1. liga', phase: 'Základní část', gp: 15, w: 10, l: 5, so: 1, gaa: 2.08, sv: 92.6, note: '' },
    { season: '2010/11', team: 'SK Horácká Slavia Třebíč', league: '1. liga', phase: 'Základní část', gp: 15, w: 9, l: 6, so: 3, gaa: 1.77, sv: 95.2, note: 'Hostování – nejlepší SV% v lize' },
    { season: '2009/10', team: 'HC Plzeň 1929', league: 'Extraliga', phase: 'Základní část', gp: 8, w: 3, l: 5, so: 0, gaa: 3.71, sv: 86.8, note: '' },
    { season: '2009/10', team: 'SK Horácká Slavia Třebíč', league: '1. liga', phase: 'Play-off', gp: 9, w: 5, l: 4, so: 0, gaa: 2.71, sv: 92.6, note: 'Hostování' },
    { season: '2009/10', team: 'SK Horácká Slavia Třebíč', league: '1. liga', phase: 'Základní část', gp: 4, w: 2, l: 2, so: 1, gaa: 1.76, sv: 94.8, note: 'Hostování' },
    { season: '2009/10', team: 'HC Tábor', league: '1. liga', phase: 'Základní část', gp: 9, w: 5, l: 4, so: 0, gaa: 2.42, sv: 90.6, note: 'Hostování' },
    { season: '2008/09', team: 'HC Plzeň', league: 'Extraliga', phase: 'Play-off', gp: 5, w: 0, l: 5, so: 0, gaa: 1.92, sv: 94.1, note: 'První play-off mezi dospělými' },
    { season: '2008/09', team: 'HC Plzeň', league: 'Extraliga', phase: 'Základní část', gp: 15, w: 6, l: 9, so: 0, gaa: 2.96, sv: 92.2, note: 'Debut v Extralize (18 let)' },
    { season: '2008/09', team: 'SHC Klatovy', league: '1. liga', phase: 'Základní část', gp: 1, w: 0, l: 1, so: 0, gaa: 9.60, sv: 0.0, note: 'Start ve 2. lize (hostování)' }
];

// === 2. DATABÁZE VYBRANÝCH ZÁPASŮ (SNADNO ROZŠIŘITELNÁ O DALŠÍ ZÁPASY Z HOKEJ.CZ) ===
// Stačí zkopírovat jeden řádek {...} a doplnit další zápasy.
const MATCH_DATABASE = [
    { date: '13. 04. 2023', season: '2022/23', league: 'NHL', phase: 'Základní část', match: 'Colorado Avalanche – Winnipeg Jets', result: 'Výhra', so: false, note: 'Poslední utkání profesionální kariéry v NHL' },
    { date: '02. 06. 2022', season: '2021/22', league: 'NHL', phase: 'Play-off', match: 'Colorado Avalanche – Edmonton Oilers', result: '4:0', so: true, note: '2. zápas finále konference – 1. nula brankáře Avs ve finále konference od P. Roye (2002)' },
    { date: '21. 02. 2020', season: '2019/20', league: 'NHL', phase: 'Základní část', match: 'Anaheim Ducks – Colorado Avalanche', result: '0:1', so: true, note: 'První vychytané čisté konto v NHL' },
    { date: '22. 12. 2018', season: '2018/19', league: 'NHL', phase: 'Základní část', match: 'Arizona Coyotes – Colorado Avalanche', result: '6:4', so: false, note: 'Debut v NHL (střídal Grubauera, 21 z 22 zákroků – 95,5 %)' },
    { date: '24. 02. 2018', season: '2017/18', league: 'Reprezentace', phase: 'ZOH 2018', match: 'Česko – Kanada', result: '4:6', so: false, note: 'Utkání o bronzovou medaili na ZOH v Pchjongčchangu' },
    { date: '21. 11. 2017', season: '2017/18', league: 'KHL', phase: 'Základní část', match: 'Dinamo Riga – Traktor Čeljabinsk', result: '60 min / 25 zák.', so: false, note: 'Zápas základní části KHL v životní sezóně (SV% 94,6 %)' },
    { date: '23. 10. 2016', season: '2016/17', league: 'KHL', phase: 'Základní část', match: 'Admiral Vladivostok – Traktor Čeljabinsk', result: 'Čisté konto', so: true, note: 'První vychytaná nula v KHL' },
    { date: '26. 09. 2015', season: '2015/16', league: 'KHL', phase: 'Základní část', match: 'Traktor Čeljabinsk – Avtomobilist Jekatěrinburg', result: 'Debut', so: false, note: 'Premiérový start v KHL' },
    { date: '23. 04. 2015', season: '2014/15', league: 'Extraliga', phase: 'Play-off (Finále)', match: 'HC Oceláři Třinec – HC Verva Litvínov', result: '0:2', so: true, note: '🏆 Rozhodující 7. zápas finále – historický titul Litvínova s nulou!' },
    { date: '24. 10. 2012', season: '2012/13', league: 'Extraliga', phase: 'Základní část', match: 'HC Mountfield ČB – HC Verva Litvínov', result: '0:3', so: true, note: 'První vychytané čisté konto v Extralize' },
    { date: '02. 11. 2008', season: '2008/09', league: 'Extraliga', phase: 'Základní část', match: 'HC Slavia Praha – HC Lasselsberger Plzeň', result: 'Debut', so: false, note: 'První zápas v nejvyšší české soutěži (18 let)' }
];

// === POMOCNÉ FUNKCE ===
function formatLeadingZeros(num, digits = 4) {
    const str = String(Math.round(num));
    const zerosCount = Math.max(0, digits - str.length);
    const zeros = '0'.repeat(zerosCount);
    return zeros ? `<span class="leading-zero">${zeros}</span>${str}` : str;
}

function animateHeroCounter(element, target, duration = 1200) {
    if (!element) return;
    const startTime = performance.now();

    function step(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // cubic ease-out
        const current = Math.round(eased * target);
        element.innerHTML = formatLeadingZeros(current, 4);
        if (progress < 1) {
            requestAnimationFrame(step);
        }
    }
    requestAnimationFrame(step);
}

function getLeagueBadgeClass(league) {
    switch (league) {
        case 'NHL': return 'badge-nhl';
        case 'AHL': return 'badge-ahl';
        case 'KHL': return 'badge-khl';
        case 'Extraliga': return 'badge-extraliga';
        case 'Reprezentace': return 'badge-rep';
        default: return 'badge-other';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // === 1. HERO POČÍTADLA (DYNAMICKY Z DAT + ANIMACE) ===
    const nhlRows = CAREER_STATS.filter(r => r.league === 'NHL');
    const clubRows = CAREER_STATS.filter(r => r.league !== 'Reprezentace');

    const nhlSO = nhlRows.reduce((acc, r) => acc + r.so, 0);
    const nhlGP = nhlRows.reduce((acc, r) => acc + r.gp, 0);
    const allSO = clubRows.reduce((acc, r) => acc + r.so, 0);
    const allGP = clubRows.reduce((acc, r) => acc + r.gp, 0);

    animateHeroCounter(document.getElementById('hero-nhl-so'), nhlSO, 1000);
    animateHeroCounter(document.getElementById('hero-nhl-gp'), nhlGP, 1200);
    animateHeroCounter(document.getElementById('hero-all-so'), allSO, 1300);
    animateHeroCounter(document.getElementById('hero-all-gp'), allGP, 1500);

    // === 2. SCROLL REVEAL ANIMACE SEKCÍ ===
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08 });
        revealEls.forEach(el => observer.observe(el));
    } else {
        revealEls.forEach(el => el.classList.add('in-view'));
    }

    // === 3. STAV FILTRŮ A ŘAZENÍ PRO KARIÉRNÍ TABULKU ===
    const state = {
        league: 'all',
        phase: 'all',
        team: 'all',
        minSv: 0,
        search: '',
        sortKey: 'season',
        sortDir: 'desc'
    };

    // Naplnění výběru klubů
    const teamSelect = document.getElementById('team-filter');
    const uniqueTeams = [...new Set(CAREER_STATS.map(r => r.team))].sort((a, b) => a.localeCompare(b, 'cs'));
    uniqueTeams.forEach(team => {
        const opt = document.createElement('option');
        opt.value = team;
        opt.textContent = team;
        teamSelect.appendChild(opt);
    });

    const careerTbody = document.getElementById('career-tbody');
    const careerCount = document.getElementById('career-count');
    const svSlider = document.getElementById('sv-slider');
    const svSliderVal = document.getElementById('sv-slider-value');
    const careerSearch = document.getElementById('career-search');
    const leagueBarsEl = document.getElementById('league-bars');

    function updateSliderLabel() {
        svSliderVal.textContent = state.minSv === 0
            ? 'Vše (od 0 %)'
            : `${state.minSv.toFixed(1).replace('.', ',')} %`;
    }
    updateSliderLabel();

    function renderCareer() {
        const query = state.search.trim().toLowerCase();

        let filtered = CAREER_STATS.filter(row => {
            if (state.league !== 'all' && row.league !== state.league) return false;
            if (state.phase !== 'all' && row.phase !== state.phase) return false;
            if (state.team !== 'all' && row.team !== state.team) return false;
            if (row.sv < state.minSv) return false;
            if (query) {
                const haystack = `${row.season} ${row.team} ${row.league} ${row.phase} ${row.note}`.toLowerCase();
                if (!haystack.includes(query)) return false;
            }
            return true;
        });

        // Řazení
        filtered.sort((a, b) => {
            const valA = a[state.sortKey];
            const valB = b[state.sortKey];
            let cmp = 0;
            if (typeof valA === 'number' && typeof valB === 'number') {
                cmp = valA - valB;
            } else {
                cmp = String(valA).localeCompare(String(valB), 'cs');
            }
            return state.sortDir === 'asc' ? cmp : -cmp;
        });

        // Počet výsledků
        careerCount.textContent = `Zobrazeno ${filtered.length} z ${CAREER_STATS.length} záznamů`;

        // Přepočet KPI karet (vážené průměry podle počtu zápasů)
        const totalGP = filtered.reduce((s, r) => s + r.gp, 0);
        const totalW = filtered.reduce((s, r) => s + r.w, 0);
        const totalSO = filtered.reduce((s, r) => s + r.so, 0);

        const validSvRows = filtered.filter(r => r.sv > 0);
        const svGpSum = validSvRows.reduce((s, r) => s + r.gp, 0);
        const weightedSV = svGpSum > 0
            ? validSvRows.reduce((s, r) => s + r.sv * r.gp, 0) / svGpSum
            : 0;
        const weightedGAA = totalGP > 0
            ? filtered.reduce((s, r) => s + r.gaa * r.gp, 0) / totalGP
            : 0;

        document.getElementById('kpi-gp').textContent = totalGP;
        document.getElementById('kpi-wins').textContent = totalW;
        document.getElementById('kpi-so').textContent = totalSO;
        document.getElementById('kpi-sv').textContent = `${weightedSV.toFixed(2).replace('.', ',')} %`;
        document.getElementById('kpi-gaa').textContent = weightedGAA.toFixed(2).replace('.', ',');

        // Pulzní efekt KPI karet při změně filtru
        document.querySelectorAll('.kpi-card').forEach(card => {
            card.classList.remove('pulse');
            void card.offsetWidth;
            card.classList.add('pulse');
        });

        // Animované srovnávací bary podle soutěží
        renderLeagueBars(filtered);

        // Vykreslení řádků tabulky se stagger animací
        if (filtered.length === 0) {
            careerTbody.innerHTML = `<tr class="empty-row"><td colspan="11">Žádné statistiky neodpovídají vybraným filtrům. Zkuste filtry upravit nebo vymazat.</td></tr>`;
            return;
        }

        careerTbody.innerHTML = filtered.map((row, idx) => `
            <tr style="--row-index: ${idx}">
                <td><strong>${row.season}</strong></td>
                <td>${row.team}</td>
                <td><span class="league-badge ${getLeagueBadgeClass(row.league)}">${row.league}</span></td>
                <td>${row.phase}</td>
                <td class="num"><strong>${row.gp}</strong></td>
                <td class="num">${row.w}</td>
                <td class="num">${row.l}</td>
                <td class="num">${row.so > 0 ? `<span class="so-pill">${row.so}</span>` : '0'}</td>
                <td class="num">${row.gaa.toFixed(2).replace('.', ',')}</td>
                <td class="num"><strong>${row.sv > 0 ? row.sv.toFixed(1).replace('.', ',') + ' %' : '–'}</strong></td>
                <td class="trophy-note">${row.note || '–'}</td>
            </tr>
        `).join('');
    }

    function renderLeagueBars(rows) {
        const groups = {};
        rows.forEach(r => {
            if (r.sv <= 0) return;
            if (!groups[r.league]) groups[r.league] = { gp: 0, svWeighted: 0 };
            groups[r.league].gp += r.gp;
            groups[r.league].svWeighted += r.sv * r.gp;
        });

        const entries = Object.entries(groups)
            .map(([league, data]) => ({
                league,
                gp: data.gp,
                avgSv: data.svWeighted / data.gp
            }))
            .sort((a, b) => b.avgSv - a.avgSv);

        if (entries.length === 0) {
            leagueBarsEl.innerHTML = `<p style="color: var(--text-muted); font-size: 0.9rem;">Pro aktuální výběr nejsou k dispozici data k porovnání.</p>`;
            return;
        }

        leagueBarsEl.innerHTML = entries.map(item => `
            <div class="bar-item">
                <span class="bar-name">${item.league}</span>
                <div class="bar-track">
                    <div class="bar-fill" data-width="${Math.min(100, Math.max(8, (item.avgSv - 80) * 5))}%"></div>
                </div>
                <span class="bar-meta">${item.avgSv.toFixed(2).replace('.', ',')} % (${item.gp} Z)</span>
            </div>
        `).join('');

        // Spuštění plynulého naplnění lišt
        requestAnimationFrame(() => {
            leagueBarsEl.querySelectorAll('.bar-fill').forEach(bar => {
                bar.style.width = bar.dataset.width;
            });
        });
    }

    // Eventy pro pilulky soutěží
    document.querySelectorAll('#league-pills .filter-pill').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('#league-pills .filter-pill').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.league = btn.dataset.league;
            renderCareer();
        });
    });

    // Eventy pro fázi sezóny
    document.querySelectorAll('#phase-pills .filter-pill').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('#phase-pills .filter-pill').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.phase = btn.dataset.phase;
            renderCareer();
        });
    });

    // Select klubů, slider a vyhledávání
    teamSelect.addEventListener('change', () => {
        state.team = teamSelect.value;
        renderCareer();
    });

    svSlider.addEventListener('input', () => {
        state.minSv = parseFloat(svSlider.value);
        updateSliderLabel();
        renderCareer();
    });

    careerSearch.addEventListener('input', () => {
        state.search = careerSearch.value;
        renderCareer();
    });

    // Reset filtrů kariéry
    document.getElementById('reset-career-filters').addEventListener('click', () => {
        state.league = 'all';
        state.phase = 'all';
        state.team = 'all';
        state.minSv = 0;
        state.search = '';

        document.querySelectorAll('#league-pills .filter-pill').forEach((b, i) => b.classList.toggle('active', i === 0));
        document.querySelectorAll('#phase-pills .filter-pill').forEach((b, i) => b.classList.toggle('active', i === 0));
        teamSelect.value = 'all';
        svSlider.value = 0;
        careerSearch.value = '';
        updateSliderLabel();
        renderCareer();
    });

    // Řazení kliknutím na hlavičku sloupce
    document.querySelectorAll('#career-table th.sortable').forEach(th => {
        th.addEventListener('click', () => {
            const key = th.dataset.sort;
            if (state.sortKey === key) {
                state.sortDir = state.sortDir === 'desc' ? 'asc' : 'desc';
            } else {
                state.sortKey = key;
                state.sortDir = (key === 'team' || key === 'league' || key === 'phase') ? 'asc' : 'desc';
            }

            document.querySelectorAll('#career-table th.sortable').forEach(h => {
                h.classList.remove('active-sort');
                h.querySelector('.sort-icon').textContent = '↕';
            });
            th.classList.add('active-sort');
            th.querySelector('.sort-icon').textContent = state.sortDir === 'asc' ? '↑' : '↓';

            renderCareer();
        });
    });

    // === 4. DATABÁZE ZÁPASŮ (FILTROVÁNÍ + ANIMACE) ===
    const matchState = {
        league: 'all',
        search: '',
        onlySo: false
    };

    const matchesTbody = document.getElementById('matches-tbody');
    const matchCount = document.getElementById('match-count');
    const matchSearch = document.getElementById('match-search');
    const matchOnlySo = document.getElementById('match-only-so');

    function renderMatches() {
        const query = matchState.search.trim().toLowerCase();

        const filtered = MATCH_DATABASE.filter(m => {
            if (matchState.league !== 'all' && m.league !== matchState.league) return false;
            if (matchState.onlySo && !m.so) return false;
            if (query) {
                const text = `${m.date} ${m.season} ${m.league} ${m.phase} ${m.match} ${m.note}`.toLowerCase();
                if (!text.includes(query)) return false;
            }
            return true;
        });

        matchCount.textContent = `Zobrazeno ${filtered.length} z ${MATCH_DATABASE.length} zápasů`;

        if (filtered.length === 0) {
            matchesTbody.innerHTML = `<tr class="empty-row"><td colspan="8">Žádný zápas neodpovídá zadanému filtru.</td></tr>`;
            return;
        }

        matchesTbody.innerHTML = filtered.map((m, idx) => `
            <tr style="--row-index: ${idx}">
                <td><strong>${m.date}</strong></td>
                <td>${m.season}</td>
                <td><span class="league-badge ${getLeagueBadgeClass(m.league)}">${m.league}</span></td>
                <td>${m.phase}</td>
                <td><strong>${m.match}</strong></td>
                <td class="num">${m.result}</td>
                <td class="num">${m.so ? '<span class="so-pill">ANO (SO)</span>' : '–'}</td>
                <td class="trophy-note">${m.note}</td>
            </tr>
        `).join('');
    }

    document.querySelectorAll('#match-league-pills .filter-pill').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('#match-league-pills .filter-pill').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            matchState.league = btn.dataset.matchLeague;
            renderMatches();
        });
    });

    matchSearch.addEventListener('input', () => {
        matchState.search = matchSearch.value;
        renderMatches();
    });

    matchOnlySo.addEventListener('change', () => {
        matchState.onlySo = matchOnlySo.checked;
        renderMatches();
    });

    document.getElementById('reset-match-filters').addEventListener('click', () => {
        matchState.league = 'all';
        matchState.search = '';
        matchState.onlySo = false;
        document.querySelectorAll('#match-league-pills .filter-pill').forEach((b, i) => b.classList.toggle('active', i === 0));
        matchSearch.value = '';
        matchOnlySo.checked = false;
        renderMatches();
    });

    // První vykreslení obou tabulek
    renderCareer();
    renderMatches();
});