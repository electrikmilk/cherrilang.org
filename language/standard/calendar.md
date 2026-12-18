---
title: Calendar
layout: default
grand_parent: Documentation
parent: Actions
nav_order: 3
---

# Calendar Actions
{: .no_toc }

## Table of contents
{: .no_toc .text-delta }

1. TOC
{:toc}

---

{: .note }
> To use actions in this category, use this include statement:
>
> ```
> #include 'actions/calendar'
> ```

## Calendars

### Add Calendar

Create a calendar with `name`.

```cherri
addCalendar(text name)
```
{: .no-preview }

---

### Edit Event

Edit a detail of an event. Provide an event, a detail to modify, and a new value for that detail.

```cherri
enum editEventDetail {
    'Start Date',
    'End Date',
    'Is All Day',
    'Location',
    'Duration',
    'My Status',
    'Attendees',
    'URL',
    'Title',
    'Notes',
    'Attachments',
}

editEvent(variable event, editEventDetail detail, text newValue)
```
{: .no-preview }

---

### Get Event Detail

Get a detail of an event.

```cherri
enum eventDetail {
    'Start Date',
    'End Date',
    'Is All Day',
    'Calendar',
    'Location',
    'Has Alarms',
    'Duration',
    'Is Canceled',
    'My Status',
    'Organizer',
    'Organizer Is Me',
    'Attendees',
    'Number of Attendees',
    'URL',
    'Title',
    'Notes',
    'Attachments',
    'File Size',
    'File Extension',
    'Creation Date',
    'File Path',
    'Last Modified Date',
    'Name',
}

getEventDetail(variable event, eventDetail detail)
```
{: .no-preview }

---

### Open Event in Calendar

Show `event` in the calendar app.

```cherri
showInCalendar(variable event)
```
{: .no-preview }

---

### Remove Events

Remove an event.

```cherri
removeEvents(variable events, bool ?includeFutureEvents = false)
```
{: .no-preview }

## Clock

The cities that Add City, Get City Time and Remove City accept are listed in [world clock cities](/language/standard/world-clock-cities).

### Add City

New in Cherri 3
{: .label .label-cherri-3 }

Adds `city` to the world clock.

```cherri
enum worldClockCity {
    // Search with --city=, or see https://cherrilang.org/language/standard/world-clock-cities
}

addWorldClock(worldClockCity city, bool ?showWhenRun = true)
```
{: .no-preview }

---

### Cancel Timer

New in Cherri 3
{: .label .label-cherri-3 }

Cancels the current timer.

```cherri
cancelTimer()
```
{: .no-preview }

**Only supported on iOS/iPadOS.**

---

### Create Alarm

Creates an alarm at a specific time with a name, snooze allowance, and applicable weekdays.

```cherri
createAlarm(text name, text time, bool ?allowsSnooze = true, array ?repeatWeekdays, bool ?open = true)
```
{: .no-preview }

---

### Delete Alarm

Deletes an alarm.

```cherri
deleteAlarm(variable alarm)
```
{: .no-preview }

---

### Get Alarms

Returns all of the alarms on the device.

```cherri
getAlarms()
```
{: .no-preview }

---

### Get City Time

New in Cherri 3
{: .label .label-cherri-3 }

Returns the current time in `city`.

```cherri
enum worldClockCity {
    // Search with --city=, or see https://cherrilang.org/language/standard/world-clock-cities
}

getCityTime(worldClockCity city): text
```
{: .no-preview }

---

### Get Current Timer Detail

New in Cherri 3
{: .label .label-cherri-3 }

Returns the total duration or the remaining time of the current timer.

```cherri
enum currentTimerDetail {
    'duration',
    'remainingTime',
}

getCurrentTimerDetail(currentTimerDetail detail): variable
```
{: .no-preview }

**Only supported on iOS/iPadOS.**

---

### Lap Stopwatch

New in Cherri 3
{: .label .label-cherri-3 }

Laps the stopwatch.

```cherri
lapStopwatch(bool ?showWhenRun = true)
```
{: .no-preview }

**Only supported on iOS/iPadOS.**

---

### Open Alarm

