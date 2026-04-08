// Original overlay by 2ky (sky/@s2skky) — https://github.com/2222zz/osu-custom-overlay
// Refactored by Xc165543337 (@xc165543337)

const info_section = document.getElementById('info_section')
const style = document.getElementById('style')
const left_box = document.getElementById('left_box')
const right_box = document.getElementById('right_box')

const l_text = document.getElementById('l_text')
const l_number = document.getElementById('l_number')
const r_text = document.getElementById('r_text')
const r_number = document.getElementById('r_number')

const title = document.getElementById('title')
const subtitle = document.getElementById('subtitle')
const ur = document.getElementById('ur')

const HIT_KEYS = ['h320', 'h300', 'h200', 'h100', 'h50', 'h0']

const shadows = Object.fromEntries(HIT_KEYS.map(k => [k, document.getElementById(k + '_shadow')]))

const Odometer = globalThis.Odometer
const odometers = {}
for (const k of HIT_KEYS) {
    const el = document.getElementById(k)
    odometers[k] = Odometer
        ? new Odometer({ el, value: 0 })
        : {
              update(v) {
                  el.textContent = v
              }
          }
}

let l_index = 0,
    r_index = 0,
    s_index = 0,
    m_index = 0
let t_title, t_subtitle, t_left, t_right, t_ur, state
const t_hits = Object.fromEntries(HIT_KEYS.map(k => [k, undefined]))

const DEFAULTS = {
    left_box: 'star',
    right_box: 'ur',
    background: 'gray',
    subtitle: 'mapper',
    simple: 'off',
    l_r: 255,
    l_g: 140,
    l_b: 0,
    r_r: 0,
    r_g: 191,
    r_b: 255
}

function fadeOutShadow(el) {
    if (Number.parseFloat(el.style.opacity) > 0) {
        setTimeout(() => {
            el.style.opacity -= 0.05
        }, 80)
    }
}

function applyScrollText(el, text, maxWidth) {
    el.textContent = text
    el.style.width = 'max-content'
    if (el.offsetWidth >= maxWidth) {
        el.classList.add('over')
    } else {
        el.style.width = maxWidth + 'px'
        el.classList.remove('over')
    }
}

function applySettings(contents) {
    if (contents.left_box === 'star') {
        l_text.textContent = 'STAR RATE'
        l_index = 1
    } else if (contents.left_box === 'acc') {
        l_text.textContent = 'ACCURACY'
        l_index = 2
    } else if (contents.left_box === 'combo') {
        l_text.textContent = 'MAX-COMBO'
        l_index = 3
    }

    if (contents.right_box === 'ur') {
        r_text.textContent = 'UR'
        r_index = 1
    } else if (contents.right_box === 'pp') {
        r_text.textContent = 'PP'
        r_index = 2
    }

    const bgMap = {
        black: 'rgba(0,0,0,0.8)',
        white: 'rgba(255,255,255,0.12)',
        gray: 'rgba(26,26,26,0.8)'
    }
    if (bgMap[contents.background]) {
        info_section.style.backgroundColor = bgMap[contents.background]
    }

    if (contents.subtitle === 'mapper') s_index = 1
    else if (contents.subtitle === 'difficulty') s_index = 2

    if (contents.simple === 'on') {
        style.href = './css/style_simple.css'
        m_index = 1
    } else if (contents.simple === 'off') {
        style.href = './css/style.css'
        m_index = 2
    }

    left_box.style.backgroundColor = `rgba(${contents.l_r},${contents.l_g},${contents.l_b},1)`
    right_box.style.backgroundColor = `rgba(${contents.r_r},${contents.r_g},${contents.r_b},1)`
}

function updateVisibility(newState) {
    if (state !== newState) {
        state = newState
        if (state === 2) {
            setTimeout(() => {
                info_section.style.opacity = 1
            }, 1500)
        } else {
            for (const s of Object.values(shadows)) s.style.opacity = 0
            info_section.style.opacity = 0
        }
    }
    if (state !== 2) info_section.style.opacity = 0
}

function updateTitle(beatmap, play) {
    const newTitle = beatmap.artist + ' - ' + beatmap.title
    if (t_title !== newTitle) {
        t_title = newTitle
        applyScrollText(title, t_title, m_index === 1 ? 200 : 440)
    }

    if (s_index === 1 && t_subtitle !== beatmap.mapper) {
        t_subtitle = beatmap.mapper
        applyScrollText(subtitle, 'mapper : ' + t_subtitle, 440)
    } else if (s_index === 2 && t_subtitle !== beatmap.version) {
        t_subtitle = beatmap.version
        applyScrollText(subtitle, '[' + t_subtitle + ']', 440)
    }

    if (m_index === 1 && t_ur !== play.unstableRate) {
        t_ur = play.unstableRate
        ur.textContent = t_ur.toFixed(2)
    }
}

function updateBoxes(beatmap, play) {
    if (l_index === 1 && t_left !== beatmap.stats.stars.total) {
        t_left = beatmap.stats.stars.total
        l_number.textContent = t_left.toFixed(2)
    } else if (l_index === 2 && t_left !== play.accuracy) {
        t_left = play.accuracy
        l_number.textContent = t_left.toFixed(2)
    } else if (l_index === 3 && t_left !== play.combo.max) {
        t_left = play.combo.max
        l_number.textContent = t_left
    }

    if (r_index === 1 && t_right !== play.unstableRate) {
        t_right = play.unstableRate
        r_number.textContent = t_right.toFixed(2)
    } else if (r_index === 2 && t_right !== play.pp.current) {
        t_right = play.pp.current
        r_number.textContent = t_right
    }
}

function updateHits(play) {
    const hitSources = {
        h320: play.hits.geki,
        h300: play.hits[300],
        h200: play.hits.katu,
        h100: play.hits[100],
        h50: play.hits[50],
        h0: play.hits[0]
    }
    for (const key of HIT_KEYS) {
        const val = hitSources[key]
        if (t_hits[key] !== val) {
            t_hits[key] = val
            odometers[key].update(val)
            shadows[key].style.opacity = 1
        }
        fadeOutShadow(shadows[key])
    }
}

import WebSocketManager from './js/socket.js'

try {
    const r = await fetch('./setting/setting.json?t=' + Date.now())
    applySettings(await r.json())
} catch {
    applySettings(DEFAULTS)
}

const socket = new WebSocketManager(location.host)
socket.api_v2(
    function (data) {
        try {
            updateVisibility(data.state.number)
            updateTitle(data.beatmap, data.play)
            updateBoxes(data.beatmap, data.play)
            updateHits(data.play)
        } catch (err) {
            console.log(err)
        }
    },
    [
        { field: 'state', keys: ['number'] },
        {
            field: 'beatmap',
            keys: [
                'artist',
                'title',
                'mapper',
                'version',
                { field: 'stats', keys: [{ field: 'stars', keys: ['total'] }] }
            ]
        },
        {
            field: 'play',
            keys: [
                'accuracy',
                'unstableRate',
                { field: 'combo', keys: ['max'] },
                { field: 'pp', keys: ['current'] },
                {
                    field: 'hits',
                    keys: ['geki', '300', 'katu', '100', '50', '0']
                }
            ]
        }
    ]
)
