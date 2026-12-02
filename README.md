
# SiivousDemo

## Projektin kuvaus

SiivousDemo on Reactilla toteutettu demo-sovellus siivousyrityksen siivouskohteiden ja työntekijöiden työvuorojen suunnitteluun.

## Ratkaistu ongelma

Lähdin ratkaisemaan ongelmaa, jossa työntekijälle saatetaan aikatauluttaa enemmän siivoustöitä kuin hänen työpäiväänsä mahtuu. Tällöin työntekijän työaika voi loppua kesken ennen kuin kaikki kohteet on ehditty siivota.

Toteutin sovellukseen toiminnon, jossa jokaiselle siivouskohteelle määritellään arvioitu siivousaika. Kun töitä aikataulutetaan työntekijälle, sovellus laskee niiden yhteenlasketun työajan ja näyttää varoituksen, jos työntekijän käytettävissä oleva työaika ylittyy. Lisäksi sovellus varoittaa, jos työntekijälle yritetään aikatauluttaa kaksi päällekkäistä työtehtävää.

Näin työmäärää voidaan arvioida jo aikataulutusvaiheessa ja välttää epärealistisia työpäiviä.

## Ominaisuudet

- Siivouskohteiden lisääminen, muokkaaminen ja poistaminen
- Työntekijöiden lisääminen, muokkaaminen ja poistaminen
- Siivoustöiden aikatauluttaminen työntekijöille viikonpäivien mukaan
- Siivoustyön arvioidun keston ja aloitusajan määrittäminen
- Työntekijöiden päivittäisen työmäärän seuranta
- Varoitukset työajan ylittymisestä ja päällekkäisistä työtehtävistä
- Aikatauluttamattomien töiden tarkastelu
- Tietojen tallentaminen selaimen `localStorage`-toiminnolla

## Käytetyt teknologiat

- React
- JavaScript
- CSS
- Vite
- localStorage

## Käynnistäminen paikallisesti

Kloonaa repositorio:

```bash
git clone https://github.com/sasiol/siivousdemo.git
```

Siirry projektin kansioon:

```bash
cd siivousdemo
```

Asenna riippuvuudet:

```bash
npm install
```

Käynnistä kehityspalvelin:

```bash
npm run dev
```

## Tunnetut rajoitukset ja jatkokehitys

- Sovelluksessa ei ole erillistä backendia tai tietokantaa. Demo käyttää esimerkkidataa (mockdata), React-hookeja sovelluksen tilan hallintaan sekä selaimen `localStorage`-tallennusta.
- Tiedot tallentuvat vain kyseisen selaimen paikalliseen tallennustilaan, joten niitä ei voi jakaa eri käyttäjien tai laitteiden välillä.
- Matkustusaikoja siivouskohteiden välillä ei vielä huomioida työvuorojen suunnittelussa.
- Sovelluksessa ei ole käyttäjätunnuksia tai kirjautumista.
- Sovellus on suunniteltu ensisijaisesti käytettäväksi tietokoneen selaimella, eikä mobiilinäyttöjen toimivuutta ole erikseen testattu.

Jatkokehityksenä sovellukseen voisi lisätä backendin ja tietokannan, käyttäjähallinnan sekä matkustusaikojen huomioimisen työvuorojen suunnittelussa.

## Demo

[SiivousDemo – Avaa sovellus](https://siivousdemo-kohl.vercel.app/)
