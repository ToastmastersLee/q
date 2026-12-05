(function(){
const texts={
en:['Meeting room','Width','Depth','Height','Apply','Open 3D','Door side','Right','Left','Device names','Theme','Overview','Top','Front','Audience','Export PNG','From 2D','Drag the laptop and S350 on the table.','Invalid room dimensions: width 4–20 m, depth 5–30 m, height 2.4–4.5 m.','The table or devices do not fit. Restore dimensions or reposition devices first.','Invalid or unsupported 2D snapshot. Open 3D again from 2D.','Laptop','S350 speakerphone','IFP','Camera','Booking panel','Reference illustration; verify actual equipment and installation.','Language','Room dimensions','Meeting table','Controls','Independent 3D','Light','Dark'],
zh:['会议室','宽度','深度','高度','应用','打开 3D','门的位置','右侧','左侧','设备名称','主题','全景','俯视','前方','观众方向','导出 PNG','来自 2D','在桌面拖动笔记本和 S350。','房间尺寸无效：宽 4–20 米、深 5–30 米、高 2.4–4.5 米。','会议桌或设备无法放入，请恢复尺寸或先调整设备位置。','二维快照损坏或版本不支持，请从 2D 重新打开。','笔记本','S350 会议扬声麦克风','交互平板','摄像头','会议预约面板','示意配置；实际设备与安装请以项目为准。','语言','房间尺寸','会议桌','显示设置','独立 3D','明亮','深色'],
ko:['회의실','너비','깊이','높이','적용','3D 열기','문 위치','오른쪽','왼쪽','장치 이름','테마','전체','위에서','전면','후면','PNG 내보내기','2D에서 가져옴','테이블에서 노트북과 S350을 이동하세요.','방 크기 오류: 너비 4–20m, 깊이 5–30m, 높이 2.4–4.5m.','테이블이나 장치가 맞지 않습니다. 크기 또는 위치를 조정하세요.','2D 데이터가 손상되었거나 지원되지 않습니다.','노트북','S350 스피커폰','IFP','카메라','회의 예약 패널','참고용 구성입니다. 실제 설치를 확인하세요.','언어','방 크기','회의 테이블','표시 설정','독립 3D','밝게','어둡게'],
mn:['Хурлын өрөө','Өргөн','Гүн','Өндөр','Хэрэглэх','3D нээх','Хаалганы тал','Баруун','Зүүн','Төхөөрөмжийн нэр','Загвар','Ерөнхий','Дээрээс','Урд','Арын талаас','PNG татах','2D-ээс','Зөөврийн компьютер болон S350-г ширээн дээр чирнэ үү.','Өрөөний хэмжээ буруу: өргөн 4–20м, гүн 5–30м, өндөр 2.4–4.5м.','Ширээ эсвэл төхөөрөмж багтахгүй байна.','2D өгөгдөл буруу эсвэл дэмжигдэхгүй.','Зөөврийн компьютер','S350 чанга яригч','IFP','Камер','Захиалгын самбар','Жишиг зураг; бодит суурилуулалтыг шалгана уу.','Хэл','Өрөөний хэмжээ','Хурлын ширээ','Тохиргоо','Бие даасан 3D','Гэгээтэй','Харанхуй'],
ja:['会議室','幅','奥行き','高さ','適用','3D を開く','ドアの位置','右','左','機器名','テーマ','全体','上面','前方','後方','PNG 出力','2D から','ノート PC と S350 をテーブル上で移動できます。','部屋の寸法が無効です：幅 4–20m、奥行き 5–30m、高さ 2.4–4.5m。','テーブルまたは機器が収まりません。寸法か位置を調整してください。','2D データが無効か未対応です。','ノート PC','S350 スピーカーフォン','IFP','カメラ','会議予約パネル','参考構成です。実際の機器と設置をご確認ください。','言語','部屋の寸法','会議テーブル','表示設定','独立 3D','ライト','ダーク'],
es:['Sala de reuniones','Ancho','Fondo','Altura','Aplicar','Abrir 3D','Lado de puerta','Derecha','Izquierda','Nombres de equipos','Tema','Vista general','Superior','Frontal','Audiencia','Exportar PNG','Desde 2D','Arrastre el portátil y S350 sobre la mesa.','Dimensiones inválidas: ancho 4–20 m, fondo 5–30 m, altura 2,4–4,5 m.','La mesa o los equipos no caben; ajuste el tamaño o posición.','Datos 2D inválidos o incompatibles.','Portátil','Altavoz S350','IFP','Cámara','Panel de reservas','Configuración ilustrativa; verifique la instalación real.','Idioma','Dimensiones','Mesa de reuniones','Opciones','3D independiente','Claro','Oscuro'],
fr:['Salle de réunion','Largeur','Profondeur','Hauteur','Appliquer','Ouvrir 3D','Côté de porte','Droite','Gauche','Noms des appareils','Thème','Vue générale','Dessus','Avant','Public','Exporter PNG','Depuis la 2D','Déplacez le portable et le S350 sur la table.','Dimensions invalides : largeur 4–20 m, profondeur 5–30 m, hauteur 2,4–4,5 m.','La table ou les appareils ne tiennent pas ; ajustez les dimensions ou positions.','Données 2D invalides ou non prises en charge.','Ordinateur portable','Téléphone S350','IFP','Caméra','Panneau de réservation','Configuration indicative ; vérifiez le matériel et son installation.','Langue','Dimensions','Table de réunion','Affichage','3D indépendant','Clair','Sombre'],
ar:['غرفة الاجتماعات','العرض','العمق','الارتفاع','تطبيق','فتح 3D','جانب الباب','يمين','يسار','أسماء الأجهزة','السمة','نظرة عامة','من الأعلى','الأمام','الجمهور','تصدير PNG','من 2D','اسحب الحاسوب وS350 فوق الطاولة.','أبعاد غير صالحة: العرض 4–20 م والعمق 5–30 م والارتفاع 2.4–4.5 م.','الطاولة أو الأجهزة لا تتسع. عدّل الأبعاد أو المواقع.','بيانات 2D تالفة أو غير مدعومة.','حاسوب محمول','مكبر صوت S350','IFP','كاميرا','لوحة الحجز','تصور مرجعي؛ تحقق من الأجهزة والتركيب الفعلي.','اللغة','أبعاد الغرفة','طاولة الاجتماعات','العرض','3D مستقل','فاتح','داكن']};
const keys=['title','width','depth','height','apply','open3d','door','right','left','labels','theme','overview','top','front','audience','export','imported','drag','invalid','fit','snapshot','laptop','s350','ifp','camera','booking','note','language','dimensions','table','controls','independent','light','dark'];
const extra={en:['Room preset','Custom','Door count','1 door','2 doors','Dongle','Recalculate'],zh:['房间预设','自定义','门的数量','1 扇','2 扇','投屏器','重新计算'],ko:['방 사전 설정','사용자 지정','문 수','문 1개','문 2개','동글','다시 계산'],mn:['Өрөөний загвар','Өөрчлөх','Хаалганы тоо','1 хаалга','2 хаалга','Донгл','Дахин тооцоолох'],ja:['部屋のプリセット','カスタム','ドアの数','1 枚','2 枚','ドングル','再計算'],es:['Plantilla de sala','Personalizado','Número de puertas','1 puerta','2 puertas','Dongle','Recalcular'],fr:['Modèle de salle','Personnalisé','Nombre de portes','1 porte','2 portes','Dongle','Recalculer'],ar:['إعداد الغرفة','مخصص','عدد الأبواب','باب واحد','بابان','دونغل','إعادة الحساب']};
const extraKeys=['preset','custom','doorCount','oneDoor','twoDoors','dongle','recalculate'];
const presets={small:[5,6,2.8],medium:[6,8,2.8],standard:[8,10,2.8],large:[10,14,2.8]};
const uiExtra={en:{reset:'Reset',hideSidebar:'Hide sidebar',showSidebar:'Show sidebar'},zh:{reset:'重置',hideSidebar:'收起侧栏',showSidebar:'展开侧栏'},ko:{reset:'초기화',hideSidebar:'사이드바 숨기기',showSidebar:'사이드바 표시'},mn:{reset:'Дахин тохируулах',hideSidebar:'Хажуу самбар хаах',showSidebar:'Хажуу самбар нээх'},ja:{reset:'リセット',hideSidebar:'サイドバーを隠す',showSidebar:'サイドバーを表示'},es:{reset:'Restablecer',hideSidebar:'Ocultar panel',showSidebar:'Mostrar panel'},fr:{reset:'Réinitialiser',hideSidebar:'Masquer le panneau',showSidebar:'Afficher le panneau'},ar:{reset:'إعادة ضبط',hideSidebar:'إخفاء الشريط',showSidebar:'إظهار الشريط'}};
const penCopy={en:'IQ SmartPen quantity',zh:'IQ SmartPen 数量',ko:'IQ SmartPen 수량',mn:'IQ SmartPen тоо',ja:'IQ SmartPen の本数',es:'Cantidad de IQ SmartPen',fr:'Nombre de IQ SmartPen',ar:'عدد أقلام IQ SmartPen'};
const quantityCopy={en:'S350 quantity',zh:'S350 数量',ko:'S350 수량',mn:'S350 тоо',ja:'S350 の台数',es:'Cantidad de S350',fr:'Nombre de S350',ar:'عدد أجهزة S350'};
const editorCopy={en:['Display layout','Single screen','Two on front wall','Front and rear walls','Left and right walls','Devices','Select a device, then Ctrl + drag in the scene.','The two front screens do not fit this wall.'],zh:['屏幕布局','单屏','前墙双屏','前后墙双屏','左右墙双屏','设备列表','选择设备后，按住 Ctrl 并拖动鼠标调整位置。','前墙放不下两块屏幕，请扩大房间或选择其他布局。'],ko:['화면 배치','단일 화면','전면 두 화면','전면 및 후면','왼쪽 및 오른쪽','장치 목록','장치를 선택하고 Ctrl을 누른 채 드래그하세요.','전면 벽에 두 화면이 맞지 않습니다.'],mn:['Дэлгэцийн байрлал','Нэг дэлгэц','Урд хоёр дэлгэц','Урд ба хойд','Зүүн ба баруун','Төхөөрөмж','Төхөөрөмж сонгоод Ctrl дарж чирнэ үү.','Урд хананд хоёр дэлгэц багтахгүй.'],ja:['画面配置','1 画面','前壁に 2 画面','前後の壁','左右の壁','機器一覧','機器を選択し Ctrl を押しながらドラッグします。','前壁に 2 画面を設置できません。'],es:['Distribución de pantallas','Una pantalla','Dos en pared frontal','Pared frontal y trasera','Paredes izquierda y derecha','Dispositivos','Seleccione un dispositivo y arrastre con Ctrl.','Las dos pantallas no caben en la pared frontal.'],fr:['Disposition des écrans','Un écran','Deux à l’avant','Avant et arrière','Murs gauche et droit','Appareils','Sélectionnez un appareil puis faites glisser avec Ctrl.','Les deux écrans ne tiennent pas sur le mur avant.'],ar:['توزيع الشاشات','شاشة واحدة','شاشتان في الأمام','الأمام والخلف','الجدار الأيسر والأيمن','الأجهزة','اختر جهازاً ثم اسحب مع الضغط على Ctrl.','لا تتسع الجهة الأمامية للشاشتين.']};
const editorKeys=['displayLayout','singleScreen','frontScreens','frontRearScreens','sideScreens','devices','dragDevice','screenFit'];
const qualityKeys=['renderQuality','standardQuality','highQuality','highUnavailable'];
const qualityCopy={
 en:['Render quality','Standard','High fidelity','High fidelity is unavailable. Standard mode is active.'],
 zh:['渲染画质','标准','高保真','无法启用高保真，已恢复标准模式。'],
 ko:['렌더링 품질','표준','고품질','고품질 모드를 사용할 수 없어 표준 모드로 전환했습니다.'],
 mn:['Дүрслэлийн чанар','Стандарт','Өндөр чанар','Өндөр чанарын горим боломжгүй тул стандарт горимд шилжлээ.'],
 ja:['描画品質','標準','高品質','高品質モードを利用できないため、標準モードに戻しました。'],
 es:['Calidad de renderizado','Estándar','Alta fidelidad','La alta fidelidad no está disponible. Se ha activado el modo estándar.'],
 fr:['Qualité du rendu','Standard','Haute fidélité','La haute fidélité est indisponible. Le mode standard est actif.'],
 ar:['جودة العرض','قياسي','عالية الدقة','وضع الدقة العالية غير متاح. تم تفعيل الوضع القياسي.']
};
const langs=['en','zh','ko','mn','ja','es','fr','ar']; let lang=new URLSearchParams(location.search).get('lang')||'en'; if(!langs.includes(lang))lang='en';
const sidebarKeys=['setupTab','coverageTab','displayTab','tableSize','resetTable'];
const sidebarCopy = {
  en: ["Setup", "Coverage", "Display", "Table dimensions", "Reset tabletop devices"],
  zh: ["配置", "覆盖", "显示", "桌面尺寸", "复位桌面设备"],
  ko: ["설정", "커버리지", "표시", "탁자 크기", "탁자 위 장치 위치 초기화"],
  mn: ["Тохиргоо", "Хамрах хүрээ", "Харагдац", "Ширээний хэмжээ", "Ширээн дээрх төхөөрөмжийн байрлалыг сэргээх"],
  ja: ["構成", "カバー範囲", "表示", "テーブル寸法", "卓上機器の配置をリセット"],
  es: ["Ajustes", "Cobertura", "Vista", "Dimensiones de la mesa", "Restablecer equipos de mesa"],
  fr: ["Configuration", "Couverture", "Affichage", "Dimensions de la table", "Réinitialiser les appareils sur table"],
  ar: ["الإعداد", "التغطية", "العرض", "أبعاد الطاولة", "إعادة ضبط أجهزة الطاولة"],
};
const tableEndLabels={en:'From the end of the table',zh:'桌尾正视',ko:'테이블 끝에서 정면',mn:'Ширээний үзүүрээс урагш',ja:'テーブル端から正面',es:'Desde la cabecera',fr:'Depuis le bout de table',ar:'من طرف الطاولة'};
const windowViewLabels={
    en:['Window wall','Along the window wall'],zh:['窗景正视','窗柱斜视'],
    ko:['창 정면','창 기둥 사선 보기'],mn:['Цонхны урдаас','Цонхны баганын ташуу өнцөг'],
    ja:['窓の正面','窓柱の斜め方向'],es:['Ventanal de frente','Pilares en perspectiva'],
    fr:['Baie de face','Piliers en perspective'],ar:['واجهة النوافذ','منظر مائل لأعمدة النوافذ']
};
function t(k){if(k==='windowFront'||k==='windowOblique')return windowViewLabels[lang][k==='windowFront'?0:1];if(k==='tableEnd')return tableEndLabels[lang];if(sidebarKeys.includes(k))return sidebarCopy[lang][sidebarKeys.indexOf(k)];if(k==='camera')return 'CV810 Gen 2';let i=keys.indexOf(k);return i<0?((editorKeys.includes(k)?editorCopy[lang][editorKeys.indexOf(k)]:null)||(k==='s350Count'?quantityCopy[lang]:null)||(k==='penCount'?penCopy[lang]:null)||(k==='smartpen'?'IQ SmartPen':null)||(uiExtra[lang]||uiExtra.en)[k]||qualityCopy[lang][qualityKeys.indexOf(k)]||(extra[lang]||extra.en)[extraKeys.indexOf(k)]||k):(texts[lang]||texts.en)[i]||k} function setLang(l){lang=langs.includes(l)?l:'en'; document.documentElement.lang=lang; document.documentElement.dir=lang==='ar'?'rtl':'ltr'; document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t)); document.title=t('title'); const sel=document.querySelector('#language');if(sel)sel.value=lang;}
function roomTable(r){return FurnitureCatalog.roomTable(r)}
function resizeLayout(s, room) {
  const next = structuredClone(s);
  const old = roomTable(s.room), table = roomTable(room);
  next.room = room;
  if (s.devices.presenter) next.devices.presenter = MeetingPresenter.position(next, {
    x: s.devices.presenter.x * room.width / s.room.width,
    z: s.devices.presenter.z * room.depth / s.room.depth,
  });
  function scalePoint(value, oldCenter, oldSize, center, size) {
    const scaled = center + (value - oldCenter) * (size - .5) / (oldSize - .5);
    // Use the same physical stops as dragging. Scaling an exact tabletop edge can round past it.
    return Math.max(center - size / 2 + .25, Math.min(center + size / 2 - .25, scaled));
  }
  for (const id of ['laptop', 's350', 's350b']) {
    const point = s.devices[id];
    if (point) next.devices[id] = {
      x: scalePoint(point.x, old.x, old.w, table.x, table.w),
      z: scalePoint(point.z, old.z, old.d, table.z, table.d),
    };
  }
  return next;
}
function resetLayout(s){const next=structuredClone(s),b=roomTable(s.room);next.devices={...next.devices,laptop:{x:b.x-.4*(b.w-.5)/1.7,z:b.z-.25*(b.d-.5)/4.5},s350:{x:b.x,z:b.z-b.d*.25}};delete next.devices.presenter;if(next.devices.s350b)next.devices.s350b=MeetingCoverage.secondMic(s.room,next.devices.s350);return next}
function validate(s){if(!s||s.version!==1||!s.room||!s.devices||!['left','right'].includes(s.door))return 'snapshot';if(s.doorCount!==undefined&&![1,2].includes(s.doorCount))return 'snapshot';let r=s.room;if(![r.width,r.depth,r.height].every(Number.isFinite)||r.width<4||r.width>20||r.depth<5||r.depth>30||r.height<2.4||r.height>4.5)return 'invalid';if(!s.devices.laptop||!s.devices.s350)return 'snapshot';
if(s.s350Count!==undefined&&![0,1,2].includes(s.s350Count))return 'snapshot';
if(s.showNdp600!==undefined && typeof s.showNdp600!=='boolean')return 'snapshot';
if(s.devices.presenter!==undefined && ![s.devices.presenter?.x,s.devices.presenter?.z].every(Number.isFinite))return 'snapshot';
if(s.s350Count===2&&!s.devices.s350b)return 'snapshot';
if(s.coverage!==undefined&&!MeetingCoverage.valid(s.coverage))return 'snapshot';
let b=roomTable(r); for(const id of Object.keys(s.devices).filter(id=>['laptop','s350','s350b'].includes(id))) {let a=s.devices[id];if(!a||![a.x,a.z].every(Number.isFinite))return 'snapshot';if(a.x<b.x-b.w/2+.25||a.x>b.x+b.w/2-.25||a.z<b.z-b.d/2+.25||a.z>b.z+b.d/2-.25)return 'fit'} return null}
function defaults(){return {version:1,showNdp600:false,room:{width:8,depth:10,height:2.8},door:'right',doorCount:2,devices:{laptop:{x:3.6,z:5},s350:{x:4,z:4}}}}
function read(){if(!location.hash)return {snapshot:null};try{const hash=location.hash,ref=QnexHandoff.referenced(hash);if(!ref&&(!hash.startsWith('#plan=')||hash.length>10000))throw 0;const s=JSON.parse(ref?QnexHandoff.read(hash,'meeting-plan'):decodeURIComponent(hash.slice(6))),err=validate(s);if(err)return {error:err};try{QnexHandoff.retain('meeting-plan',JSON.stringify(s));}catch{}return {snapshot:s}}catch{return {error:'snapshot'}}}
function theme(value){document.documentElement.dataset.theme=value;try{localStorage.setItem('meeting-theme',value)}catch{}}function initTheme(){let v;try{v=localStorage.getItem('meeting-theme')}catch{}theme(v==='dark'?'dark':'light')}
window.Meeting={t,setLang,presets,resizeLayout,resetLayout,get lang(){return lang},langs,roomTable,validate,defaults,read,theme,initTheme};
})();
