def (antimalware_ochrana) // definice toho,co budeme dělat - def
def (MAC_adresy)
def (hackersky_utok)
def (cervi)
def (neaktivni_porty_ethernet)
def (sifrovani_provozu)

console.log (antimalware_ochrana) // definice pro zablokování malware - používáme disable
disable (botnet)
disable (spyware)
disable (ransomware)
disable (exploit)
disable (rootkit)
disable (adware)
disable (trojan) // trojan je virus, ale musíme psát anglicky trojan!

console.log (hackersky_utok) // definice pro zablokování hackerských útoků - používáme block-port
block-port [505] // 505 je DDoS
block-port [USB-Flash-Disk] ;{botnet;spyware;ransomware;exploit;rootkit;adware;trojan;worms} // zablokování baiting - vypsat všechny druhy malware, worms jsou oba typy červů, worms = červ
block-port [PhishingSMS-Element] [PhishingEMAIL-Element] // Zablokování Phishing útoků - SMS a emaily, je nutné přidat parametr -Element
block-port [password] [admin123] [password] [user123] ;{passwords-encrypted} // zablokování prolomení hesel pro uživatele a pro admina - šifrování přes -encrypted

console.log (cervi)
alert ('worms') // zablokování obou červů
alert ('worm;router, worm:computers') // zablokování obou červů - router internetový, computers počítačový
// V KÓDU VŽDY PÍŠEME JEN JEDNU VARIANTU, NIKDY NE OBĚ!!!

console.log (neaktivni_porty_ethernet)
off [1,2,3,4,5] // zablokojuje všech 5 ethernet portů na routeru
off [3,4,5] // zablokuje porty LAN 3,4,5 na routeru
// PÍŠEME VŽDY V JEDNOM PŘÍKAZU, BLOKUJEME JEN NEPOUŽÍVANÉ PORTY NA ROUTERU

console.log (MAC_adresy)
enabled [F6-11-WE-55-DF-65, PO-56-12-GH-K5-K8] // enabled - povolí zadané MAC adresy
disable [Disabled-All-Instanceof] // disable - zakáže všechny neuložené MAC adresy
disable [GG-56-L5-12-S8-W7] // zablokuje MAC adresu GG-56-L5-12-S8-W7

console.log (sifrovani_provozu)
decrypted [1,0] // zašifruje provoz a bude všem zobrazovat 1 a 0
{superuser-admin} // znamená, že admin může vidět provoz nešifrovaně, je "superuživatel"
{superuser-F6-11-WE-55-DF-65} // znamená, že jsi stanovila dalšího "superuživatele", který může sledovat nešifrovaně provoz - zadáš jeho MAC

end