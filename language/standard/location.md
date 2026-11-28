---
title: Location
layout: default
grand_parent: Documentation
parent: Actions
nav_order: 9
---

# Location Actions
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
> #include 'actions/location'
> ```

### Current Location

Get current user location.

```cherri
currentLocation()
```
{: .no-preview }

---

### Get Current Location

```cherri
getCurrentLocation()
```
{: .no-preview }

---

### Get Location Detail

Get a detail about a location.

```cherri
enum locationDetail {
    'Name',
    'URL',
    'Label',
    'Phone Number',
    'Region',
    'ZIP Code',
    'State',
    'City',
    'Street',
    'Altitude',
    'Longitude',
    'Latitude',
}

getLocationDetail(variable location, locationDetail detail)
```
{: .no-preview }

---

### Get Travel Time

New in Cherri 3
{: .label .label-cherri-3 }

Get the travel time to `destination` using `mode`, starting at `start` or the current location. Avoiding tolls and highways are new in version 27.

```cherri
enum travelMode {
    'Driving',
    'Walking',
    'Transit',
    'Biking',
}

getTravelTime(travelMode mode, variable destination, variable ?start, bool ?avoidTolls = false, bool ?avoidHighways = false): number
```
{: .no-preview }

---

### Home Location

New in Cherri 3
{: .label .label-cherri-3 }

Get the home location of whoever runs the shortcut.

```cherri
homeLocation()
```
{: .no-preview }

**Only supported on iOS/iPadOS.**

**Requires version 27 or later.**

---

### Location

Create a location value.

```cherri
location(text location)
```
{: .no-preview }

## Addresses

### Get Addresses

Get addresses from `input`.

```cherri
getAddresses(variable input)
```
{: .no-preview }

---

### Street Address

Create a location value with an address.

```cherri
streetAddress(text addressLine2, text addressLine2, text city, text state, text country, number zipCode)
```
{: .no-preview }

## Maps

### Get Halfway Point

Get the halfway point between two locations.

```cherri
getHalfwayPoint(variable firstLocation, variable secondLocation)
```
{: .no-preview }

---

### Get Maps Link

Get a link for a location.

```cherri
getMapsLink(variable location)
```
{: .no-preview }

---

### Open in Maps

Open a location in maps.

```cherri
openInMaps(variable location)
```
{: .no-preview }

## Weather

### Add Location to List

Add a location to Weather app.

```cherri
addWeatherLocation(variable location)
```
{: .no-preview }

---

### Get Current Weather

Get the current weather for a location.

```cherri
getCurrentWeather(text ?location = "Current Location")
```
{: .no-preview }

---

### Get Weather Detail

Get a detail about a weather forecast.

```cherri
enum weatherDetail {
    'Name',
    'Air Pollutants',
    'Air Quality Category',
    'Air Quality Index',
    'Sunset Time',
    'Sunrise Time',
    'UV Index',
    'Wind Direction',
    'Wind Speed',
    'Precipitation Chance',
    'Precipitation Amount',
    'Pressure',
    'Humidity',
    'Dewpoint',
    'Visibility',
    'Condition',
    'Feels Like',
    'Low',
    'High',
    'Temperature',
    'Location',
    'Date',
}

getWeatherDetail(variable weather, weatherDetail detail)
```
{: .no-preview }

---

### Get Weather Forecast

Get various types of weather forecast for a location.

```cherri
enum weatherForecastTypes {
    'Daily',
    'Hourly',
}

getWeatherForecast(weatherForecastTypes ?type = "Daily", text ?location = "Current Location")
```
{: .no-preview }

---

### Remove Location from List

Remove a location from the Weather app.

```cherri
removeWeatherLocation(variable location)
```
{: .no-preview }

---

### Work Location

New in Cherri 3
{: .label .label-cherri-3 }

Get the work location of whoever runs the shortcut.

```cherri
workLocation()
```
{: .no-preview }

**Only supported on iOS/iPadOS.**

**Requires version 27 or later.**
