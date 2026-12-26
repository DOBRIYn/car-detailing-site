// Streiflicht Autopflege: Pakete, Zonen, Sätze. Preise und Zeiten sind erfunden.
(function (g) {
  const X = g.SL = g.SL || {}; if (typeof module !== 'undefined') module.exports = X;
  X.P = { klar: ['Klarer Stand', 5, 189], glatt: ['Einmal glatt', 9, 390], bis: ['Bis ins Streiflicht', 16, 690] };
  X.SIEHT = { klar: 'Der Lack fühlt sich rau an, obwohl er gewaschen ist.', glatt: 'In der Sonne ziehen sich feine Kreise um jeden Lichtpunkt.', bis: 'Kreise und einzelne Kratzer, die du auch im Schatten findest.' };
  X.TUN = { klar: 'Von Hand waschen, Flugrost und Harz lösen, mit der Lampe prüfen.', glatt: 'Dasselbe, dazu eine Politur und Wachs.', bis: 'Dasselbe, aber poliert wird zweimal: erst abtragen, dann fein. Vorher messen wir den Lack.' };
  X.BLEIBT = { klar: 'Alle Kratzer.', glatt: 'Alles, was tiefer sitzt.', bis: 'Kratzer, die du mit dem Nagel spürst. Nur schwächer.' };
  X.K = { klein: ['Kleinwagen', .9], mittel: ['Mittelklasse, Kombi', 1], gross: ['Große Limousine', 1.15], suv: ['SUV, Bus', 1.3] };
  X.Z = { haube: ['Motorhaube', .17, .5], dach: ['Dach', .54, .5], heck: ['Heckklappe', .84, .5], vr: ['Kotflügel rechts', .20, .155], tr: ['Türen rechts', .52, .175], hr: ['Seitenteil hinten rechts', .87, .155], vl: ['Kotflügel links', .20, .845], tl: ['Türen links', .52, .825], hl: ['Seitenteil hinten links', .87, .845] };
  X.M = { n: ['Netz', 'feine Kreise im Licht'], k: ['Kratzer', 'mit dem Nagel zu spüren'], f: ['Fleck', 'Harz, Vogel, Kalk'], d: ['Delle', 'das Blech selbst'] };
  X.ZIEL = { behalten: 'Ich behalte ihn', verkauf: 'Ich verkaufe ihn bald', leasing: 'Er geht aus dem Leasing zurück' };
  X.FRAGEN = [['Geht der Kratzer raus?', 'Fahr mit dem Fingernagel quer drüber. Bleibt er hängen, wird der Kratzer schwächer, aber nicht verschwinden.'], ['Wird der Lack dabei dünner?', 'Ja, um ein paar Tausendstel Millimeter. Deshalb messen wir vor der zweiten Stufe. Ist zu wenig da, hören wir auf, und du zahlst nur die erste.'], ['Wie lange hält das?', 'So lange, bis jemand mit der Bürste drübergeht. Eine Waschanlage macht in einem Winter viel kaputt.'], ['Brauche ich eine Keramikschicht?', 'Nein. Sie macht das Waschen leichter. Gegen Steine und Einkaufswagen hilft sie nicht.'], ['Kann ich dabei zuschauen?', 'Um neun beim Rundgang gern. Danach wird es laut und dauert.'], ['Geht das auch bei Folie?', 'Waschen und Flecken abnehmen, ja. Poliert wird Folie nicht.']];
})(typeof window !== 'undefined' ? window : globalThis);
