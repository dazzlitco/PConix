; PConix Roblox sensitivity test (AutoHotkey v2)
; Sends an exact number of mouse counts so we can measure how far Roblox turns per count.
; Hotkeys:
;   F1  turn by the current count (aim for exactly one full 360-degree turn)
;   F8  turn by half the count (should face exactly the opposite way)
;   F2 / F3  count +100 / -100
;   F4 / F5  count +10  / -10
;   F6 / F7  count +1   / -1
;   F12 quit
; Do not touch the mouse while a turn is running.

#Requires AutoHotkey v2.0
#SingleInstance Force

global total := 10000   ; counts sent by F1
global chunk := 20      ; counts per small step

ShowN() {
    ToolTip("Counts: " total "`nF1 turn | F8 half turn`nF2/F3 +/-100  F4/F5 +/-10  F6/F7 +/-1`nF12 quit", 10, 10)
}

MoveCounts(n) {
    remaining := n
    while (remaining > 0) {
        step := Min(chunk, remaining)
        DllCall("mouse_event", "UInt", 0x0001, "Int", step, "Int", 0, "UInt", 0, "UPtr", 0)
        remaining -= step
        Sleep 2
    }
}

Adjust(delta) {
    global total
    total := Max(1, total + delta)
    ShowN()
}

F1:: MoveCounts(total)
F8:: MoveCounts(total // 2)
F2:: Adjust(100)
F3:: Adjust(-100)
F4:: Adjust(10)
F5:: Adjust(-10)
F6:: Adjust(1)
F7:: Adjust(-1)
F12:: ExitApp

ShowN()