New in Cherri 3
{: .label .label-cherri-3 }

Opens `alarm` in the Clock app.

```cherri
openAlarm(variable alarm)
```
{: .no-preview }

---

### Open Clock Tab

New in Cherri 3
{: .label .label-cherri-3 }

Opens `tab` in the Clock app.

```cherri
enum clockTab {
    'clock',
    'alarm',
    'stopwatch',
    'timer',
}

openClockTab(clockTab tab)
```
{: .no-preview }

---

### Pause Timer

New in Cherri 3
{: .label .label-cherri-3 }

Pauses the current timer.

```cherri
pauseTimer()
```
{: .no-preview }

**Only supported on iOS/iPadOS.**

---

### Remove City

New in Cherri 3
{: .label .label-cherri-3 }

Removes `cities`, an array of city names, from the world clock.

```cherri
removeWorldClock(array cities, bool ?showWhenRun = true)
```
{: .no-preview }

---

### Reset Stopwatch

New in Cherri 3
{: .label .label-cherri-3 }

Resets the stopwatch.

```cherri
resetStopwatch(bool ?showWhenRun = true)
```
{: .no-preview }

**Only supported on iOS/iPadOS.**

---

### Resume Timer

New in Cherri 3
{: .label .label-cherri-3 }

Resumes the current timer.

```cherri
resumeTimer()
```
{: .no-preview }

**Only supported on iOS/iPadOS.**

---

### Start Stopwatch

New in Cherri 3
{: .label .label-cherri-3 }

Starts the stopwatch.

```cherri
startStopwatch()
```
{: .no-preview }

**Only supported on iOS/iPadOS.**

---

### Start Timer

Creates a new timer.

```cherri
enum timeDuration {
    'hr',
    'min',
    'sec',
}

startTimer(timeDuration ?duration = qty(0, "min"))
```
{: .no-preview }

---

### Stop Stopwatch

New in Cherri 3
{: .label .label-cherri-3 }

Stops the stopwatch.

```cherri
stopStopwatch(bool ?showWhenRun = true)
```
{: .no-preview }

**Only supported on iOS/iPadOS.**

---

### Toggle Alarm

Toggle an alarm.

```cherri
toggleAlarm(variable alarm, bool ?showWhenRun = true)
```
{: .no-preview }

---

### Toggle Sleep Alarm

New in Cherri 3
{: .label .label-cherri-3 }

Skips, unskips or toggles the next sleep alarm. Requires a Sleep schedule set up in the Health app.

```cherri
enum sleepAlarmOperation {
    'skip',
    'unskip',
    'toggle',
}

toggleSleepAlarm(sleepAlarmOperation operation)
```
{: .no-preview }

**Only supported on iOS/iPadOS.**

---

### Turn Off Alarm

Turn off an alarm.

```cherri
turnOffAlarm(variable alarm, bool ?showWhenRun = true)
```
{: .no-preview }

---

### Turn On Alarm

Turn on an alarm.

```cherri
turnOnAlarm(variable alarm, bool ?showWhenRun = true)
```
{: .no-preview }

## Dates

### Adjust Date

Adjust a date or get the start of a time period.

```cherri
enum dateAdjustOperation {
    'Add',
    'Subtract',
    'Get Start of Minute',
    'Get Start of Hour',
    'Get Start of Day',
    'Get Start of Week',
    'Get Start of Month',
    'Get Start of Year',
}

enum dateUnit {
    'sec',
    'min',
    'hr',
    'days',
    'weeks',
    'months',
    'yr',
}

adjustDate(text date, dateAdjustOperation operation, dateUnit ?unit): date
```
{: .no-preview }

---

### Current Date

Get the current date.

```cherri
currentDate(): date
```
{: .no-preview }

---

### Date

Create a date value from `date`. Example: October 5, 2022.

```cherri
date(text date): date
```
{: .no-preview }

---

### Get Dates

Get dates from input.

```cherri
getDates(variable input)
```
{: .no-preview }

---

### Get Holiday Date

Get the date of a holiday, optionally specifically for a few past or future years.

