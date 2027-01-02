# PP-ID8-APPS

In MGU Store, add `https://github.com/Boostedda13/PP-ID8-APPS/tree/main`
as the GitHub source and install **PP DATA** for iDrive 8. The current versions
are PP DATA `0.2.78`, Overlays `0.1.48`, Widgets `0.1.11` and Diagnostics `0.1.10`. The Store installs all three tools with PP DATA. With no saved shortcut layout, one PP DATA
icon appears centered to the left of Climate Menu. Settings → Overlays lets you replace it
or set the shortcut count to zero. The app icon, shortcut, and picker thumbnail share the enlarged PP lettering.

## Pause diagnostics

Before external diagnostics or flashing, park, turn the climate-bar **PP** switch Off and **leave PP DATA** using Home. Keep the app closed. Allow outstanding requests to finish and verify diagnostic traffic has stopped using your external tool. A red switch alone cannot confirm readiness to flash. Opening PP DATA starts its own foreground diagnostics even with the widgets Off.

## PP DATA cluster widget test

When installing or updating Overlays, MGU Store shows **Restart pending** on the companion if Cluster Renderer has not confirmed loading the PP DATA widget registration. While parked, use **MGU Store → Settings → Restart head unit** once if prompted. The update never requests an automatic reboot. If the registration is already loaded, proceed directly. While parked, try ROAD and use the steering-wheel content selector to choose **PP DATA**. Switch back by choosing Maps. BMW controls availability by layout.

Select **PP DATA** for pre-throttle gauge boost (generic boost when unavailable), ignition angles in cylinder order 1–6, mean knock retard, fuel alcohol percentage and intake temperature above ambient. Cylinder angles are not individual knock corrections. Select **PP FUEL** for rail pressure and lambda versus targets, low-side pressure and fuel alcohol percentage. Both use SAE display units. Support varies by DME. A dash indicates unavailable data. Readings are sampled at different times and are unsuitable for tuning logs.

