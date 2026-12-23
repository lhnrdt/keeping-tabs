// What's new, in plain words (#212): a few lines per version for people who use the app, not
// for developers. Add the coming version's lines with each feature; they show once it's out.

import type { IconName } from '#lib/icons.ts';

export type ChangelogEntry = {
	version: string;
	/** YYYY-MM-DD; empty while it's not released */
	date: string;
	items: { icon: IconName; en: string; de: string }[];
};

/** Newest first */
export const CHANGELOG: ChangelogEntry[] = [
	{
		version: '0.26.1',
		date: '2026-12-23',
		items: [
			{
				icon: 'share',
				en: 'Someone opening an invitation sees the group right away, even when they tap through the first note quickly.',
				de: 'Wer eine Einladung öffnet, sieht die Gruppe sofort, auch wenn der erste Hinweis schnell weggetippt wird.'
			}
		]
	},
	{
		version: '0.26.0',
		date: '2026-12-03',
		items: [
			{
				icon: 'offline',
				en: 'Comments are instant too: yours shows right away and goes out in the background.',
				de: 'Auch Kommentare gehen sofort: Deiner erscheint direkt und wird im Hintergrund gesendet.'
			},
			{
				icon: 'locked',
				en: 'An expense or payment this device can’t read says so, instead of showing 0,00 €.',
				de: 'Eine Ausgabe oder Zahlung, die dieses Gerät nicht lesen kann, sagt das jetzt, statt 0,00 € zu zeigen.'
			},
			{
				icon: 'passkey',
				en: 'Your passkey and recovery key now always bring back every group’s keys, however long they go unused, and Settings says whether they do.',
				de: 'Dein Passkey und dein Recovery-Key bringen jetzt immer die Schlüssel aller Gruppen zurück, egal wie lange du sie nicht benutzt hast, und in den Einstellungen steht, ob sie das tun.'
			}
		]
	},
	{
		version: '0.25.0',
		date: '2026-12-02',
		items: [
			{
				icon: 'group',
				en: 'You can leave a group, and delete one only you are in, even when this device can’t open it. What you paid and owe stays in the group.',
				de: 'Du kannst eine Gruppe verlassen und eine löschen, in der nur du bist, auch wenn dieses Gerät sie nicht öffnen kann. Was du bezahlt hast und schuldest, bleibt in der Gruppe.'
			},
			{
				icon: 'passkey',
				en: 'Unlocking with a passkey says when it couldn’t open your groups, instead of doing nothing.',
				de: 'Beim Entsperren mit einem Passkey steht jetzt da, wenn er deine Gruppen nicht öffnen konnte, statt dass nichts passiert.'
			}
		]
	},
	{
		version: '0.24.0',
		date: '2026-11-15',
		items: [
			{
				icon: 'repeats',
				en: 'Fixed costs paid every few months, like insurance every 6 months, are spread over those months instead of counting in full as a monthly cost.',
				de: 'Fixkosten, die alle paar Monate anfallen, etwa eine Versicherung alle 6 Monate, werden auf diese Monate verteilt, statt voll als monatliche Kosten zu zählen.'
			},
			{
				icon: 'kindCar',
				en: 'The car insights remember whether you look at them with or without the purchase price.',
				de: 'Die Auto-Insights merken sich, ob du sie mit oder ohne Kaufpreis ansiehst.'
			},
			{
				icon: 'payment',
				en: 'Recording a payment or settling up is instant too: it’s there the moment you save, and goes out in the background.',
				de: 'Auch eine Zahlung einzutragen oder auszugleichen geht sofort: Sie ist beim Speichern da und wird im Hintergrund gesendet.'
			},
			{
				icon: 'edit',
				en: 'Changing an expense doesn’t wait for the server either, and a change to something someone else deleted meanwhile is dropped: deleting wins.',
				de: 'Auch Änderungen an einer Ausgabe warten nicht mehr auf den Server, und eine Änderung an etwas, das inzwischen jemand gelöscht hat, verfällt: Löschen gewinnt.'
			},
			{
				icon: 'expense',
				en: 'Adding an expense no longer waits for the server: it’s in the list the moment you save, and goes out in the background.',
				de: 'Eine Ausgabe einzutragen wartet nicht mehr auf den Server: Sie steht sofort beim Speichern in der Liste und wird im Hintergrund gesendet.'
			},
			{
				icon: 'offline',
				en: 'An expense added without a connection shows in its place in the list right away, marked as not synced yet.',
				de: 'Eine Ausgabe, die ohne Verbindung eingetragen wird, steht sofort an ihrem Platz in der Liste, markiert als noch nicht synchronisiert.'
			},
			{
				icon: 'offline',
				en: 'Comments work without a connection too: they wait on your phone under the expense and are sent once you’re online.',
				de: 'Kommentare gehen jetzt auch ohne Verbindung: Sie warten auf deinem Handy unter der Ausgabe und werden gesendet, sobald du online bist.'
			}
		]
	},
	{
		version: '0.23.0',
		date: '2026-11-15',
		items: [
			{
				icon: 'kindCar',
				en: 'In car groups, one switch leaves the purchase price out of the cost per km, its course over time and the monthly cost.',
				de: 'In Autogruppen nimmt ein Schalter den Kaufpreis aus den Kosten pro km, ihrem Verlauf und den monatlichen Kosten heraus.'
			},
			{
				icon: 'kindCar',
				en: 'Car groups also show how far the car goes in a year on average, and how much of its cost goes on fuel.',
				de: 'Autogruppen zeigen außerdem, wie weit das Auto im Schnitt pro Jahr fährt und wie viel der Kosten auf Sprit entfällt.'
			},
			{
				icon: 'splitEqual',
				en: 'A cent that doesn’t split evenly goes to whoever owes the least right now, so over time nobody keeps paying the extra cents.',
				de: 'Ein Cent, der sich nicht gleichmäßig teilen lässt, geht an die Person, die gerade am wenigsten schuldet. So zahlt auf Dauer niemand immer die zusätzlichen Cents.'
			}
		]
	},
	{
		version: '0.22.0',
		date: '2026-11-15',
		items: [
			{
				icon: 'kindCar',
				en: 'Car groups show what a km has cost so far, month by month as it gets cheaper, and the average cost a month, with or without the purchase price (a new Purchase category).',
				de: 'Autogruppen zeigen, was ein km bisher gekostet hat, Monat für Monat, wie es günstiger wird, und die Kosten im Schnitt pro Monat, mit oder ohne Kaufpreis (eine neue Kategorie Kauf).'
			},
			{
				icon: 'expense',
				en: 'Adding an expense asks three plain questions: who paid (you, unless you say otherwise), how it’s split, and who it’s for, each answered with a tap.',
				de: 'Beim Eintragen einer Ausgabe gibt es drei einfache Fragen: Wer hat bezahlt (du, außer du sagst etwas anderes), wie wird geteilt und für wen ist es, jede mit einem Tipp beantwortet.'
			},
			{
				icon: 'insights',
				en: 'Insights no longer depend on how expenses are named: fixed costs are rent, utilities, internet and insurance, however each bill is written.',
				de: 'Insights hängen nicht mehr davon ab, wie Ausgaben heißen: Fixkosten sind Miete, Nebenkosten, Internet und Versicherung, egal wie die einzelne Rechnung beschriftet ist.'
			}
		]
	},
	{
		version: '0.21.1',
		date: '2026-11-15',
		items: [
			{
				icon: 'kindCar',
				en: 'A car’s cost per km now counts all of its costs, insurance, tax and repairs included.',
				de: 'Die Kosten pro km eines Autos zählen jetzt alle seine Kosten mit, auch Versicherung, Steuer und Reparaturen.'
			}
		]
	},
	{
		version: '0.21.0',
		date: '2026-11-14',
		items: [
			{
				icon: 'edit',
				en: 'Swipe an expense or payment to the left to edit or delete it straight from the list.',
				de: 'Wisch eine Ausgabe oder Zahlung nach links, um sie direkt in der Liste zu bearbeiten oder zu löschen.'
			},
			{
				icon: 'sparkles',
				en: 'Little moments: a new expense turns into its row as the list comes back, and the header’s scene answers when you add, pay or start a group. Choosing a period in Insights slides instead of jumping.',
				de: 'Kleine Momente: Eine neue Ausgabe wird beim Zurückkehren zu ihrer Zeile, und die Szene oben reagiert, wenn du etwas einträgst, bezahlst oder eine Gruppe anlegst. Der Zeitraum in Insights gleitet, statt zu springen.'
			},
			{
				icon: 'phone',
				en: 'Put Keeping Tabs on your home screen: the start screen offers it, the tour points at it, and Settings has it for later. Then it opens like an app and works offline.',
				de: 'Leg Keeping Tabs auf deinen Home-Bildschirm: Der Startbildschirm bietet es an, die Tour zeigt darauf, und in den Einstellungen findest du es später. Dann öffnet sie sich wie eine App und funktioniert offline.'
			},
			{
				icon: 'help',
				en: 'New here? A short tour shows you around the start screen and your first group, with a tip here and there. Take it again any time from How it works.',
				de: 'Neu hier? Eine kurze Tour zeigt dir den Startbildschirm und deine erste Gruppe, mit einem Tipp hier und da. Unter So funktioniert’s kannst du sie jederzeit noch mal machen.'
			},
			{
				icon: 'palette',
				en: 'Make the app your own colour: pick any colour in Settings and get a whole theme in it, light and dark, as easy to read as the others.',
				de: 'Gib der App deine eigene Farbe: Wähl in den Einstellungen irgendeine Farbe und bekomm ein ganzes Farbschema darin, hell und dunkel, so gut lesbar wie die anderen.'
			}
		]
	},
	{
		version: '0.20.0',
		date: '2026-11-14',
		items: [
			{
				icon: 'palette',
				en: 'Choose the scenery and the colours separately in Settings: a forest in autumn colours, the coast in birch black and white. Or let the scenery change every day.',
				de: 'Wähl Landschaft und Farben in den Einstellungen getrennt: einen Wald in Herbstfarben, die Küste in Birken-Schwarzweiß. Oder lass die Landschaft jeden Tag wechseln.'
			}
		]
	},
	{
		version: '0.19.0',
		date: '2026-11-07',
		items: [
			{
				icon: 'fast',
				en: 'Press and hold an expense, payment, group, comment or repeating expense (or right click it) for what you can do with it. It feels more like an app now: no more selecting text or link previews by accident.',
				de: 'Halte eine Ausgabe, Zahlung, Gruppe, einen Kommentar oder eine wiederkehrende Ausgabe gedrückt (oder klick mit rechts) für alles, was du damit tun kannst. Es fühlt sich jetzt mehr wie eine App an: kein versehentliches Markieren von Text und keine Link-Vorschauen mehr.'
			},
			{
				icon: 'notifications',
				en: 'Notifications for more: a payment to you, a changed or deleted expense, comments and people joining. Choose which ones you want in Settings.',
				de: 'Benachrichtigungen für mehr: eine Zahlung an dich, geänderte oder gelöschte Ausgaben, Kommentare und neue Leute in der Gruppe. Welche du willst, wählst du in den Einstellungen.'
			},
			{
				icon: 'kindCar',
				en: 'Car groups as a logbook: add costs everyone already paid, like insurance, so they count without anyone owing for them. Expenses can now repeat every 3 or 6 months.',
				de: 'Autogruppen als Fahrtenbuch: Trag Kosten ein, die alle schon bezahlt haben, wie die Versicherung. Sie zählen mit, ohne dass jemand etwas schuldet. Ausgaben können sich jetzt auch alle 3 oder 6 Monate wiederholen.'
			},
			{
				icon: 'settings',
				en: 'Set a group’s split and currency for new expenses right in its details, which now read like settings.',
				de: 'Stell die Aufteilung und Währung für neue Ausgaben direkt in den Details der Gruppe ein, die jetzt wie Einstellungen aussehen.'
			},
			{
				icon: 'edit',
				en: 'Draw your own avatar.',
				de: 'Zeichne deinen eigenen Avatar.'
			},
			{
				icon: 'sparkles',
				en: 'More artwork: night skies after dark, small scenes when something’s off, a hop when you tap a header, and a trip’s recap to share as a picture.',
				de: 'Mehr Bilder: Nachthimmel, wenn es dunkel ist, kleine Szenen, wenn etwas nicht klappt, ein Hüpfer, wenn du auf den Kopfbereich tippst, und den Rückblick einer Reise zum Teilen als Bild.'
			},
			{
				icon: 'locked',
				en: 'Groups joined in Safari on an iPhone now open in the home screen app too.',
				de: 'Gruppen, denen du in Safari auf dem iPhone beitrittst, öffnen sich jetzt auch in der App auf dem Home-Bildschirm.'
			},
			{
				icon: 'balances',
				en: 'Editing an imported expense no longer moves its odd cent to someone else.',
				de: 'Eine importierte Ausgabe zu bearbeiten, verschiebt ihren übrigen Cent nicht mehr zu jemand anderem.'
			}
		]
	},
	{
		version: '0.18.1',
		date: '2026-11-01',
		items: [
			{
				icon: 'insights',
				en: 'Charts mark every year, and dates in Insights say their year.',
				de: 'Diagramme markieren jedes Jahr, und Daten in den Insights nennen ihr Jahr.'
			},
			{
				icon: 'payment',
				en: 'Payments are a quiet line between expenses.',
				de: 'Zahlungen sind jetzt eine dezente Zeile zwischen den Ausgaben.'
			},
			{
				icon: 'settings',
				en: 'Tidier settings, backup and devices pages, and long names fit beside the charts.',
				de: 'Aufgeräumtere Einstellungen, Backup- und Geräteseiten, und lange Namen passen neben die Diagramme.'
			},
			{
				icon: 'notifications',
				en: 'Notifications have their own section, and say when they’re not available.',
				de: 'Benachrichtigungen haben einen eigenen Bereich und sagen, wenn sie nicht verfügbar sind.'
			}
		]
	},
	{
		version: '0.18.0',
		date: '2026-11-01',
		items: [
			{
				icon: 'sparkles',
				en: 'New artwork that moves a little: each group shows its type, in the colors of your theme, and something nice appears when you’re settled up. Mountains now look snowy, and Autumn takes the red.',
				de: 'Neue Bilder, die sich ein wenig bewegen: Jede Gruppe zeigt ihren Typ in den Farben deines Themes, und wenn ihr ausgeglichen seid, kommt etwas Schönes dazu. Die Berge sehen jetzt verschneit aus, und Herbst bekommt das Rot.'
			},
			{
				icon: 'locked',
				en: 'Your groups are now encrypted, including amounts. There’s nothing to do: existing groups upgrade by themselves.',
				de: 'Deine Gruppen sind jetzt verschlüsselt, auch die Beträge. Du musst nichts tun: Bestehende Gruppen stellen sich von selbst um.'
			},
			{
				icon: 'identity',
				en: 'Log out on a shared or borrowed device, without touching your account.',
				de: 'Melde dich auf einem geteilten oder geliehenen Gerät ab, ohne dein Konto anzufassen.'
			},
			{
				icon: 'repeats',
				en: 'Change a repeating expense after setting it up.',
				de: 'Ändere eine wiederkehrende Ausgabe, nachdem du sie angelegt hast.'
			},
			{
				icon: 'phone',
				en: 'Add another device by scanning a QR code.',
				de: 'Füge ein weiteres Gerät hinzu, indem du einen QR-Code scannst.'
			},
			{
				icon: 'help',
				en: 'How it works: a short page on joining groups and keeping them when you change phones.',
				de: 'So funktioniert’s: eine kurze Seite dazu, wie du Gruppen beitrittst und sie beim Handywechsel behältst.'
			},
			{
				icon: 'toTop',
				en: 'A back-to-top button when you’ve scrolled far down a long list.',
				de: 'Ein Button zurück nach oben, wenn du in einer langen Liste weit nach unten gescrollt hast.'
			}
		]
	},
	{
		version: '0.16.0',
		date: '2026-11-01',
		items: [
			{
				icon: 'settings',
				en: 'Simpler settings: everything in one place, with your profile, devices and backup a tap away.',
				de: 'Einfachere Einstellungen: alles an einem Ort, und dein Profil, deine Geräte und dein Backup nur einen Tipp entfernt.'
			},
			{
				icon: 'photo',
				en: 'Keep a photo of the receipt with an expense.',
				de: 'Bewahre ein Foto der Rechnung bei einer Ausgabe auf.'
			},
			{
				icon: 'expense',
				en: 'Split by item: list what’s on the receipt and tick who had what. Tip and tax are shared in proportion.',
				de: 'Nach Posten aufteilen: Trag ein, was auf der Rechnung steht, und wähle, wer was hatte. Trinkgeld und Steuern werden anteilig verteilt.'
			},
			{
				icon: 'password',
				en: 'Protect a group with a password on top of its link, under Group.',
				de: 'Schütze eine Gruppe zusätzlich zum Link mit einem Passwort, unter „Gruppe“.'
			},
			{
				icon: 'payment',
				en: 'Choose your units and currency in your profile: km and litres or miles and gallons, and amounts shown in the currency you prefer.',
				de: 'Wähle in deinem Profil Einheiten und Währung: Km und Liter oder Meilen und Gallonen, und Beträge in der Währung, die du bevorzugst.'
			}
		]
	},
	{
		version: '0.15.0',
		date: '2026-11-01',
		items: [
			{
				icon: 'activity',
				en: 'An open group now shows what others add, without reloading.',
				de: 'Eine geöffnete Gruppe zeigt jetzt, was andere hinzufügen, ohne neu zu laden.'
			},
			{
				icon: 'export',
				en: 'Back up a group as a file, and restore it as a new group whenever you need it.',
				de: 'Sichere eine Gruppe als Datei und stelle sie bei Bedarf als neue Gruppe wieder her.'
			},
			{
				icon: 'categoryShopping',
				en: 'Expense categories fit the group: a car group offers fuel, parking and repairs, a shared home rent and utilities. All the others are one tap away.',
				de: 'Die Kategorien passen zur Gruppe: Eine Autogruppe bietet Sprit, Parken und Werkstatt, eine WG Miete und Nebenkosten. Alle anderen sind einen Tipp entfernt.'
			},
			{
				icon: 'note',
				en: 'Comments on expenses: ask or explain something right under an expense.',
				de: 'Kommentare zu Ausgaben: Frag oder erklär etwas direkt unter einer Ausgabe.'
			},
			{
				icon: 'kindCar',
				en: 'Car groups: note the odometer reading and the fuel with an expense, and see km driven, cost per km, consumption and the price per litre in Insights.',
				de: 'Autogruppen: Kilometerstand und Tankmenge bei einer Ausgabe eintragen und gefahrene km, Kosten pro km, Verbrauch und Literpreis in den Insights sehen.'
			}
		]
	},
	{
		version: '0.14.0',
		date: '2026-10-27',
		items: [
			{
				icon: 'edit',
				en: 'A calmer, shorter expense form: who paid and how it’s split side by side, and the save button always in reach.',
				de: 'Ein ruhigeres, kürzeres Ausgabenformular: wer bezahlt hat und wie geteilt wird nebeneinander, und der Speichern-Button immer in Reichweite.'
			},
			{
				icon: 'paidBy',
				en: 'Several people can pay one expense: choose “Several people” under “Paid by”.',
				de: 'Mehrere Leute können eine Ausgabe bezahlen: „Mehrere Leute“ unter „Bezahlt von“ wählen.'
			},
			{
				icon: 'member',
				en: 'A group can remember a split, like 60/40, for its new expenses.',
				de: 'Eine Gruppe kann sich eine Aufteilung merken, etwa 60/40, für neue Ausgaben.'
			},
			{
				icon: 'repeats',
				en: 'Expenses that repeat, like rent: choose “Every month” and they’re added on their dates.',
				de: 'Wiederkehrende Ausgaben, etwa die Miete: „Jeden Monat“ wählen, und sie kommen an ihren Tagen dazu.'
			},
			{
				icon: 'phone',
				en: 'No connection? Expenses you add wait on your phone and are sent once you’re back online.',
				de: 'Keine Verbindung? Neue Ausgaben warten auf deinem Handy und werden gesendet, sobald du wieder online bist.'
			},
			{
				icon: 'notifications',
				en: 'Notifications: turn them on in your profile to hear when someone adds an expense.',
				de: 'Benachrichtigungen: schalte sie in deinem Profil ein, um zu erfahren, wenn jemand eine Ausgabe hinzufügt.'
			},
			{
				icon: 'balances',
				en: 'Expenses in another currency: typed in yen or dollars, converted at the day’s rate.',
				de: 'Ausgaben in anderen Währungen: in Yen oder Dollar eingegeben, zum Tageskurs umgerechnet.'
			},
			{
				icon: 'sparkles',
				en: 'What’s new: this page, to see what changed.',
				de: 'Neuigkeiten: diese Seite, um zu sehen, was sich geändert hat.'
			}
		]
	},
	{
		version: '0.13.0',
		date: '2026-10-25',
		items: [
			{
				icon: 'insights',
				en: 'Insights for every group: charts over time, categories, budgets, highlights and a recap after a trip — for any year, month or day.',
				de: 'Insights für jede Gruppe: Diagramme über die Zeit, Kategorien, Budgets, Highlights und ein Rückblick nach einer Reise – für jedes Jahr, jeden Monat oder Tag.'
			},
			{
				icon: 'search',
				en: 'Search expenses, add notes to them, and see who changed what in the group’s activity.',
				de: 'Ausgaben durchsuchen, Notizen hinzufügen und in der Aktivität sehen, wer was geändert hat.'
			},
			{
				icon: 'check',
				en: 'Quicker for two: one tap for who paid and how it’s split.',
				de: 'Schneller zu zweit: ein Tipp für wer bezahlt hat und wie geteilt wird.'
			},
			{
				icon: 'payment',
				en: 'Settling up: add how to pay you, and remind people who owe you.',
				de: 'Ausgleichen: hinterlege, wie man dich bezahlt, und erinnere Leute, die dir etwas schulden.'
			},
			{
				icon: 'identity',
				en: 'Choose your avatar, copy links with one tap, and settled groups fold away.',
				de: 'Wähle deinen Avatar, kopiere Links mit einem Tipp, und ausgeglichene Gruppen werden eingeklappt.'
			},
			{
				icon: 'fast',
				en: 'Faster pages, especially in big groups.',
				de: 'Schnellere Seiten, besonders in großen Gruppen.'
			}
		]
	},
	{
		version: '0.12.0',
		date: '2026-10-24',
		items: [
			{
				icon: 'palette',
				en: 'Nine nature themes, from Forest to Aurora, each in light and dark.',
				de: 'Neun Natur-Themes, von Wald bis Polarlicht, jeweils hell und dunkel.'
			},
			{
				icon: 'balances',
				en: 'See who owes you and whom you owe, by person across all your groups.',
				de: 'Sieh, wer dir etwas schuldet und wem du etwas schuldest, pro Person über alle Gruppen.'
			},
			{
				icon: 'identity',
				en: 'Everything about you in one place: profile, settings, devices and recovery.',
				de: 'Alles über dich an einem Ort: Profil, Einstellungen, Geräte und Wiederherstellung.'
			}
		]
	},
	{
		version: '0.11.0',
		date: '2026-10-24',
		items: [
			{
				icon: 'previous',
				en: 'Undo right after deleting an expense or payment.',
				de: 'Rückgängig machen direkt nach dem Löschen einer Ausgabe oder Zahlung.'
			},
			{
				icon: 'export',
				en: 'Export a group as a spreadsheet (CSV).',
				de: 'Eine Gruppe als Tabelle (CSV) exportieren.'
			},
			{
				icon: 'accessible',
				en: 'Easier to use with a screen reader, and better contrast.',
				de: 'Besser mit Screenreader nutzbar, und mehr Kontrast.'
			}
		]
	},
	{
		version: '0.10.0',
		date: '2026-10-23',
		items: [
			{
				icon: 'language',
				en: 'The app in English or German, with your settings on all your devices.',
				de: 'Die App auf Deutsch oder Englisch, mit deinen Einstellungen auf allen Geräten.'
			},
			{
				icon: 'delete',
				en: 'Delete a group (restorable for 30 days) or your own data.',
				de: 'Eine Gruppe löschen (30 Tage wiederherstellbar) oder deine eigenen Daten.'
			},
			{
				icon: 'expense',
				en: 'Each expense shows what it means for you.',
				de: 'Jede Ausgabe zeigt, was sie für dich bedeutet.'
			}
		]
	},
	{
		version: '0.9.0',
		date: '2026-10-22',
		items: [
			{
				icon: 'kindFriends',
				en: 'The beginning: groups without signing up, expenses split equally or any way you like, categories, settling up, passkeys, an installable app, and importing from Splitwise.',
				de: 'Der Anfang: Gruppen ohne Anmeldung, Ausgaben gleich oder beliebig aufgeteilt, Kategorien, Ausgleichen, Passkeys, eine installierbare App und Import aus Splitwise.'
			}
		]
	}
];