```cherri
enum holiday {
    'April Fools\' Day',
    'Ash Wednesday',
    'Christmas Day',
    'Christmas Eve',
    'Cinco de Mayo',
    'Columbus Day',
    'Day of the Dead',
    'Daylight Saving Time',
    'Daylight Saving Time End',
    'Diwali',
    'Earth Day',
    'Easter Sunday',
    'Eid al-Adha',
    'Eid al-Fitr',
    'Election Day',
    'Father\'s Day',
    'First Night of Ramadan',
    'Flag Day',
    'Good Friday',
    'Groundhog Day',
    'Halloween',
    'Holi',
    'Inauguration Day',
    'Independence Day',
    'Indigenous Peoples\' Day',
    'Juneteenth',
    'Martin Luther King Jr. Day',
    'Memorial Day',
    'Mother\'s Day',
    'New Year\'s Day',
    'New Year\'s Eve',
    'Palm Sunday',
    'Presidents\' Day',
    'St. Patrick\'s Day',
    'Tax Day',
    'Thanksgiving',
    'Valentine\'s Day',
    'Veterans Day',
    'Workers\' Day',
}

enum eventOccurrenceMode {
    'Next Occurrence',
    'Specified Year',
}

enum holidayYear {
    '2023',
    '2024',
    '2025',
    '2026',
    '2027',
}

getHolidayDate(holiday holiday, eventOccurrenceMode ?occurrenceMode = "Next Occurrence", holidayYear ?forYear): date
```
{: .no-preview }

## Formatting

### Format Date

Format a date using a standard or custom format.

```cherri
enum dateFormats {
    'None',
    'Short',
    'Medium',
    'Long',
    'Relative',
    'RFC 2822',
    'ISO 8601',
    'Custom',
}

formatDate(text date, dateFormats ?dateFormat = "Short", text ?customDateFormat): text
```
{: .no-preview }

---

### Format Time

Format a time using a standard or custom format.

```cherri
enum timeFormats {
    'None',
    'Short',
    'Medium',
    'Long',
    'Relative',
}

formatTime(text time, timeFormats ?timeFormat = "Short"): text
```
{: .no-preview }

---

### Format Timestamp

Format a timestamp using standard formats and/or a custom date format.

```cherri
enum dateFormats {
    'None',
    'Short',
    'Medium',
    'Long',
    'Relative',
    'RFC 2822',
    'ISO 8601',
    'Custom',
}

enum timeFormats {
    'None',
    'Short',
    'Medium',
    'Long',
    'Relative',
}

formatTimestamp(text date, dateFormats ?dateFormat = "Short", timeFormats ?timeFormat = "Short", text ?customDateFormat): text
```
{: .no-preview }

## Reminders

### Add Quick Reminder

```cherri
addQuickReminder()
```
{: .no-preview }

---

### Delete Reminders Groups

New in Cherri 3
{: .label .label-cherri-3 }

Delete groups of reminders lists. Delete sublists also deletes the lists inside the groups.

```cherri
deleteRemindersGroups(variable groups, bool ?deleteSublists)
```
{: .no-preview }

Requires version 27 or later.

---

### Delete Reminders Sections

New in Cherri 3
{: .label .label-cherri-3 }

Delete sections of a reminders list. Delete reminders also deletes the reminders inside the sections.

```cherri
deleteRemindersSections(variable sections, bool ?deleteReminders)
```
{: .no-preview }

Requires version 27 or later.

---

### Make Reminders Group

New in Cherri 3
{: .label .label-cherri-3 }

Make a group of reminders lists named `name`, optionally containing `lists`.

```cherri
makeRemindersGroup(text name, variable ?lists)
```
{: .no-preview }

Requires version 27 or later.

---

### Make Reminders Section

New in Cherri 3
{: .label .label-cherri-3 }

Make a section named `name`, optionally in `list`.

```cherri
makeRemindersSection(text name, variable ?list)
```
{: .no-preview }

Requires version 27 or later.

---

### Open Reminders List

```cherri
openRemindersList(variable list)
```
{: .no-preview }

---

### Remove Reminders

```cherri
removeReminders(variable reminders)
```
{: .no-preview }
