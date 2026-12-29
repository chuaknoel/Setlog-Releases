"use strict";
const product="Setlog";
const images=["entry", "backup", "preview"];
const copy={
  "ko": [
    [
      "언어",
      "브라우저 언어",
      "앱 소개",
      "릴리스 노트",
      "정식 릴리스",
      "1.1과 별도로 설치되며 기록은 자동 이전되지 않아요. 기존 앱과 데이터를 지우지 마세요. 실기기 검증은 진행 전이며 자동 오류 전송은 꺼져 있어요.",
      "기록 화면 예시",
      "기기에 저장",
      "한국어 예시 화면",
      "웹 장부 체험",
      "브라우저에만 저장하는 샘플입니다. 실제 개인정보를 입력하지 마세요."
    ],
    [
      "지난 세트를 보며 오늘 운동을 기록해요",
      "운동 이름이 낯설면 기구나 동작으로 찾아보세요. 121개 운동 중 하나를 골라 지난 기록과 달라진 부분만 입력하면 돼요.",
      "세트 입력",
      "백업",
      "복원 미리보기",
      "하루 한 종목당 최대 5세트. 플랭크는 분과 초로 기록해요.",
      "기기를 바꾸기 전에 백업을 내보내세요. 큰 기록은 여러 파일로 나뉘어요.",
      "같은 날짜에 이미 있는 운동은 건너뛰어요. 추가할 기록을 확인한 뒤 복원하세요."
    ]
  ],
  "en": [
    [
      "Language",
      "Browser language",
      "Read the overview",
      "Release notes",
      "Official release",
      "Installs alongside 1.1. Records do not transfer automatically. Keep the old app and its data. Device testing is pending. Automatic error reporting is off.",
      "Screen previews",
      "Stored on your device",
      "Screenshots in Korean",
      "Try the web ledger",
      "Sample data stays in this browser. Do not enter personal information."
    ],
    [
      "Start with your last set",
      "Find one of 121 exercises by movement or equipment. See your last session and change only what’s different today.",
      "Log a set",
      "Back up",
      "Review imports",
      "Save up to five sets per exercise each day. Use minutes and seconds for planks.",
      "Export before changing phones. Large histories are split into multiple files.",
      "Preview the import. Exercises already logged for the same day are skipped."
    ]
  ],
  "ja": [
    [
      "言語",
      "ブラウザの言語",
      "アプリの紹介",
      "リリースノート",
      "正式リリース",
      "1.1 とは別にインストールされ、記録は自動で移行されません。旧アプリやデータを消さないでください。実機での検証はこれからです。エラーの自動送信は無効です。",
      "画面例",
      "端末に保存",
      "韓国語版の画面例",
      "ウェブ版を試す",
      "サンプルはこのブラウザにのみ保存されます。個人情報は入力しないでください。"
    ],
    [
      "前回の記録を見ながら、今日のセットを入力",
      "器具や動きから121種目を検索できます。前回と違うところだけを入力しましょう。",
      "セット入力",
      "バックアップ",
      "復元の確認",
      "1種目につき1日5セットまで。プランクは分と秒で記録します。",
      "機種変更の前に書き出しましょう。記録が多いときは複数のファイルに分かれます。",
      "同じ日に記録済みの種目はスキップします。追加内容を確認してから復元できます。"
    ]
  ],
  "fr": [
    [
      "Langue",
      "Langue du navigateur",
      "Présentation",
      "Notes de version",
      "Version officielle",
      "Cette version s’installe à côté de la 1.1. Les données ne sont pas transférées automatiquement. Conservez l’ancienne application et ses données. Tests sur appareil à venir. L’envoi automatique des erreurs est désactivé.",
      "Aperçu des écrans",
      "Stockage sur l’appareil",
      "Captures en coréen",
      "Essayer le carnet web",
      "Les données de démonstration restent dans le navigateur. Ne saisissez aucune donnée personnelle."
    ],
    [
      "Repartez de votre dernière série",
      "Retrouvez un exercice parmi 121 par mouvement ou par matériel. Comparez avec votre dernière séance et modifiez seulement ce qui change.",
      "Séries",
      "Sauvegarde",
      "Aperçu",
      "Jusqu’à cinq séries par exercice et par jour. Pour la planche, indiquez les minutes et les secondes.",
      "Exportez avant de changer de téléphone. Les historiques volumineux sont répartis sur plusieurs fichiers.",
      "Vérifiez les ajouts avant de restaurer. Les exercices déjà enregistrés le même jour sont ignorés."
    ]
  ],
  "de": [
    [
      "Sprache",
      "Browsersprache",
      "Zur App",
      "Versionshinweise",
      "Offizielle Version",
      "Diese Version wird neben 1.1 installiert. Daten werden nicht automatisch übernommen. Behalte die alte App und ihre Daten. Gerätetests stehen noch aus. Die automatische Fehlerübermittlung ist deaktiviert.",
      "Bildschirmvorschau",
      "Auf dem Gerät gespeichert",
      "Beispiele auf Koreanisch",
      "Webversion testen",
      "Die Beispieldaten bleiben in diesem Browser. Bitte keine persönlichen Daten eingeben."
    ],
    [
      "Mit dem letzten Satz weitertrainieren",
      "Finde eine von 121 Übungen über das Gerät oder die Bewegung. Sieh dir das letzte Training an und ändere nur, was heute anders ist.",
      "Sätze",
      "Sicherung",
      "Vorschau",
      "Bis zu fünf Sätze pro Übung und Tag. Beim Unterarmstütz zählen Minuten und Sekunden.",
      "Exportiere die Daten vor dem Gerätewechsel. Große Sicherungen werden auf mehrere Dateien verteilt.",
      "Prüfe die Vorschau. Übungen, die für denselben Tag schon vorliegen, werden übersprungen."
    ]
  ]
};
const releaseNotes={
  "ko": [
    "기존 GitHub 배포판을 사용 중이라면 앱을 삭제하지 말고 새 APK로 업데이트하세요. 앱 서명은 그대로 유지했습니다.",
    "## 달라진 점",
    "- 지난 운동을 고치면서 세트를 추가하면 그날에 저장합니다. 같은 운동은 하루에 최대 5세트까지 기록할 수 있습니다.",
    "- 운동 이름의 띄어쓰기와 표기가 달라도 더 쉽게 찾을 수 있습니다.",
    "- 쉼표와 마침표를 언어에 맞게 읽습니다. 중량이 모호하거나 500kg을 넘을 때, 횟수가 300회를 넘을 때 저장 전에 다시 확인합니다. 초 단위 운동에는 횟수 경고가 없습니다.",
    "## 기록과 백업",
    "기록은 기기에 저장합니다. 휴대폰을 바꾸기 전에 완료한 세트를 내보내세요. 백업은 암호화되지 않습니다. 개인 공간에 보관하고, 파일이 여러 개면 모든 파일을 하나씩 복원하세요. 파일당 최대 크기는 4 MiB입니다. 같은 날짜에 같은 운동이 이미 있으면 해당 운동은 건너뜁니다.",
    "## 언어와 오류 보고",
    "휴대폰의 선호 언어 중 지원하는 첫 번째 언어를 사용합니다. 지원하는 언어가 없으면 영어로 표시합니다. 앱에서 위 다섯 언어 중 하나를 선택하거나 자동 설정으로 돌아갈 수 있습니다.",
    "이번 버전은 오류 보고를 자동으로 전송하지 않습니다.",
    "## 실기기 확인 예정",
    "자정을 넘긴 기록 편집, 휴대폰 키보드의 소수점 입력, 여러 파일 저장 중 취소와 재시도를 확인합니다."
  ],
  "en": [
    "If you installed the previous GitHub build, update it with the new APK without uninstalling the app. The signing certificate is unchanged.",
    "## What changed",
    "- Adding a set while editing an earlier workout now saves it to that date. The limit is five sets per exercise per day.",
    "- Search recognizes more spellings and spacing variations in exercise names.",
    "- The app reads commas and periods according to your language. It asks you to confirm ambiguous weights, weights over 500 kg or counts over 300 reps. Timed exercises skip the rep warning.",
    "## Your records and backups",
    "Records stay on your phone. Export completed sets before switching phones. Backups are unencrypted. Keep them private. Each file holds up to 4 MiB. If there are several parts, restore each file separately. If the exercise already has a record for that date, the import skips that exercise.",
    "## Language and error reporting",
    "The app uses the first supported language in your phone’s preferences and falls back to English if none match. You can select any of the five languages above in the app or switch back to automatic selection.",
    "This release does not send automatic error reports.",
    "## Still to test on a phone",
    "Editing across midnight, entering decimals on the phone keyboard and retrying a multi-file export after canceling."
  ],
  "ja": [
    "GitHub で配布した前のバージョンをお使いの場合、アプリを削除せずに新しい APK で更新してください。署名証明書は同じです。",
    "## 主な変更点",
    "- 過去のトレーニングを編集してセットを追加すると、その日付で保存されます。1種目につき1日5セットまで記録できます。",
    "- 種目名の表記やスペースの違いに対応し、検索しやすくなりました。",
    "- 言語に合わせて小数点と桁区切りを判別します。重量の読み方が複数ある場合や、500 kgまたは300回を超える場合は保存前に確認します。時間で記録する種目には回数の警告は出ません。",
    "## 記録とバックアップ",
    "記録は端末に保存されます。機種変更の前に完了したセットを書き出してください。バックアップは暗号化されません。 他の人がアクセスできない場所に保管してください。1ファイルの上限は4 MiBです。分割された場合は、すべてのファイルを1つずつ復元してください。同じ日付に同じ種目の記録があれば、その種目はスキップされます。",
    "## 言語とエラー報告",
    "端末の優先言語のうち、最も優先順位の高い対応言語を使います。対応言語がなければ英語で表示します。アプリ内で上記の5言語から選べます。自動設定にも戻せます。",
    "このバージョンでは、エラー報告を自動送信しません。",
    "## 今後の実機テスト",
    "日付をまたぐ編集、端末のキーボードでの小数入力、分割保存を中止した後の再試行を確認します。"
  ],
  "fr": [
    "Si vous utilisez la version précédente publiée sur GitHub, installez le nouvel APK sans désinstaller l’application. Le certificat de signature reste le même.",
    "## Nouveautés",
    "- Lorsque vous modifiez une ancienne séance, les séries ajoutées gardent la date de cette séance. La limite est de cinq séries par exercice et par jour.",
    "- La recherche accepte davantage de variantes orthographiques et d’espacements dans les noms d’exercices.",
    "- Les points et les virgules sont interprétés selon la langue sélectionnée. Une confirmation est demandée si le poids est ambigu, dépasse 500 kg ou si le nombre de répétitions dépasse 300. Cette dernière alerte ne concerne pas les exercices chronométrés.",
    "## Données et sauvegardes",
    "Les données restent sur le téléphone. Exportez vos séries terminées avant de changer d’appareil. Les sauvegardes ne sont pas chiffrées. Conservez-les dans un espace privé. Chaque fichier est limité à 4 Mio. Si la sauvegarde est fractionnée, restaurez tous les fichiers un par un. L’importation ignore un exercice déjà enregistré à la même date.",
    "## Langue et rapports d’erreurs",
    "L’application choisit la première langue prise en charge dans les préférences du téléphone. À défaut, elle utilise l’anglais. Vous pouvez choisir l’une des cinq langues ci-dessus dans l’application ou rétablir la sélection automatique.",
    "Cette version n’envoie aucun rapport d’erreur automatique.",
    "## Tests à réaliser sur téléphone",
    "Vérifier la modification d’une séance à minuit, la saisie de décimales sur le clavier du téléphone et la reprise de l’export en plusieurs fichiers après annulation."
  ],
  "de": [
    "Wenn du die vorherige GitHub-Version nutzt, installiere die neue APK als Update, ohne die App zu deinstallieren. Das Signaturzertifikat bleibt gleich.",
    "## Änderungen",
    "- Ergänzt du einen Satz in einem früheren Training, wird er für den damaligen Tag gespeichert. Pro Übung und Tag kannst du bis zu fünf Sätze erfassen.",
    "- Die Suche erkennt mehr Schreibweisen von Übungsnamen, auch bei abweichenden Leerzeichen.",
    "- Die App berücksichtigt bei Komma und Punkt die gewählte Sprache. Bei mehrdeutigen Gewichten, über 500 kg oder mehr als 300 Wiederholungen fragt sie vor dem Speichern nach. Bei Übungen mit Zeitangabe entfällt die Warnung für Wiederholungen.",
    "## Daten und Sicherungen",
    "Deine Einträge bleiben auf dem Gerät. Exportiere abgeschlossene Sätze vor einem Gerätewechsel. Sicherungsdateien sind unverschlüsselt. Bewahre sie geschützt auf. Jede Datei ist höchstens 4 MiB groß. Stelle bei mehreren Teilen jede Datei einzeln wieder her. Ist eine Übung für diesen Tag bereits erfasst, überspringt der Import diese Übung.",
    "## Sprache und Fehlerberichte",
    "Die App verwendet die erste unterstützte Sprache in der Sprachliste deines Smartphones. Gibt es keine Übereinstimmung, erscheint die Oberfläche auf Englisch. In der App kannst du eine der fünf oben genannten Sprachen wählen oder zur automatischen Auswahl zurückkehren.",
    "Diese Version sendet keine automatischen Fehlerberichte.",
    "## Noch auf dem Smartphone zu prüfen",
    "Training über Mitternacht bearbeiten, Dezimalzahlen mit der Bildschirmtastatur eingeben und den Export mehrerer Dateien nach einem Abbruch wiederholen."
  ]
};
const credits={
  "ko": [
    "별도 라이선스가 있는 그림과 소프트웨어에는 해당 라이선스가 적용됩니다.",
    "외부 자료와 라이선스",
    "일부 운동 그림은 {art}의 원본을 바탕으로 색상, 선과 여백을 조정했습니다. 수정한 그림에도 {cc}를 적용합니다."
  ],
  "en": [
    "Third-party artwork and software remain under their respective licenses.",
    "Third-party notices",
    "Some exercise illustrations are adapted from {art}, with changes to colors, linework and spacing. The adaptations are licensed under {cc}."
  ],
  "ja": [
    "第三者の画像やソフトウェアには、それぞれのライセンスが適用されます。",
    "第三者の著作物とライセンス",
    "一部の運動イラストは {art} の原図をもとに色、線、余白を調整しました。変更したイラストにも {cc} が適用されます。"
  ],
  "fr": [
    "Les illustrations et logiciels tiers restent soumis à leurs licences respectives.",
    "Licences des tiers",
    "Certaines illustrations d’exercices sont adaptées des œuvres de {art}. Les couleurs, les traits et les marges ont été ajustés. Les adaptations sont diffusées sous licence {cc}."
  ],
  "de": [
    "Für Bilder und Software Dritter gelten die jeweiligen Lizenzen.",
    "Lizenzhinweise zu Drittinhalten",
    "Einige Übungsbilder basieren auf Werken von {art}. Farben, Linien und Abstände wurden angepasst. Auch die Bearbeitungen stehen unter {cc}."
  ]
};
const key=product.toLowerCase()+'.pages.language';
const langNames={ko:'한국어',en:'English',ja:'日本語',fr:'Français',de:'Deutsch'};
const get=id=>document.getElementById(id);
const supported=v=>Object.hasOwn(langNames,v);
const stored=()=>{try{return localStorage.getItem(key)}catch{return null}};
const preference=()=>[...(navigator.languages||[]),navigator.language].map(x=>String(x).toLowerCase().split(/[-_]/)[0]).find(supported)||'en';
const links='https://github.com/chuaknoel/Setlog-Releases/blob/main/';
const picker=get('language');
let mode=stored(), index=0;
const tabs=[...get('tabs').querySelectorAll('button')];
function render(){
 const locale=supported(mode)?mode:preference(), [ui,app]=copy[locale];
 document.documentElement.lang=locale;
 document.title=product+' | '+app[0];
 picker.setAttribute('aria-label',ui[0]);
 picker.replaceChildren(...Object.entries({auto:ui[1],...langNames}).map(([k,v])=>new Option(v,k)));
 picker.value=supported(mode)?mode:'auto';
 get('apk').textContent={"ko": "APK 다운로드", "en": "Download APK", "ja": "APK をダウンロード", "fr": "Télécharger l’APK", "de": "APK herunterladen"}[locale];
 get('title').textContent=app[0]; get('lead').textContent=app[1];
 get('overview').textContent=ui[2]; get('overview').href=links+(locale==='ko'?'README.md':'README.'+locale+'.md');
 get('notes').textContent=ui[3]; get('note-title').textContent=ui[3];
 get('body').replaceChildren(...releaseNotes[locale].map(line=>{
   const node=document.createElement(line.startsWith('## ')?'h3':'p');
   node.textContent=line.replace(/^## /,'').replace(/^- /,'• ');return node;
 }));
 get('stage').textContent=ui[4]; get('status').textContent=ui[5];
 const [terms,label,adaptation]=credits[locale];
 get('license').textContent=terms;
 get('thirdparty').textContent=label;
 const artists=get('artists');
 const [art,cc]=artists.querySelectorAll('a');
 const [before,middle,after]=adaptation.split(/\{art\}|\{cc\}/);
 artists.replaceChildren(before,art,middle,cc,after);
 get('tabs').setAttribute('aria-label',ui[6]); get('device').textContent=ui[7];
 get('sample').textContent=ui[8];
 if(get('demo')){get('demo').textContent=ui[9];get('local').textContent=ui[10]}
 tabs.forEach((b,i)=>{b.textContent=app[2+i];b.setAttribute('aria-pressed',String(index===i))});
 const screen=get('screen'); screen.src='./images/'+images[index]+'.png';screen.alt=app[2+index]+' · '+ui[8];
 get('caption').textContent=app[5+index];
}
picker.addEventListener('change',()=>{
 mode=picker.value;
 try{if(supported(mode))localStorage.setItem(key,mode);else localStorage.removeItem(key)}catch{}
 render();
});
tabs.forEach((button,i)=>button.addEventListener('click',()=>{index=i;render()}));
window.addEventListener('languagechange',()=>{if(!supported(mode))render()});
window.addEventListener('pageshow',e=>{if(e.persisted){mode=stored();render()}});
window.addEventListener('storage',e=>{if(e.key===key||e.key===null){mode=stored();render()}});
render();
