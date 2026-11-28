---
title: Network
layout: default
grand_parent: Documentation
parent: Actions
nav_order: 14
---

# Network Actions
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
> #include 'actions/network'
> ```

## IP Address

### Get External IP

Get the users external IP address.

```cherri
enum IPTypes {
    'IPv4',
    'IPv6',
}

getExternalIP(IPTypes ?type = "IPv4"): text
```
{: .no-preview }

---

### Get Local IP

Get the users local IP address.

```cherri
enum IPTypes {
    'IPv4',
    'IPv6',
}

getLocalIP(IPTypes ?type = "IPv4"): text
```
{: .no-preview }

---

### Is Online

Determine if the user is online. Alias for get Get External IP.

```cherri
isOnline()
```
{: .no-preview }

## Server

### Connect to Server

Connect to file server at `url`.

```cherri
connectToServer(text url)
```
{: .no-preview }

---

### Run SSH Script

Run an SSH script using connection details.

```cherri
enum SSHScriptAuthType {
    'Password',
    'SSH Key',
}

runSSHScript(text script, variable input, text host, text port, text user, SSHScriptAuthType authType, text password)
```
{: .no-preview }

## VPN

### Find VPNs

New in Cherri 3
{: .label .label-cherri-3 }

Find VPNs, optionally sorted and limited.

```cherri
enum vpnSortBy {
    'Name',
    'Random',
    'Server Address',
}

enum abcSortOrder {
    'A to Z',
    'Z to A',
}

findVPNs(vpnSortBy ?sortBy, abcSortOrder ?orderBy, number ?limit)
```
{: .no-preview }

**Requires version 27 or later.**

---

### Get Current VPN

New in Cherri 3
{: .label .label-cherri-3 }

Get the VPN that is currently connected.

```cherri
getCurrentVPN()
```
{: .no-preview }

**Requires version 27 or later.**

## Wireless

### Get Cellular Detail

Get a detail of the current Cellular network.

```cherri
enum cellularDetail {
    'Carrier Name',
    'Radio Technology',
    'Country Code',
    'Is Roaming Abroad',
    'Number of Signal Bars',
}

getCellularDetail(cellularDetail detail)
```
{: .no-preview }

---

### Get Ethernet Detail

New in Cherri 3
{: .label .label-cherri-3 }

Get a detail of the current Ethernet network.

```cherri
enum ethernetDetail {
    'Ethernet Standard',
    'Hardware MAC Address',
    'IPv4 Address',
    'IPv6 Address',
    'Interface Name',
    'Is Connected',
    'Link Speed',
    'Router IP',
    'Subnet Mask',
}

getEthernetDetail(ethernetDetail detail)
```
{: .no-preview }

**Requires version 27 or later.**

---

### Get WiFi Detail

Get a detail of the current WiFi network.

```cherri
enum wifiDetail {
    'Network Name',
    'BSSID',
    'Wi-Fi Standard',
    'RX Rate',
    'TX Rate',
    'RSSI',
    'Noise',
    'Channel Number',
    'Hardware MAC Address',
}

getWifiDetail(wifiDetail detail)
```
{: .no-preview }
## HotSpot

### Get Hotspot Password

Get the password for your personal hotspot.

```cherri
getHotspotPassword(): text
```
{: .no-preview }

**Only supported on iOS/iPadOS.**

---

### Set Personal Hotspot Password

Update the password to your personal hotspot.

```cherri
setHotspotPassword(text newPassword)
```
{: .no-preview }

**Only supported on iOS/iPadOS.**
