---
title: Contacts
layout: default
grand_parent: Documentation
parent: Actions
nav_order: 4
---

# Contacts Actions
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
> #include 'actions/contacts'
> ```

### Add New Contact

Create a new contact.

```cherri
newContact(text firstName, text lastName, text phoneNumber, text emailAddress, text company, text notes, bool ?prompt = false)
```
{: .no-preview }

---

### Filter Contacts

```cherri
enum contactDetail {
    'First Name',
    'Middle Name',
    'Last Name',
    'Birthday',
    'Prefix',
    'Suffix',
    'Nickname',
    'Phonetic First Name',
    'Phonetic Last Name',
    'Phonetic Middle Name',
    'Company',
    'Job Title',
    'Department',
    'Notes',
    'File Extension',
    'Creation Date',
    'File Path',
    'Last Modified Date',
    'Name',
    'Random',
}

enum abcSortOrder {
    'A to Z',
    'Z to A',
}

filterContacts(variable contacts, contactDetail ?sortBy, abcSortOrder ?sortOrder = "A to Z", number ?limit)
```
{: .no-preview }

---

### Get Contacts

Get contacts from input.

```cherri
getContacts(variable input): array
```
{: .no-preview }

---

### Get Detail of Contact

Get a detail about a contact.

```cherri
enum contactDetail {
    'First Name',
    'Middle Name',
    'Last Name',
    'Birthday',
    'Prefix',
    'Suffix',
    'Nickname',
    'Phonetic First Name',
    'Phonetic Last Name',
    'Phonetic Middle Name',
    'Company',
    'Job Title',
    'Department',
    'Notes',
    'File Extension',
    'Creation Date',
    'File Path',
    'Last Modified Date',
    'Name',
    'Random',
}

getContactDetail(variable contact, contactDetail detail)
```
{: .no-preview }

---

### Remove Contact Detail

Remove a detail from a contact.

```cherri
enum contactDetail {
    'First Name',
    'Middle Name',
    'Last Name',
    'Birthday',
    'Prefix',
    'Suffix',
    'Nickname',
    'Phonetic First Name',
    'Phonetic Last Name',
    'Phonetic Middle Name',
    'Company',
    'Job Title',
    'Department',
    'Notes',
    'File Extension',
    'Creation Date',
    'File Path',
    'Last Modified Date',
    'Name',
    'Random',
}

removeContactDetail(variable contact, contactDetail detail)
```
{: .no-preview }

---

### Select Contact

Prompt the user to select a contact or multiple contacts. Returns selected contact.

```cherri
selectContact(bool ?multiple = false)
```
{: .no-preview }

---

### Update Contact

```cherri
enum contactDetail {
    'First Name',
    'Middle Name',
    'Last Name',
    'Birthday',
    'Prefix',
    'Suffix',
    'Nickname',
    'Phonetic First Name',
    'Phonetic Last Name',
    'Phonetic Middle Name',
    'Company',
    'Job Title',
    'Department',
    'Notes',
    'File Extension',
    'Creation Date',
    'File Path',
    'Last Modified Date',
    'Name',
    'Random',
}

updateContact(variable contact, contactDetail detail, text value)
```
{: .no-preview }

## Email

### Email Address

Create an email address value.

```cherri
emailAddress(text ...email)
```
{: .no-preview }

---

### Get Emails

Get emails from input.

```cherri
getEmails(text input): array
```
{: .no-preview }

---

### Select Email Address

Prompt the user to select an email address from their contacts.

```cherri
selectEmailAddress()
```
{: .no-preview }

## Phone

### Call

Call a contact.

```cherri
call(variable contact)
```
{: .no-preview }

---

### FaceTime Call

Starts a FaceTime audio or video call with the contact.

```cherri
enum facetimeCallType {
    'Video',
    'Audio',
}

facetimeCall(variable contact, facetimeCallType ?type = "Video")
```
{: .no-preview }

---

### Get Phone Numbers

Get phone numbers from input.

```cherri
getPhoneNumbers(text input): array
```
{: .no-preview }

---

### Phone Number

Create a phone number value.

```cherri
phoneNumber(text ...number)
```
{: .no-preview }

---

### Select Phone Number

Prompt the user to select a phone number from their contacts.

```cherri
selectPhoneNumber()
```
{: .no-preview }
