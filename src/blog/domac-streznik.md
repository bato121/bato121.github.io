---
title: Domač strežnik
date: 2026-09-27
vrsta: projekt
opis: Kaj poganjam doma v prostem času – strežnik, nekaj storitev in domače omrežje, razdeljeno na VLAN-e.
orodja: [Proxmox, Podman, pfSense, Immich, Nextcloud, Nginx Proxy Manager, VLAN]
koda: https://github.com/bato121/domaci_streznik
slike:
  - datoteka: streznik-1
    opis: Strežnik
  - datoteka: streznik-2
    opis: PCIe na mini SAS
  - datoteka: streznik-3
    opis: LTO-6 bralnik trakov
---

## Zakaj

Rad eksperimentiram s self-hostingom. Namesto da za vsako stvar plačujem naročnino v oblaku, raje gostim čim več sam. Ob tem se naučim kaj novega o Linuxu, omrežjih in kontejnerjih, obdržim nadzor nad svojimi podatki in jih ne pošiljam v tuje oblake.

## Strojna oprema

- Strežnik je osebni računalnik, ker deluje tiše in porabi malo elektrike, zato lahko teče 24/7.
- Nekaj TB prostora.
- Poraba v mirovanju je okrog 40 W.
- Kot router uporabljam starejši računalnik s **pfSense**. Na njem teče tudi **pfBlocker**, ki blokira večino oglasov in nevarnih domen.

## Kaj teče na strežniku

Na strežniku je **Proxmox** z virtualnimi stroji, v njih pa storitve tečejo v kontejnerjih, ločeno druga od druge.

- **Immich** in **Nextcloud** za shranjevanje slik in dokumentov.
- **Nginx Proxy Manager** s samodejnimi SSL certifikati, ki skrbi, da posamezne storitve niso neposredno izpostavljene navzven.

## Omrežje

- Domače omrežje je razdeljeno na več **VLAN-ov**: ločeno za goste in IoT, za osebne naprave in za strežnike. Tako morebitna težava na eni napravi ne ogrozi ostalih.
- Ves promet med VLAN-i gre skozi požarni zid na routerju, ki privzeto vse blokira in dovoli samo izrecno odprta pravila.
- Dostop od zunaj gre večinoma prek **VPN-ja**, ne prek odprtih vrat na strežniku.
- Storitve, ki so dostopne navzven, gredo vse skozi reverse proxy s SSL.
- Ena dostopna točka oddaja dve ločeni WiFi omrežji, za goste in za družino, vsako na svojem VLAN-u.

{% include "diagram-omrezja.njk" %}

## Kaj se učim ob tem

- Osnove administracije Linuxa in kontejnerje s Podmanom.
- Segmentacijo omrežja in pravila požarnega zidu.
- Nastavljanje reverse proxyja in upravljanje SSL certifikatov.

## Kaj bi še izboljšal

- Redne samodejne posodobitve kontejnerjev.
- Samodejne varnostne kopije prek Proxmox Backup Serverja.
