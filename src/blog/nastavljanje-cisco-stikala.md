---
title: Nastavljanje Cisco stikala
date: 2026-11-29
vrsta: zapisek
opis: Zapiski o nastavljanju upravljanega stikala Cisco Catalyst 2960-CG iz ukazne vrstice – osnovne nastavitve, VLAN-i, trunk in dostop prek SSH.
orodja: [Cisco IOS, VLAN, trunk, SSH, PuTTY]
slike:
  - datoteka: stikalo-1
    opis: Cisco Catalyst 2960-CG
    siroka: true
---

## O stikalu

Cisco Catalyst 2960-CG je majhno upravljano stikalo z osmimi gigabitnimi vrati in dvema dodatnima vratoma za povezavo naprej (bakreni ali SFP). Nima ventilatorja, zato je tiho. Upravljano pomeni, da ga lahko nastaviš sam: omrežje razdeliš na VLAN-e, vsaka vrata pa posebej omejiš ali izklopiš. Nastavlja se v ukazni vrstici (Cisco IOS).

> Imena, gesla, številke VLAN-ov, vrata in naslovi v primerih so izmišljeni.

## Prva povezava

Stikalo nima privzetega naslova, na katerega bi se povezal prek omrežja. Prvič se nanj povežeš s **konzolnim kablom**, z RJ45 ali mini USB vrati z oznako *CONSOLE*. Na računalniku odpreš terminal (npr. PuTTY) s hitrostjo 9600 baud.

Rabljeno stikalo je najbolje najprej ponastaviti na tovarniške nastavitve, da ne ostanejo stara gesla in VLAN-i:

```
write erase
delete flash:vlan.dat
reload
```

## Osnovne nastavitve

Najprej ime naprave in gesla za konzolo in privilegiran način. `enable secret` geslo shrani zgoščeno, `service password-encryption` pa skrije še ostala gesla v konfiguraciji.

```
enable
configure terminal
hostname <ime-stikala>
enable secret <geslo>
service password-encryption
banner motd # Samo za pooblaščene uporabnike. #
line console 0
 password <geslo>
 login
 exec-timeout 5 0
```

## VLAN-i in trunk

VLAN-i omrežje razdelijo na ločene dele, čeprav so vse naprave na istem stikalu. Vrata, kamor je priklopljena naprava, so **access** vrata in pripadajo enemu VLAN-u. Vrata proti routerju so **trunk**: po enem kablu nosijo vse VLAN-e, vsak paket pa dobi oznako (802.1Q), da router ve, kam spada.

```
vlan 10
 name OSEBNO
vlan 20
 name GOSTJE
exit
interface range gi0/1 - 2
 switchport mode access
 switchport access vlan 10
interface range gi0/3 - 4
 switchport mode access
 switchport access vlan 20
interface range gi0/5 - 8
 shutdown
interface gi0/9
 switchport mode trunk
 switchport trunk native vlan <neuporabljen-vlan>
```

Kaj se s tem zgodi s paketi na stikalu:

{% include "animacija-omrezja.njk" %}

Stikalo samo ne odloča, kdo sme govoriti s kom. Promet med VLAN-i gre po trunku do routerja, kjer ga požarni zid dovoli ali zavrne.

## Dostop prek SSH

Da za vsako spremembo ni treba nositi konzolnega kabla, stikalo dobi naslov v ločenem **upravljalnem VLAN-u**. Dostop naj bo samo prek SSH. Telnet izklopiš, ker pošilja gesla nešifrirano.

```
ip domain-name <domena>
crypto key generate rsa modulus 2048
ip ssh version 2
username <uporabnik> privilege 15 secret <geslo>
interface vlan <upravljalni-vlan>
 ip address 192.0.2.x 255.255.255.0
line vty 0 15
 transport input ssh
 login local
 exec-timeout 5 0
```

## Varnost

- Neuporabljena vrata izklopiš (`shutdown`) in jih daš v VLAN, ki ne vodi nikamor.
- Na trunku nastaviš native VLAN, ki ni privzeti VLAN 1.
- Dostop do upravljalnega VLAN-a omejiš na svoje naprave.
- Na vratih za naprave izklopiš samodejno dogovarjanje trunka (`switchport nonegotiate`), da se naprava ne more predstaviti kot stikalo.

Na koncu ne pozabiš shraniti, sicer se po ponovnem zagonu vse izgubi:

```
copy running-config startup-config
```

## Česa se ob tem naučiš

- Dela v ukazni vrstici Cisco IOS in razlike med `running-config` in `startup-config`.
- Kako VLAN-i in trunk delujejo v praksi, ne samo na papirju.
- Kako zmanjšati možnosti za napad na samo stikalo.

## Kaj še lahko dodaš

- **Port security**, ki na vratih dovoli samo znane naprave.
- Sinhronizacijo časa prek NTP in pošiljanje dnevnikov na strežnik (syslog).
- Samodejno varnostno kopijo konfiguracije.
