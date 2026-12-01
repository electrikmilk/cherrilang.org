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

### Add City

New in Cherri 3
{: .label .label-cherri-3 }

Adds `city` to the world clock.

```cherri
enum worldClockCity {
    'Abidjan, Côte d\'Ivoire',
    'Abu Dhabi, UAE',
    'Accra, Ghana',
    'Adak, US',
    'Addis Ababa, Ethiopia',
    'Adelaide, Australia',
    'Albuquerque, US',
    'Algiers, Algeria',
    'Amman, Jordan',
    'Amsterdam, Netherlands',
    'Anadyr, Russia',
    'Antananarivo, Madagascar',
    'Anchorage, US',
    'Ankara, Türkiye',
    'Ashgabat, Turkmenistan',
    'Asmera, Eritrea',
    'Astana, Kazakhstan',
    'Asunción, Paraguay',
    'Athens, Greece',
    'Atlanta, US',
    'Auckland, New Zealand',
    'Austin, US',
    'Baghdad, Iraq',
    'Baku, Azerbaijan',
    'Baltimore, US',
    'Bamako, Mali',
    'Bangkok, Thailand',
    'Bangui, Central African Republic',
    'Barcelona, Spain',
    'Bari, Italy',
    'Basse-Terre, Guadeloupe',
    'Beijing, China',
    'Beirut, Lebanon',
    'Belgrade, Serbia',
    'Belize City, Belize',
    'Benicia, US',
    'Berkeley, US',
    'Berlin, Germany',
    'Bern, Switzerland',
    'Bishkek, Kyrgyzstan',
    'Bissau, Guinea-Bissau',
    'Blacksburg, US',
    'Bogotá, Colombia',
    'Bologna, Italy',
    'Boston, US',
    'Bratislava, Slovakia',
    'Brasília, Brazil',
    'Bridgetown, Barbados',
    'Brisbane, Australia',
    'Brussels, Belgium',
    'Bucharest, Romania',
    'Budapest, Hungary',
    'Buenos Aires, Argentina',
    'Burlingame, US',
    'Cairo, Egypt',
    'Calgary, Canada',
    'Canary Islands, Spain',
    'Canberra, Australia',
    'Canton, China',
    'Cape Town, South Africa',
    'Caracas, Venezuela',
    'Cardiff, UK',
    'Catanzaro, Italy',
    'Cayenne, French Guiana',
    'Charlotte, US',
    'Charlotte Amalie, U.S. Virgin Islands',
    'Chennai, India',
    'Chicago, US',
    'Chisinau, Moldova',
    'Chita, Russia',
    'Cleveland, US',
    'Colombo, Sri Lanka',
    'Columbus, US',
    'Conakry, Guinea',
    'Copenhagen, Denmark',
    'Cupertino, US',
    'Cork, Ireland',
    'Crotone, Italy',
    'Dhaka, Bangladesh',
    'Dakar, Senegal',
    'Dallas, US',
    'Daly City, US',
    'Damascus, Syria',
    'Dar es Salaam, Tanzania',
    'Darwin, Australia',
    'Denver, US',
    'Detroit, US',
    'Djibouti, Djibouti',
    'Doha, Qatar',
    'Douala, Cameroon',
    'Dubai, UAE',
    'Dublin, Ireland',
    'Dushanbe, Tajikistan',
    'Edinburgh, UK',
    'El Paso, US',
    'Florence, Italy',
    'Fremont, US',
    'Fort-de-France, Martinique',
    'Foster City, US',
    'Freetown, Sierra Leone',
    'Gaborone, Botswana',
    'Galápagos Islands, Ecuador',
    'Geneva, Switzerland',
    'Genoa, Italy',
    'Georgetown, Guyana',
    'Grytviken, South Georgia',
    'Guam, Guam',
    'Guatemala City, Guatemala',
    'Gustavia, Saint Barthelemy',
    'Halifax, Canada',
    'Hamburg, Germany',
    'Easter Island, Chile',
    'Hanoi, Vietnam',
    'Harare, Zimbabwe',
    'Havana, Cuba',
    'Healdsburg, US',
    'Helsinki, Finland',
    'Hobart, Australia',
    'Hong Kong, China',
    'Honolulu, US',
    'Houston, US',
    'Indianapolis, US',
    'Irkutsk, Russia',
    'Islamabad, Pakistan',
    'Istanbul, Türkiye',
    'Jakarta, Indonesia',
    'Jerusalem, Israel',
    'Johannesburg, South Africa',
    'Kabul, Afghanistan',
    'Kaliningrad, Russia',
    'Kampala, Uganda',
    'Kathmandu, Nepal',
    'Khartoum, Sudan',
    'Kyiv, Ukraine',
    'Kingston, Jamaica',
    'Kinshasa, Democratic Republic of the Congo',
    'Knoxville, US',
    'Kolkata, India',
    'Krasnoyarsk, Russia',
    'Kuala Lumpur, Malaysia',
    'Kuwait, Kuwait',
    'La Paz, Bolivia',
    'Lagos, Nigeria',
    'Las Vegas, US',
    'Lima, Peru',
    'Lisbon, Portugal',
    'Little Rock, US',
    'Ljubljana, Slovenia',
    'London, UK',
    'Los Altos, US',
    'Los Angeles, US',
    'Los Gatos, US',
    'Louisville, US',
    'Luanda, Angola',
    'Lusaka, Zambia',
    'Luxembourg, Luxembourg',
    'Macao, China',
    'Madison, US',
    'Madrid, Spain',
    'Malabo, Equatorial Guinea',
    'Male, Maldives',
    'Managua, Nicaragua',
    'Manama, Bahrain',
    'Marigot, Saint Martin',
    'Manila, Philippines',
    'Maputo, Mozambique',
    'Mecca, Saudi Arabia',
    'Melbourne, Australia',
    'Memphis, US',
    'Menlo Park, US',
    'Messina, Italy',
    'Mexico City, Mexico',
    'Miami, US',
    'Milan, Italy',
    'Milbank, US',
    'Milwaukee, US',
    'Minneapolis, US',
    'Minsk, Belarus',
    'Magadan, Russia',
    'Mogadishu, Somalia',
    'Monrovia, Liberia',
    'Montevideo, Uruguay',
    'Montpelier, US',
    'Montreal, Canada',
    'Moscow, Russia',
    'Monterey, US',
    'Mountain View, US',
    'Mumbai, India',
    'Munich, Germany',
    'Muscat, Oman',
    'Napa, US',
    'Naples, Italy',
    'Nairobi, Kenya',
    'Naters, Switzerland',
    'Ndjamena, Chad',
    'New Delhi, India',
    'New Orleans, US',
    'New York, US',
    'Niamey, Niger',
    'Nouakchott, Mauritania',
    'Noumea, New Caledonia',
    'Novato, US',
    'Novosibirsk, Russia',
    'Nukuʻalofa, Tonga',
    'Nuuk, Greenland',
    'Oakland, US',
    'Oklahoma City, US',
    'Omaha, US',
    'Omsk, Russia',
    'Osaka, Japan',
    'Oslo, Norway',
    'Ottawa, Canada',
    'Ouagadougou, Burkina Faso',
    'Pacifica, US',
    'Pago Pago, American Samoa',
    'Palermo, Italy',
    'Palo Alto, US',
    'Panama City, Panama',
    'Tahiti, French Polynesia',
    'Paramaribo, Surinam',
    'Paris, France',
    'Perm, Russia',
    'Perth, Australia',
    'Petaluma, US',
    'Philadelphia, US',
    'Phnom Penh, Cambodia',
    'Phoenix, US',
    'Pittsburgh, US',
    'Pleasanton, US',
    'Podgorica, Montenegro',
    'Ponta Delgada, Portugal',
    'Port Louis, Mauritius',
    'Port-au-Prince, Haiti',
    'Portland, US',
    'Prague, Czech Republic',
    'Pyongyang, North Korea',
    'Quito, Ecuador',
    'Rabat, Morocco',
    'Rangoon, Burma',
    'Recife, Brazil',
    'Redwood City, US',
    'Regina, Canada',
    'Reykjavik, Iceland',
    'Riga, Latvia',
    'Rio de Janeiro, Brazil',
    'Riyadh, Saudi Arabia',
    'Rome, Italy',
    'Saint-Denis, Reunion Island',
    'Salt Lake City, US',
    'Samara, Russia',
    'San Diego, US',
    'San Antonio, US',
    'San Bruno, US',
    'San Carlos, US',
    'San Francisco, US',
    'San Jose, US',
    'San José, Costa Rica',
    'San Juan, Puerto Rico',
    'San Leandro, US',
    'San Salvador, El Salvador',
    'San Marino, San Marino',
    'San Mateo, US',
    'San Pablo, US',
    'San Rafael, US',
    'San Ramon, US',
    'Santa Clara, US',
    'Santa Cruz, US',
    'Sanaa, Yemen',
    'Santiago, Chile',
    'Santo Domingo, Dominican Republic',
    'São Paulo, Brazil',
    'Seattle, US',
    'Seoul, South Korea',
    'Shanghai, China',
    'Shenzhen, China',
    'Singapore, Singapore',
    'Sioux Falls, US',
    'Skopje, North Macedonia',
    'Sofia, Bulgaria',
    'St. John\'s, Canada',
    'St. Louis, US',
    'St. Petersburg, Russia',
    'Sunnyvale, US',
    'Stockholm, Sweden',
    'Suva, Fiji',
    'Sydney, Australia',
    'Taipei, Taiwan',
    'Tallinn, Estonia',
    'Tashkent, Uzbekistan',
    'Tegucigalpa, Honduras',
    'Tehran, Iran',
    'Ho Chi Minh City, Vietnam',
    'Tianjin, China',
    'Tokyo, Japan',
    'Toronto, Canada',
    'Tréhet, France',
    'Tripoli, Libya',
    'Tunis, Tunisia',
    'Turin, Italy',
    'Ulaanbaatar, Mongolia',
    'UTC',
    'Vaduz, Liechtenstein',
    'Vallejo, US',
    'Valletta, Malta',
    'Vancouver, Canada',
    'Verona, Italy',
    'Victoria, Seychelles',
    'Vienna, Austria',
    'Vilnius, Lithuania',
    'Vladivostok, Russia',
    'Volgograd, Russia',
    'Walnut Creek, US',
    'Warsaw, Poland',
    'Washington, D.C., US',
    'Wellington, New Zealand',
    'Winnipeg, Canada',
    'Yakutsk, Russia',
    'Yamoussoukro, Côte d\'Ivoire',
    'Yaoundé, Cameroon',
    'Yekaterinburg, Russia',
    'Yerevan, Armenia',
    'Zagreb, Croatia',
    'Zurich, Switzerland',
    'Decatur, US',
    'Vientiane, Laos',
    'Lomé, Togo',
    'Brazzaville, Congo',
    'Mbabane, Swaziland',
    'Maseru, Lesotho',
    'Andorra la Vella, Andorra',
    'Rio Branco, Brazil',
    'Fernando de Noronha, Brazil',
    'Pristina, Kosovo',
    'Thimphu, Bhutan',
    'Berkeley Heights, US',
    'Acton, US',
    'Thessaloniki, Greece',
    'Heraklion, Greece',
    'Tel Aviv, Israel',
    'Frankfurt, Germany',
    'Fort St. John, Canada',
    'Yangon, Burma',
    'Matamoros, Mexico',
    'Ojinaga, Mexico',
    'Santa Isabel, Mexico',
    'Sarajevo, Bosnia and Herzegovina',
    'Salzburg, Austria',
    'Lyon, France',
    'Marseille, France',
    'Tbilisi, Georgia',
    'Saskatoon, Canada',
    'Tórshavn, Faroe Islands',
    'Waitangi, New Zealand',
    'Makassar, Indonesia',
    'Jayapura, Indonesia',
    'Antwerp, Belgium',
    'Alexandria, Egypt',
    'Chiang Mai, Thailand',
    'Hamilton, Bermuda',
    'Kraków, Poland',
    'Tirana, Albania',
    'Windhoek, Namibia',
    'Nicosia, Cyprus',
    'Apia, Samoa',
    'Salvador, Brazil',
    'St. John\'s, Antigua and Barbuda',
    'The Valley, Anguilla',
    'McMurdo Station, Antarctica',
    'Amundsen-Scott Station, Antarctica',
    'Rothera Station, Antarctica',
    'Palmer Station, Antarctica',
    'Mawson Station, Antarctica',
    'Davis Station, Antarctica',
    'Casey Station, Antarctica',
    'Vostok Station, Antarctica',
    'Dumont-d\'Urville Station, Antarctica',
    'Syowa Station, Antarctica',
    'Macquarie Island Station, Antarctica',
    'Cordoba, Argentina',
    'Salta, Argentina',
    'San Salvador de Jujuy, Argentina',
    'Tucaman, Argentina',
    'Catamarca, Argentina',
    'La Rioja, Argentina',
    'San Juan, Argentina',
    'Mendoza, Argentina',
    'San Luis, Argentina',
    'Rio Gallegos, Argentina',
    'Ushuaia, Argentina',
    'Lord Howe Island, Australia',
    'Currie, Australia',
    'Broken Hill, Australia',
    'Lindeman Island, Australia',
    'Eucla, Australia',
    'Oranjestad, Aruba',
    'Mariehamn, Åland Islands',
    'Bujumbura, Burundi',
    'Porto-Novo, Benin',
    'Bandar Seri Begawan, Brunei',
    'Kralendijk, Bonaire',
    'Belem, Brazil',
    'Fortaleza, Brazil',
    'Araguaina, Brazil',
    'Maceio, Brazil',
    'Campo Grande, Brazil',
    'Cuiaba, Brazil',
    'Santarém, Brazil',
    'Porto Velho, Brazil',
    'Boa Vista, Brazil',
    'Manaus, Brazil',
    'Eirunepe, Brazil',
    'Nassau, Bahamas',
    'Glace Bay, Canada',
    'Moncton, Canada',
    'Happy Valley-Goose Bay, Canada',
    'Blanc-Sablon, Canada',
    'Nipigon, Canada',
    'Thunder Bay, Canada',
    'Iqaluit, Canada',
    'Pangnirtung, Canada',
    'Resolute, Canada',
    'Atikokan, Canada',
    'Rankin Inlet, Canada',
    'Rainy River, Canada',
    'Swift Current, Canada',
    'Edmonton, Canada',
    'Cambridge Bay, Canada',
    'Yellowknife, Canada',
    'Inuvik, Canada',
    'Dawson Creek, Canada',
    'Whitehorse, Canada',
    'Dawson City, Canada',
    'Bantam Village, Cocos (Keeling) Islands',
    'Lubumbashi, Democratic Republic of the Congo',
    'Rarotonga, Cook Islands',
    'Harbin, China',
    'Chongqing, China',
    'Urumqi, China',
    'Kashgar, China',
    'Praia, Cape Verde',
    'Willemstad, Curacao',
    'The Settlement, Christmas Island',
    'Roseau, Dominica',
    'Guayaquil, Ecuador',
    'El-Aaiun',
    'Ceuta, Spain',
    'Stanley, Falkland Islands',
    'Chuuk, Micronesia',
    'Pohnpei, Micronesia',
    'Kosrae, Micronesia',
    'Libreville, Gabon',
    'St. Georges, Grenada',
    'Saint Peter Port, Guernsey',
    'Gibraltar, Gibraltar',
    'Chengdu, China',
    'Dalian, China',
    'Hefei, China',
    'Lhasa, China',
    'Nanjing, China',
    'Qingdao, China',
    'Shenyang, China',
    'Danmarkshavn, Greenland',
    'Ittoqqortoormiit, Greenland',
    'Thule, Greenland',
    'Banjul, Gambia',
    'Pontianak, Indonesia',
    'Douglas, Isle of Man',
    'Diego Garcia, Chagos Archipelago',
    'St. Helier, Bailiwick of Jersey',
    'Tarawa, Kiribati',
    'Kanton Island, Kiribati',
    'Kiritimati, Kiribati',
    'Moroni, Comoros',
    'Basseterre, Saint Kitts and Nevis',
    'George Town, Cayman Islands',
    'Kyzylorda, Kazakhstan',
    'Aqtobe, Kazakhstan',
    'Atyrau, Kazakhstan',
    'Oral, Kazakhstan',
    'Castries, Saint Lucia',
    'Monaco, Monaco',
    'Majuro, Marshall Islands',
    'Kwajalein Atoll, Marshall Islands',
    'Hovd, Mongolia',
    'Choibalsan, Mongolia',
    'Saipan, Northern Mariana Islands',
    'Plymouth, Montserrat',
    'Blantyre, Malawi',
    'Cancun, Mexico',
    'Mérida, Mexico',
    'Monterrey, Mexico',
    'Mazatlán, Mexico',
    'Chihuahua, Mexico',
    'Hermosillo, Mexico',
    'Tijuana, Mexico',
    'Puerto Vallarta, Mexico',
    'Kuching, Malaysia',
    'Kingston, Norfolk Island',
    'Nauru, Nauru',
    'Alofi, Niue',
    'Chatham Island, New Zealand',
    'Taiohae, French Polynesia',
    'Rikitea, French Polynesia',
    'Port Moresby, Papua New Guinea',
    'Karachi, Pakistan',
    'Saint-Pierre, Saint Pierre and Miquelon',
    'Adamstown, Pitcairn Islands',
    'Gaza',
    'Hebron',
    'Funchal, Madeira',
    'Vincennes, US',
    'Koror, Palau',
    'Novokuznetsk, Russia',
    'Yuzhno-Sakhalinsk, Russia',
    'Petropavlovsk-Kamchatsky, Russia',
    'Monticello, US',
    'Kigali, Rwanda',
    'Honiara, Solomon Islands',
    'Jamestown, Saint Helena',
    'Longyearbyen, Norway',
    'Juba, South Sudan',
    'São Tomé, São Tomé and Príncipe',
    'Lower Prince\'s Quarter, Sint Maarten',
    'Cockburn Town, Turks and Caicos Islands',
    'Port-aux-Français, French Southern & Antarctic Lands',
    'Fale, Tokelau',
    'Dili, East Timor',
    'Winamac, US',
    'Marengo, US',
    'Petersburg, US',
    'Vevay, US',
    'Tell City, US',
    'Knox, US',
    'Menominee, US',
    'Center, US',
    'Beulah, US',
    'Boise, US',
    'Shiprock, US',
    'Juneau, US',
    'Sitka, US',
    'Yakutat, US',
    'Nome, US',
    'Metlakatla, US',
    'Samarkand, Uzbekistan',
    'Vatican City',
    'Kingstown, Saint Vincent and the Grenadines',
    'Road Town, British Virgin Islands',
    'Christiansted, U.S. Virgin Islands',
    'Efate, Vanuatu',
    'Mata-Utu, Wallis and Futuna',
    'Aden, Yemen',
    'Mamoudzou, Mayotte',
    'Gothenburg, Sweden',
    'Malmö, Sweden',
    'New Salem, US',
    'Creston, Canada',
    'Quebec City, Canada',
    'Nashville, US',
    'Green Bay, US',
    'Acapulco, Mexico',
    'Aguascalientes, Mexico',
    'Ciudad Juárez, Mexico',
    'Cuernavaca, Mexico',
    'Guadalajara, Mexico',
    'Guanajuato, Mexico',
    'León, Mexico',
    'Mexicali, Mexico',
    'Puebla, Mexico',
    'Querétaro, Mexico',
    'San Luis Potosí, Mexico',
    'Toluca, Mexico',
    'Torreón, Mexico',
    'Odesa, Ukraine',
    'Donetsk, Ukraine',
    'Casablanca, Morocco',
    'Marrakesh, Morocco',
    'Punta Arenas, Chile',
    'Famagusta, Cyprus',
    'Aktau, Kazakhstan',
    'Saratov, Russia',
    'Ramallah',
    'Coyhaique, Chile',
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
    'Abidjan, Côte d\'Ivoire',
    'Abu Dhabi, UAE',
    'Accra, Ghana',
    'Adak, US',
    'Addis Ababa, Ethiopia',
    'Adelaide, Australia',
    'Albuquerque, US',
    'Algiers, Algeria',
    'Amman, Jordan',
    'Amsterdam, Netherlands',
    'Anadyr, Russia',
    'Antananarivo, Madagascar',
    'Anchorage, US',
    'Ankara, Türkiye',
    'Ashgabat, Turkmenistan',
    'Asmera, Eritrea',
    'Astana, Kazakhstan',
    'Asunción, Paraguay',
    'Athens, Greece',
    'Atlanta, US',
    'Auckland, New Zealand',
    'Austin, US',
    'Baghdad, Iraq',
    'Baku, Azerbaijan',
    'Baltimore, US',
    'Bamako, Mali',
    'Bangkok, Thailand',
    'Bangui, Central African Republic',
    'Barcelona, Spain',
    'Bari, Italy',
    'Basse-Terre, Guadeloupe',
    'Beijing, China',
    'Beirut, Lebanon',
    'Belgrade, Serbia',
    'Belize City, Belize',
    'Benicia, US',
    'Berkeley, US',
    'Berlin, Germany',
    'Bern, Switzerland',
    'Bishkek, Kyrgyzstan',
    'Bissau, Guinea-Bissau',
    'Blacksburg, US',
    'Bogotá, Colombia',
    'Bologna, Italy',
    'Boston, US',
    'Bratislava, Slovakia',
    'Brasília, Brazil',
    'Bridgetown, Barbados',
    'Brisbane, Australia',
    'Brussels, Belgium',
    'Bucharest, Romania',
    'Budapest, Hungary',
    'Buenos Aires, Argentina',
    'Burlingame, US',
    'Cairo, Egypt',
    'Calgary, Canada',
    'Canary Islands, Spain',
    'Canberra, Australia',
    'Canton, China',
    'Cape Town, South Africa',
    'Caracas, Venezuela',
    'Cardiff, UK',
    'Catanzaro, Italy',
    'Cayenne, French Guiana',
    'Charlotte, US',
    'Charlotte Amalie, U.S. Virgin Islands',
    'Chennai, India',
    'Chicago, US',
    'Chisinau, Moldova',
    'Chita, Russia',
    'Cleveland, US',
    'Colombo, Sri Lanka',
    'Columbus, US',
    'Conakry, Guinea',
    'Copenhagen, Denmark',
    'Cupertino, US',
    'Cork, Ireland',
    'Crotone, Italy',
    'Dhaka, Bangladesh',
    'Dakar, Senegal',
    'Dallas, US',
    'Daly City, US',
    'Damascus, Syria',
    'Dar es Salaam, Tanzania',
    'Darwin, Australia',
    'Denver, US',
    'Detroit, US',
    'Djibouti, Djibouti',
    'Doha, Qatar',
    'Douala, Cameroon',
    'Dubai, UAE',
    'Dublin, Ireland',
    'Dushanbe, Tajikistan',
    'Edinburgh, UK',
    'El Paso, US',
    'Florence, Italy',
    'Fremont, US',
    'Fort-de-France, Martinique',
    'Foster City, US',
    'Freetown, Sierra Leone',
    'Gaborone, Botswana',
    'Galápagos Islands, Ecuador',
    'Geneva, Switzerland',
    'Genoa, Italy',
    'Georgetown, Guyana',
    'Grytviken, South Georgia',
    'Guam, Guam',
    'Guatemala City, Guatemala',
    'Gustavia, Saint Barthelemy',
    'Halifax, Canada',
    'Hamburg, Germany',
    'Easter Island, Chile',
    'Hanoi, Vietnam',
    'Harare, Zimbabwe',
    'Havana, Cuba',
    'Healdsburg, US',
    'Helsinki, Finland',
    'Hobart, Australia',
    'Hong Kong, China',
    'Honolulu, US',
    'Houston, US',
    'Indianapolis, US',
    'Irkutsk, Russia',
    'Islamabad, Pakistan',
    'Istanbul, Türkiye',
    'Jakarta, Indonesia',
    'Jerusalem, Israel',
    'Johannesburg, South Africa',
    'Kabul, Afghanistan',
    'Kaliningrad, Russia',
    'Kampala, Uganda',
    'Kathmandu, Nepal',
    'Khartoum, Sudan',
    'Kyiv, Ukraine',
    'Kingston, Jamaica',
    'Kinshasa, Democratic Republic of the Congo',
    'Knoxville, US',
    'Kolkata, India',
    'Krasnoyarsk, Russia',
    'Kuala Lumpur, Malaysia',
    'Kuwait, Kuwait',
    'La Paz, Bolivia',
    'Lagos, Nigeria',
    'Las Vegas, US',
    'Lima, Peru',
    'Lisbon, Portugal',
    'Little Rock, US',
    'Ljubljana, Slovenia',
    'London, UK',
    'Los Altos, US',
    'Los Angeles, US',
    'Los Gatos, US',
    'Louisville, US',
    'Luanda, Angola',
    'Lusaka, Zambia',
    'Luxembourg, Luxembourg',
    'Macao, China',
    'Madison, US',
    'Madrid, Spain',
    'Malabo, Equatorial Guinea',
    'Male, Maldives',
    'Managua, Nicaragua',
    'Manama, Bahrain',
    'Marigot, Saint Martin',
    'Manila, Philippines',
    'Maputo, Mozambique',
    'Mecca, Saudi Arabia',
    'Melbourne, Australia',
    'Memphis, US',
    'Menlo Park, US',
    'Messina, Italy',
    'Mexico City, Mexico',
    'Miami, US',
    'Milan, Italy',
    'Milbank, US',
    'Milwaukee, US',
    'Minneapolis, US',
    'Minsk, Belarus',
    'Magadan, Russia',
    'Mogadishu, Somalia',
    'Monrovia, Liberia',
    'Montevideo, Uruguay',
    'Montpelier, US',
    'Montreal, Canada',
    'Moscow, Russia',
    'Monterey, US',
    'Mountain View, US',
    'Mumbai, India',
    'Munich, Germany',
    'Muscat, Oman',
    'Napa, US',
    'Naples, Italy',
    'Nairobi, Kenya',
    'Naters, Switzerland',
    'Ndjamena, Chad',
    'New Delhi, India',
    'New Orleans, US',
    'New York, US',
    'Niamey, Niger',
    'Nouakchott, Mauritania',
    'Noumea, New Caledonia',
    'Novato, US',
    'Novosibirsk, Russia',
    'Nukuʻalofa, Tonga',
    'Nuuk, Greenland',
    'Oakland, US',
    'Oklahoma City, US',
    'Omaha, US',
    'Omsk, Russia',
    'Osaka, Japan',
    'Oslo, Norway',
    'Ottawa, Canada',
    'Ouagadougou, Burkina Faso',
    'Pacifica, US',
    'Pago Pago, American Samoa',
    'Palermo, Italy',
    'Palo Alto, US',
    'Panama City, Panama',
    'Tahiti, French Polynesia',
    'Paramaribo, Surinam',
    'Paris, France',
    'Perm, Russia',
    'Perth, Australia',
    'Petaluma, US',
    'Philadelphia, US',
    'Phnom Penh, Cambodia',
    'Phoenix, US',
    'Pittsburgh, US',
    'Pleasanton, US',
    'Podgorica, Montenegro',
    'Ponta Delgada, Portugal',
    'Port Louis, Mauritius',
    'Port-au-Prince, Haiti',
    'Portland, US',
    'Prague, Czech Republic',
    'Pyongyang, North Korea',
    'Quito, Ecuador',
    'Rabat, Morocco',
    'Rangoon, Burma',
    'Recife, Brazil',
    'Redwood City, US',
    'Regina, Canada',
    'Reykjavik, Iceland',
    'Riga, Latvia',
    'Rio de Janeiro, Brazil',
    'Riyadh, Saudi Arabia',
    'Rome, Italy',
    'Saint-Denis, Reunion Island',
    'Salt Lake City, US',
    'Samara, Russia',
    'San Diego, US',
    'San Antonio, US',
    'San Bruno, US',
    'San Carlos, US',
    'San Francisco, US',
    'San Jose, US',
    'San José, Costa Rica',
    'San Juan, Puerto Rico',
    'San Leandro, US',
    'San Salvador, El Salvador',
    'San Marino, San Marino',
    'San Mateo, US',
    'San Pablo, US',
    'San Rafael, US',
    'San Ramon, US',
    'Santa Clara, US',
    'Santa Cruz, US',
    'Sanaa, Yemen',
    'Santiago, Chile',
    'Santo Domingo, Dominican Republic',
    'São Paulo, Brazil',
    'Seattle, US',
    'Seoul, South Korea',
    'Shanghai, China',
    'Shenzhen, China',
    'Singapore, Singapore',
    'Sioux Falls, US',
    'Skopje, North Macedonia',
    'Sofia, Bulgaria',
    'St. John\'s, Canada',
    'St. Louis, US',
    'St. Petersburg, Russia',
    'Sunnyvale, US',
    'Stockholm, Sweden',
    'Suva, Fiji',
    'Sydney, Australia',
    'Taipei, Taiwan',
    'Tallinn, Estonia',
    'Tashkent, Uzbekistan',
    'Tegucigalpa, Honduras',
    'Tehran, Iran',
    'Ho Chi Minh City, Vietnam',
    'Tianjin, China',
    'Tokyo, Japan',
    'Toronto, Canada',
    'Tréhet, France',
    'Tripoli, Libya',
    'Tunis, Tunisia',
    'Turin, Italy',
    'Ulaanbaatar, Mongolia',
    'UTC',
    'Vaduz, Liechtenstein',
    'Vallejo, US',
    'Valletta, Malta',
    'Vancouver, Canada',
    'Verona, Italy',
    'Victoria, Seychelles',
    'Vienna, Austria',
    'Vilnius, Lithuania',
    'Vladivostok, Russia',
    'Volgograd, Russia',
    'Walnut Creek, US',
    'Warsaw, Poland',
    'Washington, D.C., US',
    'Wellington, New Zealand',
    'Winnipeg, Canada',
    'Yakutsk, Russia',
    'Yamoussoukro, Côte d\'Ivoire',
    'Yaoundé, Cameroon',
    'Yekaterinburg, Russia',
    'Yerevan, Armenia',
    'Zagreb, Croatia',
    'Zurich, Switzerland',
    'Decatur, US',
    'Vientiane, Laos',
    'Lomé, Togo',
    'Brazzaville, Congo',
    'Mbabane, Swaziland',
    'Maseru, Lesotho',
    'Andorra la Vella, Andorra',
    'Rio Branco, Brazil',
    'Fernando de Noronha, Brazil',
    'Pristina, Kosovo',
    'Thimphu, Bhutan',
    'Berkeley Heights, US',
    'Acton, US',
    'Thessaloniki, Greece',
    'Heraklion, Greece',
    'Tel Aviv, Israel',
    'Frankfurt, Germany',
    'Fort St. John, Canada',
    'Yangon, Burma',
    'Matamoros, Mexico',
    'Ojinaga, Mexico',
    'Santa Isabel, Mexico',
    'Sarajevo, Bosnia and Herzegovina',
    'Salzburg, Austria',
    'Lyon, France',
    'Marseille, France',
    'Tbilisi, Georgia',
    'Saskatoon, Canada',
    'Tórshavn, Faroe Islands',
    'Waitangi, New Zealand',
    'Makassar, Indonesia',
    'Jayapura, Indonesia',
    'Antwerp, Belgium',
    'Alexandria, Egypt',
    'Chiang Mai, Thailand',
    'Hamilton, Bermuda',
    'Kraków, Poland',
    'Tirana, Albania',
    'Windhoek, Namibia',
    'Nicosia, Cyprus',
    'Apia, Samoa',
    'Salvador, Brazil',
    'St. John\'s, Antigua and Barbuda',
    'The Valley, Anguilla',
    'McMurdo Station, Antarctica',
    'Amundsen-Scott Station, Antarctica',
    'Rothera Station, Antarctica',
    'Palmer Station, Antarctica',
    'Mawson Station, Antarctica',
    'Davis Station, Antarctica',
    'Casey Station, Antarctica',
    'Vostok Station, Antarctica',
    'Dumont-d\'Urville Station, Antarctica',
    'Syowa Station, Antarctica',
    'Macquarie Island Station, Antarctica',
    'Cordoba, Argentina',
    'Salta, Argentina',
    'San Salvador de Jujuy, Argentina',
    'Tucaman, Argentina',
    'Catamarca, Argentina',
    'La Rioja, Argentina',
    'San Juan, Argentina',
    'Mendoza, Argentina',
    'San Luis, Argentina',
    'Rio Gallegos, Argentina',
    'Ushuaia, Argentina',
    'Lord Howe Island, Australia',
    'Currie, Australia',
    'Broken Hill, Australia',
    'Lindeman Island, Australia',
    'Eucla, Australia',
    'Oranjestad, Aruba',
    'Mariehamn, Åland Islands',
    'Bujumbura, Burundi',
    'Porto-Novo, Benin',
    'Bandar Seri Begawan, Brunei',
    'Kralendijk, Bonaire',
    'Belem, Brazil',
    'Fortaleza, Brazil',
    'Araguaina, Brazil',
    'Maceio, Brazil',
    'Campo Grande, Brazil',
    'Cuiaba, Brazil',
    'Santarém, Brazil',
    'Porto Velho, Brazil',
    'Boa Vista, Brazil',
    'Manaus, Brazil',
    'Eirunepe, Brazil',
    'Nassau, Bahamas',
    'Glace Bay, Canada',
    'Moncton, Canada',
    'Happy Valley-Goose Bay, Canada',
    'Blanc-Sablon, Canada',
    'Nipigon, Canada',
    'Thunder Bay, Canada',
    'Iqaluit, Canada',
    'Pangnirtung, Canada',
    'Resolute, Canada',
    'Atikokan, Canada',
    'Rankin Inlet, Canada',
    'Rainy River, Canada',
    'Swift Current, Canada',
    'Edmonton, Canada',
    'Cambridge Bay, Canada',
    'Yellowknife, Canada',
    'Inuvik, Canada',
    'Dawson Creek, Canada',
    'Whitehorse, Canada',
    'Dawson City, Canada',
    'Bantam Village, Cocos (Keeling) Islands',
    'Lubumbashi, Democratic Republic of the Congo',
    'Rarotonga, Cook Islands',
    'Harbin, China',
    'Chongqing, China',
    'Urumqi, China',
    'Kashgar, China',
    'Praia, Cape Verde',
    'Willemstad, Curacao',
    'The Settlement, Christmas Island',
    'Roseau, Dominica',
    'Guayaquil, Ecuador',
    'El-Aaiun',
    'Ceuta, Spain',
    'Stanley, Falkland Islands',
    'Chuuk, Micronesia',
    'Pohnpei, Micronesia',
    'Kosrae, Micronesia',
    'Libreville, Gabon',
    'St. Georges, Grenada',
    'Saint Peter Port, Guernsey',
    'Gibraltar, Gibraltar',
    'Chengdu, China',
    'Dalian, China',
    'Hefei, China',
    'Lhasa, China',
    'Nanjing, China',
    'Qingdao, China',
    'Shenyang, China',
    'Danmarkshavn, Greenland',
    'Ittoqqortoormiit, Greenland',
    'Thule, Greenland',
    'Banjul, Gambia',
    'Pontianak, Indonesia',
    'Douglas, Isle of Man',
    'Diego Garcia, Chagos Archipelago',
    'St. Helier, Bailiwick of Jersey',
    'Tarawa, Kiribati',
    'Kanton Island, Kiribati',
    'Kiritimati, Kiribati',
    'Moroni, Comoros',
    'Basseterre, Saint Kitts and Nevis',
    'George Town, Cayman Islands',
    'Kyzylorda, Kazakhstan',
    'Aqtobe, Kazakhstan',
    'Atyrau, Kazakhstan',
    'Oral, Kazakhstan',
    'Castries, Saint Lucia',
    'Monaco, Monaco',
    'Majuro, Marshall Islands',
    'Kwajalein Atoll, Marshall Islands',
    'Hovd, Mongolia',
    'Choibalsan, Mongolia',
    'Saipan, Northern Mariana Islands',
    'Plymouth, Montserrat',
    'Blantyre, Malawi',
    'Cancun, Mexico',
    'Mérida, Mexico',
    'Monterrey, Mexico',
    'Mazatlán, Mexico',
    'Chihuahua, Mexico',
    'Hermosillo, Mexico',
    'Tijuana, Mexico',
    'Puerto Vallarta, Mexico',
    'Kuching, Malaysia',
    'Kingston, Norfolk Island',
    'Nauru, Nauru',
    'Alofi, Niue',
    'Chatham Island, New Zealand',
    'Taiohae, French Polynesia',
    'Rikitea, French Polynesia',
    'Port Moresby, Papua New Guinea',
    'Karachi, Pakistan',
    'Saint-Pierre, Saint Pierre and Miquelon',
    'Adamstown, Pitcairn Islands',
    'Gaza',
    'Hebron',
    'Funchal, Madeira',
    'Vincennes, US',
    'Koror, Palau',
    'Novokuznetsk, Russia',
    'Yuzhno-Sakhalinsk, Russia',
    'Petropavlovsk-Kamchatsky, Russia',
    'Monticello, US',
    'Kigali, Rwanda',
    'Honiara, Solomon Islands',
    'Jamestown, Saint Helena',
    'Longyearbyen, Norway',
    'Juba, South Sudan',
    'São Tomé, São Tomé and Príncipe',
    'Lower Prince\'s Quarter, Sint Maarten',
    'Cockburn Town, Turks and Caicos Islands',
    'Port-aux-Français, French Southern & Antarctic Lands',
    'Fale, Tokelau',
    'Dili, East Timor',
    'Winamac, US',
    'Marengo, US',
    'Petersburg, US',
    'Vevay, US',
    'Tell City, US',
    'Knox, US',
    'Menominee, US',
    'Center, US',
    'Beulah, US',
    'Boise, US',
    'Shiprock, US',
    'Juneau, US',
    'Sitka, US',
    'Yakutat, US',
    'Nome, US',
    'Metlakatla, US',
    'Samarkand, Uzbekistan',
    'Vatican City',
    'Kingstown, Saint Vincent and the Grenadines',
    'Road Town, British Virgin Islands',
    'Christiansted, U.S. Virgin Islands',
    'Efate, Vanuatu',
    'Mata-Utu, Wallis and Futuna',
    'Aden, Yemen',
    'Mamoudzou, Mayotte',
    'Gothenburg, Sweden',
    'Malmö, Sweden',
    'New Salem, US',
    'Creston, Canada',
    'Quebec City, Canada',
    'Nashville, US',
    'Green Bay, US',
    'Acapulco, Mexico',
    'Aguascalientes, Mexico',
    'Ciudad Juárez, Mexico',
    'Cuernavaca, Mexico',
    'Guadalajara, Mexico',
    'Guanajuato, Mexico',
    'León, Mexico',
    'Mexicali, Mexico',
    'Puebla, Mexico',
    'Querétaro, Mexico',
    'San Luis Potosí, Mexico',
    'Toluca, Mexico',
    'Torreón, Mexico',
    'Odesa, Ukraine',
    'Donetsk, Ukraine',
    'Casablanca, Morocco',
    'Marrakesh, Morocco',
    'Punta Arenas, Chile',
    'Famagusta, Cyprus',
    'Aktau, Kazakhstan',
    'Saratov, Russia',
    'Ramallah',
    'Coyhaique, Chile',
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
