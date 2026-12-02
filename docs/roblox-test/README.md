# Roblox sensitivity test

Goal: measure how many degrees Roblox turns per mouse count, at several Camera Sensitivity settings, so the Roblox converter page can cite a PConix measurement.

## Setup (once)

1. Install **AutoHotkey v2** from autohotkey.com.
2. Save `roblox-yaw-test.ahk` to your PC and double-click it. A small box with the counts appears in the top-left corner.
3. Windows mouse settings: Settings → Bluetooth & devices → Mouse → Additional mouse settings → Pointer Options. Untick **Enhance pointer precision** for the test (you can turn it back on afterwards).
4. Open Roblox and join a simple experience with a clear vertical edge to aim at, such as a pillar or a wall corner.
5. Make mouse movement turn the camera without holding a button: zoom all the way into first person, or turn on Shift Lock if the experience allows it. Write down which you used.

## Measure (repeat for each sensitivity)

1. Press Esc → Settings and set **Camera Sensitivity**. Write down the value exactly as Roblox shows it.
2. Line the centre of the screen up with your vertical edge. Do not touch the mouse.
3. Press **F1**. The camera turns by the count shown in the box.
   - Stopped short of a full turn: increase the count (F2, F4, F6).
   - Went past: decrease it (F3, F5, F7).
   - Line up again and press F1. Repeat until one F1 press brings you back exactly onto the edge.
4. Check: press **F1** three more times. You should stay on the edge. Then press **F8**: you should face exactly the opposite way.
5. Write down the final count.

Test at least four sensitivity values: the **lowest**, the **highest**, your **normal** one, and **one in between**.

## Send back

| Camera Sensitivity (as shown) | Counts for one full turn | Stayed aligned after 3 more F1? | F8 faced opposite? |
| --- | --- | --- | --- |
| | | | |

Also note: first person or Shift Lock, the experience you used, and the date.

## How the results are used

For each row, yaw (degrees per count at sensitivity 1) = 360 ÷ (counts × sensitivity). If yaw comes out the same in every row, Roblox scales in a straight line and one number converts it. If it differs, the page publishes the measured table instead of a formula.
