document.addEventListener('DOMContentLoaded', () => {

  const cards = [
    // ------------------------- MUSIK
    {
      category: "Musik",
      emoji: "🎵",
      lernziel: "Musik als Kunstform",
      subtitle: "Grundlagen",
      back: `<ul>
        <li>Eigenständige Kunstform: Ausdruck von Kreativität, Kultur, Identität</li>
        <li>Arbeitet mit Klängen, Rhythmen, Harmonien</li>
        <li>Zeitlich gebunden, lebt im Moment des Hörens</li>
        <li>Spannungsfeld zwischen Struktur (Komposition) & Interpretation (Aufführung)</li>
      </ul>`
    },
    {
      category: "Musik",
      emoji: "🎵",
      lernziel: "Musikrichtungen und ihre Merkmale",
      subtitle: "Genres",
      back: `<ul>
        <li>Klassik: komplex, orchestrale Instrumente, formal</li>
        <li>Pop: eingängig, einfache Strukturen, medienorientiert</li>
        <li>Rock: gitarrenorientiert, energiegeladen, kritisch</li>
        <li>Jazz: improvisiert, Swing-Rhythmus, komplexe Harmonien</li>
        <li>Hip-Hop: Rap, Beats, Rhythmik, Ausdruck von Identität</li>
        <li>Elektronische Musik: synthetische Klänge, Sounddesign, Clubkultur</li>
      </ul>`
    },
    {
      category: "Musik",
      emoji: "🎵",
      lernziel: "Wirkung von Musik auf Stimmung und Emotionen",
      subtitle: "Effekte",
      back: `<ul>
        <li>Kann Emotionen auslösen: Freude, Trauer, Spannung, Entspannung</li>
        <li>Aktiviert Hirnregionen für Belohnung und Emotion</li>
        <li>Tempo, Tonart und Dynamik beeinflussen Stimmung</li>
      </ul>`
    },

    // ------------------------- MALEREI
    {
      category: "Malerei",
      emoji: "🖌️",
      lernziel: "Kunstgattungen & Stilepochen",
      subtitle: "Stile & Epochen",
      back: `<ul>
        <li>Malerei: Höhlenmalerei → Pop-Art</li>
        <li>Gotik: religiös-symbolisch, kaum Perspektive</li>
        <li>Renaissance: Antike, Perspektive, Harmonie</li>
        <li>Barock: Bewegung, Licht, Dramatik</li>
        <li>Impressionismus: Licht, Atmosphäre</li>
        <li>Expressionismus: starke Farben, subjektive Gefühle</li>
        <li>Moderne/Abstraktion: Formen & Farben ohne Gegenständlichkeit</li>
      </ul>`
    },
    {
      category: "Malerei",
      emoji: "🖌️",
      lernziel: "Funktionen der Malerei",
      subtitle: "Aufgaben & Wirkung",
      back: `<ul>
        <li>Spiegelt Kultur, Religion & Zeitgeist</li>
        <li>Dokumentation, Erinnerung, Kritik, Verschönerung</li>
        <li>Moderne Kunst: Kommunikation gesellschaftlicher Themen & Reflexion</li>
      </ul>`
    },

    // ------------------------- FOTOGRAFIE
    {
      category: "Fotografie",
      emoji: "📷",
      lernziel: "Funktionen der Fotografie",
      subtitle: "Einsatzbereiche",
      back: `<ul>
        <li>Dokumentation: Realität, Geschichte</li>
        <li>Journalismus: informieren, berichten</li>
        <li>Werbung: Emotionen, Kaufimpulse</li>
        <li>Kunstfotografie: Ideen & Emotionen ausdrücken</li>
      </ul>`
    },
    {
      category: "Fotografie",
      emoji: "📷",
      lernziel: "Entwicklungen der Fotografie",
      subtitle: "Historisch & digital",
      back: `<ul>
        <li>19. Jh: Daguerreotypie → analoge Kamera → digital</li>
        <li>Heute: Smartphone & Social Media</li>
        <li>Funktionen: Erinnerung, Dokumentation, Gestaltung</li>
      </ul>`
    },

    // ------------------------- DARSTELLENDE KUNST - Schauspiel
    {
      category: "Darstellende Kunst - Schauspiel",
      emoji: "🎭",
      lernziel: "Formen des Schauspiels",
      subtitle: "Gattungen",
      back: `<ul>
        <li>Theater: live, Drama, Komödie, Tragödie</li>
        <li>Oper/Operette: Schauspiel + Musik + Gesang</li>
        <li>Musical: Tanz, Gesang, Theater</li>
        <li>Film: Kamera, Schnitt, Ton, visuelle & akustische Wirkung</li>
      </ul>`
    },
    {
      category: "Darstellende Kunst - Schauspiel",
      emoji: "🎭",
      lernziel: "Gesellschaftliche Funktionen",
      subtitle: "Reflexion & Kritik",
      back: `<ul>
        <li>Spiegel der Gesellschaft, Reflexion, Kritik</li>
        <li>Antike: moralische Bildung</li>
        <li>Neuzeit: politisches Werkzeug (Brecht)</li>
        <li>Heute: Gleichberechtigung, Umwelt, Migration, soziale Gerechtigkeit</li>
      </ul>`
    },

    // ------------------------- DARSTELLENDE KUNST - Tanz
    {
      category: "Darstellende Kunst - Tanz",
      emoji: "💃",
      lernziel: "Tanzformen",
      subtitle: "Stile & Techniken",
      back: `<ul>
        <li>Klassisches Ballett: Technik, Eleganz</li>
        <li>Modern Dance: Bodenarbeit, Emotion</li>
        <li>Zeitgenössischer Tanz: Improvisation, Stil-Mix</li>
        <li>Traditionelle Tänze: kulturelle Identität, Gemeinschaft</li>
        <li>Street Dance / Hip-Hop: Rhythmus & Selbstausdruck</li>
      </ul>`
    },
    {
      category: "Darstellende Kunst - Tanz",
      emoji: "💃",
      lernziel: "Bedeutung des Tanzes",
      subtitle: "Kulturelle & ästhetische Aspekte",
      back: `<ul>
        <li>Verbindung von Musik, Bewegung & Raum</li>
        <li>Individuelle Identität & Ausdruck</li>
        <li>Thematisiert Freiheit, Gemeinschaft, Macht</li>
        <li>Ästhetische Kunstform & soziales Statement</li>
      </ul>`
    },

    // ------------------------- DARSTELLENDE KUNST - Medienkunst
    {
      category: "Darstellende Kunst - Medienkunst",
      emoji: "🎬",
      lernziel: "Entwicklung Film & Medien",
      subtitle: "Historie & Technik",
      back: `<ul>
        <li>Stummfilm → Tonfilm → Farbfilm → Hollywood → Digitalisierung & Streaming</li>
        <li>Integration: Video, Animation, VR, interaktive Installationen</li>
      </ul>`
    },
    {
      category: "Darstellende Kunst - Medienkunst",
      emoji: "🎬",
      lernziel: "Chancen & Risiken",
      subtitle: "Gesellschaftliche Auswirkungen",
      back: `<ul>
        <li>Chancen: Demokratisierung, globale Reichweite, neue Ausdrucksformen</li>
        <li>Risiken: Kommerzialisierung, Verlust traditioneller Kultur, Informationsflut</li>
      </ul>`
    },

    // ------------------------- KUNSTBETRACHTUNG - MALEREI
    {
      category: "Kunstbetrachtung - Malerei",
      emoji: "🖼️",
      lernziel: "Malerei beschreiben & analysieren",
      subtitle: "Beschreibung & Analyse",
      back: `<ul>
        <li>Kunstbetrachtung: genaue Beobachtung eines Werkes</li>
        <li>Sichtbare Elemente: Motiv, Farbe, Licht, Perspektive, Komposition, Material</li>
        <li>Schärft Blick für Aufbau & Wirkung</li>
      </ul>`
    },
    {
      category: "Kunstbetrachtung - Malerei",
      emoji: "🖼️",
      lernziel: "Malerei interpretieren",
      subtitle: "Wirkung & Interpretation",
      back: `<ul>
        <li>Kunstwerke sprechen visuell, emotional, erzählerisch & individuell an</li>
        <li>Vier-Augen-Modell:
          <ul>
            <li><strong>Form-Auge:</strong> Wahrnehmung von Farbe, Form, Struktur</li>
            <li><strong>Erzähl-Auge:</strong> Beobachtung der Geschichte</li>
            <li><strong>Gefühls-Auge:</strong> Wirkung auf Emotionen</li>
            <li><strong>Ich-Auge:</strong> Handschrift & Intention des Künstlers</li>
          </ul>
        </li>
        <li>Verbindung von Analyse & persönlicher Deutung</li>
      </ul>`
    },

    // ------------------------- KUNSTBETRACHTUNG - FOTOGRAFIE
    {
      category: "Kunstbetrachtung - Fotografie",
      emoji: "📸",
      lernziel: "Fotografie beschreiben",
      subtitle: "Bildgestaltung analysieren",
      back: `<ul>
        <li>Analyse von Bildausschnitt, Perspektive, Licht, Farbe, Schärfe</li>
        <li>Gestaltungsmittel: Goldener Schnitt, Linienführung, Kontraste, Tiefenschärfe, Rahmung</li>
        <li>Gestaltungsmittel lenken Blick & erzeugen Spannung</li>
      </ul>`
    },
    {
      category: "Kunstbetrachtung - Fotografie",
      emoji: "📸",
      lernziel: "Fotografien deuten",
      subtitle: "Analyse & Deutung",
      back: `<ul>
        <li>Dokumentiert oder verändert Realität</li>
        <li>Bewusstes Sehen für technische & emotionale Aspekte</li>
        <li>Verbindung von Beobachtung, Analyse & Interpretation</li>
      </ul>`
    }
  ];

  const grid = document.getElementById('cardGrid');

  // Create cards
  cards.forEach((c) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'card';
    wrapper.setAttribute('role','button');
    wrapper.setAttribute('tabindex','0');
    wrapper.setAttribute('aria-expanded','false');

    const inner = document.createElement('div');
    inner.className = 'card-inner';

    const front = document.createElement('div');
    front.className = 'card-front';
    front.innerHTML = `
      <div class="card-head">
        <div class="icon" style="background:${accentColorFor(c.category)}">${c.emoji}</div>
        <div>
          <h3>${c.lernziel}</h3>
          ${c.subtitle ? `<p class="card-subtitle">${c.subtitle}</p>` : ''}
        </div>
      </div>
      <p class="card-category">${c.category}</p>
    `;

    const back = document.createElement('div');
    back.className = 'card-back';
    back.innerHTML = `<div>${c.back}</div>`;

    inner.appendChild(front);
    inner.appendChild(back);
    wrapper.appendChild(inner);
    grid.appendChild(wrapper);

    function toggleFlip(){
      wrapper.classList.toggle('flip');
      wrapper.setAttribute('aria-expanded', wrapper.classList.contains('flip'));
    }

    wrapper.addEventListener('click', toggleFlip);
    wrapper.addEventListener('keydown', (e) => {
      if(e.key === 'Enter' || e.key === ' '){
        e.preventDefault();
        toggleFlip();
      }
    });
  });

    // Dark mode toggle
  const darkToggle = document.getElementById('darkModeToggle');
  if (darkToggle) {
    darkToggle.addEventListener('click', () => {
      document.documentElement.classList.toggle('dark');
      const isDark = document.documentElement.classList.contains('dark');
      darkToggle.setAttribute('aria-pressed', String(isDark));
      darkToggle.textContent = isDark ? '☀️' : '🌙';
    });
  }

  // helpers
  function accentColorFor(cat){
    const map = {
      'Musik':'#FF6B6B',
      'Malerei':'#4a90e2',
      'Fotografie':'#7ED321',
      'Darstellende Kunst - Schauspiel':'#F5A623',
      'Darstellende Kunst - Tanz':'#F5A623',
      'Darstellende Kunst - Medienkunst':'#F5A623',
      'Kunstbetrachtung':'#50E3C2'
    };
    return map[cat] || '#999';
  }

});