**Car checks still open.** Standalone widget data passed on the G87 with 0.2.69. Release 0.2.70 refreshes the widget faster while PP DATA is open and reads the MHD flex fuel sensor on supported DME software. Release 0.2.71 skips readings the car already supplies, loads the shift pictures ahead of time and recovers better from missed readings. None of this has been checked on the car yet. See the [parked test and status captions](https://github.com/Boostedda13/car-apps/blob/main/apps/pp_engine_preview/source/docs/HANDOFF.md#parked-reproduction-and-acceptance).

Tap **PP** beside passenger heat on the bottom climate bar. This single switch works with zero shortcuts. The violet PP icon opens the dashboard separately. On first installation of PP DATA Widgets the switch starts Off. Tap once for green/right to enable widgets. Red/left turns off their surfaces and reader. The service remembers the setting across restarts.

PP DATA Widgets runs as a background service without an Apps tile. With PP On and a PP widget visible, it is designed to start PP DATA Diagnostics when the dashboard closes. While PP DATA is active, the selected widget shares the app's diagnostic queue. Fault Codes reserves that queue. Widgets issue no MHD commands. The widget service stores shift preferences separately after PP DATA sends them. Open the dashboard once to sync any existing custom shift settings. Independent live readings remain unverified on other vehicles.

In Settings, enable **Shift Encouragement** for live RPM or **Simulate** for a parked preview. Set **Shift images** to **Head unit** (default), **Dash**, or **Both**. Dash replaces whichever PP widget is selected and restores it when the picture clears. Allow five seconds for saved changes. For Simulate, open Engine with fresh zero vehicle speed. The preview uses only the artwork and stops on loss of focus, movement or missing speed.

The companion requires **Cluster renderer 0.11.0 or later** from Robert Nisipeanu’s iDrive Apps Store source. Maps on Cluster is unnecessary. The renderer reads the companion's registration at startup. Never manually restart the cluster renderer on iDrive 8.

Each seat button paints its own LED strip. While heat is on, the strip is a dark band with one LED per level the seat has: red for each confirmed level, dark gray for the rest. Each tap lights one more LED. The fifth tap turns every LED off on a four-level seat, and about three seconds later the strip is clear.

Only one tool may draw a seat button. While one of its seat buttons is on the screen, the companion keeps IterioDev Overlays’ button on that spot switched off. **PP DATA → Settings → Overlays → Hide IterioDev seat buttons** switches off both of that tool’s seat buttons at once. How the dark strip looks on the dash still needs confirmation on the car. [Drawing and verification](https://github.com/Boostedda13/car-apps/blob/main/apps/pp_engine_preview/source/docs/HEATED-SEAT-DRAWING.md)

Once ClimateMaster identifies a seat, an incomplete reading cannot replace its heat level with one from another service.
Rapid taps during a pending change are ignored. After a vehicle wake, the companion waits for fresh seat status and retries missing
firmware artwork.
PP DATA restores the dashboard after an outside touch when it
still has focus. The factory Home and Climate Menu keep their normal behavior.
Restart iDrive if the Store lists a restart as pending.

Use the Store’s **Update** action to keep gauge limits, warning and alarm values
and switches, units, language, MHD preferences, and learned fuel calibration. If the
Store replaces PP DATA on reboot, the companion can restore preferences from
the matching installer backup. Any edits made while waiting are merged into the
restored settings. Recovery requires the installer to retain the backup and its update record.

In regular **Settings**, the rows to the right of the gauge table are **Shift
Encouragement**, **MHD strip**, **Español**, and **Display units**. Enabling Shift
Encouragement adds its two RPM settings beneath the switch. Shift images appears beside MHD strip when available. Tap anywhere
on Display units, or highlight it with the knob and press, to switch between
Metric and SAE. The row shows the current unit system and the gauges use the new
units immediately. The outlined **Overlays** button beneath the stack has a
right-pointing arrow and opens the Overlays settings page.

With **Español** enabled, **Engine** shows **Jomar's** beside the full green
G80 thumbnail. The optional **MHD strip** shows one small LED and the latest DME status to the right of Max Cooling. A green **Map 1 accepted by DME**, for example, confirms that the DME acknowledged the selection. Unselected choices have a visible outline. On DME software `00005C64` and `00005D55`, opening or returning to Engine reads the current map. Missed startup replies retry automatically. If the DME reports a single unsupported program, its ID appears in the amber status message.
[Compatibility and validation](https://github.com/Boostedda13/car-apps/blob/main/apps/pp_engine_preview/source/docs/HANDOFF.md#mhd-map-readback-and-command-feedback)

For the live shift indicator, turn on **Shift Encouragement** in regular Settings.
Set **Start RPM** and **Optimal shift point RPM**, then leave **Simulate** off. Open **Engine** for head-unit images. Choose whole RPM from 1 through 12,000 with Optimal above Start.
The first of the original eight pictures appears at Start RPM. The other seven
begin at equal intervals. The last picture has a single up-arrow and holds at
the optimal RPM and above. For example, a start of 5,800 and an optimal point
of 7,200 puts the pictures 200 RPM apart. Falling RPM follows the same thresholds.
The picture clears below Start RPM or when the live reading expires. You can
change the Engine speed warning and alarm separately. A new installation starts
at 6,000 and 7,200 RPM. On upgrade, a valid previous Engine speed alarm above
6,000 initializes Optimal, including an alarm that was Off or a default derived
from the old gauge maximum and active warning.

To test the eight pictures, open regular **Settings** and turn on **Simulate**
beside **Shift Encouragement**, then open **Engine**. You can leave Shift
Encouragement off. With a fresh zero-speed reading, the pictures run from one to
eight and back, changing every half second. Engine RPM, gear and the alarm setting
do not affect the test. Engine shows a message if it is waiting for vehicle
speed or playback is paused while moving. Turn Simulate off in Settings to end
the test. It also starts off each time the app launches.

Opening Fault Codes automatically detects responding modules and reads their
fault memory. Swipe the left list or turn the iDrive knob to reach a module.
Swipe up or down in the right panel to scroll its codes. Previous and Next
also work with the knob.
Each row shows its own progress, including pending replies, refusals and zero-code
results. The roster and selection stay available across rescans during the app session.

The normal list and module totals show only pending or confirmed faults.
Head-unit code `B7F901` with flag `0x50` adds zero faults. It identifies an
incomplete test of center-display proximity hardware. Choose **All entries** to
inspect incomplete tests, other reported statuses, and their raw flags.

During installation, the head unit downloads a pinned fault reference, verifies its
checksum and builds an offline catalog inside PP DATA. The update requires
internet. Reading codes afterward needs neither internet nor a separate scanner.

In the release audit, 357,215 of 357,900 ECU/identity/code combinations had
definitions. The remaining 685 reference entries contained placeholders. A code
with no verified meaning displays `Description unavailable`. An oxygen-sensor
heater open circuit and an incomplete monitor retain different descriptions
and status flags. [Catalog sources and audit](https://github.com/Boostedda13/car-apps/blob/main/apps/pp_engine_preview/source/docs/WORKFLOW.md#test-what-the-fault-codes-screen-displays)

Settings → Overlays has three equal-width cards for Shortcuts, M Mode, and Shift lights.
Turn the knob to focus each enabled control in card order, then press to select it.
Live seat and steering-wheel heat status appears on the climate bar. On supported
firmware, enable the link to apply ROAD or SPORT from the steering-wheel
M1 and M2 buttons. After an update, a saved link waits for fresh vehicle state and
responds to the next confirmed button selection. After a vehicle wake, Overlays reconnects
the BMW services if their readings fail to return. The M Mode card shows which service or
reading it is waiting for. If you switch off a setup mapped to SPORT
and quickly reselect it, the companion keeps that selection while the preceding ROAD request
settles. Startup SPORT is a separate option. Select TRACK in BMW M Mode.

Custom shift lights start off. You can enable them for the instrument cluster, include the HUD,
and set the RPM where the lights begin and where they all flash. The defaults are 4,500 and
6,500 RPM. Custom lights require Cluster renderer 0.11.0 or later. Vehicles reporting factory
M shift lights keep the BMW display. [Cluster renderer](https://github.com/robertnisipeanu/idrive-apps/tree/main/native/cluster-render)

PP DATA has Engine, Fuel & Air, Transmission, Details, Fault Codes, and
Settings pages. Turn the iDrive knob to highlight an enabled control, then
press it to activate the control. The gold outline clears after five seconds
of inactivity. For numeric settings, press to edit, turn to adjust, and
press again to save. Tilt left to cancel. Touch works throughout the app.
Engine displays the gear number first, for example `8D`, and uses a fallback
for recognized ZF 8HP variants. Fuel & Air shows live fuel flow and samples
its charts while the tab is open. Fault Codes keeps the last saved count
and has a Scan button for repeating the read. Clearing requires confirmation and a stationary vehicle
with the engine off. In Settings, the gauge table on the left contains the
maximum, warning, and alarm values. Display units is on the right.

Enable **MHD strip** in Settings to show one-tap Map, Exhaust and Max Cooling
controls above the Engine gauges. Touch or use the knob to select them.
The strip defaults to off and requires a
compatible MHD tune. A highlighted button shows the map read from the DME or the last choice it acknowledged for that group. Max Cooling On requires a fresh reading above 500 rpm.

This branch’s `mgu-repo.json` tells the Store where to find the versioned app archive under `apps/` and the three tool manifests under `native/pp-data-overlays/`, `native/pp-data-widgets/` and `native/pp-data-diagnostics/`. The Store links the app against the head unit’s OAP SDK during installation.

The development repository contains the source, build instructions, and offline regression checks for seat overlays, M Mode, and Simulate. [Development source](https://github.com/Boostedda13/car-apps/tree/main/apps/pp_engine_preview/source) · [Release runbook](https://github.com/Boostedda13/car-apps/blob/main/apps/pp_engine_preview/source/docs/WORKFLOW.md) · [Regression checks](https://github.com/Boostedda13/car-apps/blob/main/apps/pp_engine_preview/source/docs/WORKFLOW.md#replay-reported-regressions-before-release)
