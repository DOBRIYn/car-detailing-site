# Streiflicht: a site for a car detailing workshop

A concept site by [Daniel Pohorilyi](https://danielpohorilyi.com). The company, its prices and its availability are fictional.

![Streiflicht: scratches in red paint under a lamp, the defect map, the phone version](docs/screens.jpg)

**Open the site:** [streiflicht.vercel.app](https://streiflicht.vercel.app) (in German)

## What it does

- **The pointer is an inspection lamp.** Move it over the bonnet and fine scratches light up in circles around it, as they do on real paint.
- **Polish it.** Switch the tool, hold and rub. The fine scratches go, the deep one stays, and the site says so.
- **Four paint colours:** red, black, blue and silver.
- **Mark the damage** on a drawing of the car: swirls, scratches, stains or dents.
- **Honest advice.** The result depends on the damage and on what you plan to do with the car. If you want to sell it, the expensive package is crossed out.
- **Price range, days needed and free dates,** then the **owner's view.**

## How it's built

Plain HTML, CSS and JavaScript with one WebGL2 shader. No framework, no build step, no 3D library.

- **The paint is calculated, not filmed.** Bonnet, reflections, flakes and scratches come from the shader. Scratches only catch the light at the right angle to the lamp.
- **Polishing paints a mask** that the shader reads, so it works wherever you rub.
- **The package pictures use the same shader,** so every package shows the same spot of paint afterwards.
- **It draws only when something changes,** which saves battery.
- **No WebGL?** Two still pictures take over.

## Run it

There is nothing to install or build. Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
node test.js    # checks the calculations
```

Useful addresses: `?demo=1` opens the owner's view with a sample request, `?heute=2027-05-01` pretends it is another day.

## Files

| File | What is in it |
|---|---|
| `daten.js` | texts, prices, options |
| `rechnen.js` | calculations and availability, also runs in Node |
| `seiten.js` | pages and forms |
| `szene.js` | the main scene |
| `stil.css` | styles |
| `gemeinsam/` | small shared kit: router, dates, formatting, dialogs, fonts |
| `test.js` | tests for `rechnen.js` |

File names and comments are mostly German, like the site.

## Good to know

- Nothing is sent or stored on a server. The last step shows what the business would receive.
- Free dates are generated from a seed, so they stay the same between visits.
- Works with a keyboard, on phones from 320 px, and with reduced motion switched on.
- The fonts come from Google Fonts under the [SIL Open Font License](https://openfontlicense.org).
