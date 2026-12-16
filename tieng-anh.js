/* ==========================================================
   ĐẢO TIẾNG ANH 4 — trò chơi tự ôn (một file, chạy không cần mạng)
   Nội dung: từ vựng và mẫu câu theo trang Book map của
   SGK Tiếng Anh 4 – Global Success, tập một (Unit 1–10).
   Không lưu tên học sinh. Chỉ lưu số sao trong trình duyệt này.
   ========================================================== */

/* ---------- DỮ LIỆU ---------- */
const UNITS = [
 {id:1,name:"My friends",vi:"Bạn của em",icon:"🌏",color:"#f97316",
  words:[["America","nước Mỹ","flag:US"],["Australia","nước Úc","flag:AU"],["Britain","nước Anh","flag:GB"],["Japan","Nhật Bản","flag:JP"],["Malaysia","Ma-lai-xi-a","flag:MY"],["Singapore","Xin-ga-po","flag:SG"],["Thailand","Thái Lan","flag:TH"],["Viet Nam","Việt Nam","flag:VN"]],
  sent:[["Where are you from?","I'm from Japan.","flag:JP"],["Where's she from?","She's from Malaysia.","flag:MY"],["Where's he from?","He's from Australia.","flag:AU"],["Where are you from?","I'm from Viet Nam.","flag:VN"]]},
 {id:2,name:"Time and daily routines",vi:"Giờ và việc hằng ngày",icon:"⏰",color:"#8b5cf6",
  words:[["o'clock","giờ đúng","clock:7:00"],["fifteen","mười lăm (phút)","clock:7:15"],["thirty","ba mươi (phút)","clock:7:30"],["forty-five","bốn mươi lăm (phút)","clock:7:45"],["get up","thức dậy","⏰"],["have breakfast","ăn sáng","🥣"],["go to school","đi học","🎒"],["go to bed","đi ngủ","🛌"]],
  sent:[["What time is it?","It's seven o'clock.","clock:7:00"],["What time is it?","It's six thirty.","clock:6:30"],["What time do you get up?","I get up at six o'clock.","⏰"],["What time do you go to bed?","I go to bed at nine o'clock.","🛌"]]},
 {id:3,name:"My week",vi:"Tuần của em",icon:"📅",color:"#0ea5e9",
  words:[["Monday","thứ Hai","day:Thứ Hai"],["Tuesday","thứ Ba","day:Thứ Ba"],["Wednesday","thứ Tư","day:Thứ Tư"],["Thursday","thứ Năm","day:Thứ Năm"],["Friday","thứ Sáu","day:Thứ Sáu"],["Saturday","thứ Bảy","day:Thứ Bảy"],["Sunday","Chủ nhật","day:Chủ nhật"],["do housework","làm việc nhà","🧹"],["listen to music","nghe nhạc","🎧"],["study at school","học ở trường","📚"]],
  sent:[["What day is it today?","It's Monday.","day:Thứ Hai"],["What day is it today?","It's Friday.","day:Thứ Sáu"],["What do you do on Saturday?","I do housework.","🧹"],["What do you do on Sunday?","I listen to music.","🎧"]]},
 {id:4,name:"My birthday party",vi:"Tiệc sinh nhật của em",icon:"🎂",color:"#ec4899",
  words:[["January","tháng Một","cal:Tháng 1"],["February","tháng Hai","cal:Tháng 2"],["March","tháng Ba","cal:Tháng 3"],["April","tháng Tư","cal:Tháng 4"],["birthday","sinh nhật","🎂"],["party","bữa tiệc","🎉"],["chips","khoai tây chiên","🍟"],["grapes","quả nho","🍇"],["jam","mứt","🍞🍓"],["juice","nước ép","🧃"],["lemonade","nước chanh","🍋🥤"],["water","nước (uống)","💧"]],
  sent:[["When's your birthday?","It's in March.","cal:Tháng 3"],["When's your birthday?","It's in January.","cal:Tháng 1"],["What do you want to eat?","I want some grapes.","🍇"],["What do you want to drink?","I want some juice.","🧃"]]},
 {id:5,name:"Things we can do",vi:"Những việc em làm được",icon:"🚲",color:"#10b981",
  words:[["cook","nấu ăn","🍳"],["draw","vẽ","🖍️"],["play the guitar","chơi đàn ghi-ta","🎸"],["play the piano","chơi đàn pi-a-nô","🎹"],["ride a bike","đi xe đạp","🚲"],["ride a horse","cưỡi ngựa","🏇"],["roller skate","trượt pa-tanh","⛸️"],["swim","bơi","🏊"]],
  sent:[["Can you swim?","Yes, I can.","🏊"],["Can you ride a horse?","No, I can't.","🏇"],["Can she draw?","Yes, she can.","🖍️"],["Can he cook?","No, he can't, but he can swim.","🍳"]]},
 {id:6,name:"Our school facilities",vi:"Cơ sở vật chất trường em",icon:"🏫",color:"#f59e0b",
  words:[["city","thành phố","🏙️"],["mountains","vùng núi","⛰️"],["town","thị trấn","🏘️"],["village","làng, bản","🏡🌾"],["building","toà nhà","🏢"],["computer room","phòng máy tính","💻"],["garden","khu vườn","🌷"],["playground","sân chơi","🎠"]],
  sent:[["Where's your school?","It's in the mountains.","⛰️"],["Where's your school?","It's in the village.","🏡🌾"],["How many buildings are there at your school?","There are two buildings.","🏢"],["How many gardens are there at your school?","There is one garden.","🌷"]]},
 {id:7,name:"Our timetables",vi:"Thời khoá biểu",icon:"🗓️",color:"#06b6d4",
  words:[["art","mĩ thuật","🎨"],["English","tiếng Anh","flag:GB|🔤"],["history and geography","lịch sử và địa lí","🌏📜"],["maths","toán","➗"],["music","âm nhạc","🎵"],["science","khoa học","🔬"],["Vietnamese","tiếng Việt","flag:VN|📖"]],
  sent:[["What subjects do you have today?","I have maths and English.","➗"],["What subjects do you have today?","I have art and music.","🎨"],["When do you have science?","I have it on Tuesday.","🔬"],["When do you have Vietnamese?","I have it on Monday.","flag:VN|📖"]]},
 {id:8,name:"My favourite subjects",vi:"Môn học em yêu thích",icon:"⭐",color:"#a855f7",
  words:[["IT","tin học","💻"],["PE","giáo dục thể chất","⚽"],["English teacher","giáo viên tiếng Anh","🧑‍🏫|flag:GB"],["maths teacher","giáo viên toán","🧑‍🏫|➗"],["painter","hoạ sĩ","🧑‍🎨"],["because","bởi vì","💡"],["why","tại sao","❓"]],
  sent:[["What's your favourite subject?","It's IT.","💻"],["What's your favourite subject?","It's PE.","⚽"],["Why do you like art?","Because I want to be a painter.","🧑‍🎨"],["Why do you like maths?","Because I want to be a maths teacher.","🧑‍🏫|➗"]]},
 {id:9,name:"Our sports day",vi:"Ngày hội thể thao",icon:"🏅",color:"#ef4444",
  words:[["May","tháng Năm","cal:Tháng 5"],["June","tháng Sáu","cal:Tháng 6"],["July","tháng Bảy","cal:Tháng 7"],["August","tháng Tám","cal:Tháng 8"],["September","tháng Chín","cal:Tháng 9"],["October","tháng Mười","cal:Tháng 10"],["November","tháng Mười một","cal:Tháng 11"],["December","tháng Mười hai","cal:Tháng 12"],["sports day","ngày hội thể thao","🏅"]],
  sent:[["When's your sports day?","It's in October.","cal:Tháng 10"],["Is your sports day in May?","Yes, it is.","cal:Tháng 5"],["Is your sports day in June?","No, it isn't.","cal:Tháng 6"],["When's your sports day?","It's in December.","cal:Tháng 12"]]},
 {id:10,name:"Our summer holidays",vi:"Kì nghỉ hè",icon:"🏖️",color:"#0284c7",
  words:[["beach","bãi biển","🏖️"],["campsite","khu cắm trại","⛺"],["countryside","nông thôn","🌾🐄"],["Bangkok","Băng Cốc","flag:TH|🛕"],["London","Luân Đôn","flag:GB|🎡"],["Sydney","Xít-ni","flag:AU|🦘"],["Tokyo","Tô-ky-ô","flag:JP|🗼"],["yesterday","hôm qua","⏪"]],
  sent:[["Were you at the beach last weekend?","Yes, I was.","🏖️"],["Were you at the campsite last weekend?","No, I wasn't.","⛺"],["Where were you last summer?","I was in London.","flag:GB|🎡"],["Where were you last summer?","I was in the countryside.","🌾🐄"]]},
 {id:11,name:"My home",vi:"Nhà của em",icon:"🏠",color:"#f97316",
  words:[["road","con đường","🛣️"],["street","đường phố","🏘️"],["big","to, lớn","🏰"],["busy","đông đúc, nhộn nhịp","🚗🚕🚌"],["noisy","ồn ào","📢"],["quiet","yên tĩnh","🤫"],["live","sống","🏠"]],
  sent:[["Where do you live?","I live in Le Loi Street.","🏘️"],["Where do you live?","I live in Quang Trung Road.","🛣️"],["What's the street like?","It's busy.","🚗🚕🚌"],["What's the road like?","It's quiet.","🤫"]]},
 {id:12,name:"Jobs",vi:"Nghề nghiệp",icon:"👩‍⚕️",color:"#8b5cf6",
  words:[["actor","diễn viên","🎭"],["farmer","nông dân","🧑‍🌾"],["nurse","y tá","🧑‍⚕️"],["office worker","nhân viên văn phòng","🧑‍💼"],["policeman","công an, cảnh sát","👮"],["factory","nhà máy","🏭"],["farm","trang trại","🚜"],["hospital","bệnh viện","🏥"],["nursing home","viện dưỡng lão","👵🏠"]],
  sent:[["What does he do?","He's a farmer.","🧑‍🌾"],["What does she do?","She's a nurse.","🧑‍⚕️"],["Where does he work?","He works in a factory.","🏭"],["Where does she work?","She works in a hospital.","🏥"]]},
 {id:13,name:"Appearance",vi:"Ngoại hình",icon:"🧑",color:"#0ea5e9",
  words:[["tall","cao","fig:tall"],["short","thấp","fig:short"],["slim","mảnh khảnh","fig:slim"],["big","to, mập mạp","fig:big"],["eyes","đôi mắt","👀"],["face","khuôn mặt","🙂"],["hair","tóc","💇"],["long","dài","📏"],["round","tròn","⭕"]],
  sent:[["What does he look like?","He's tall.","fig:tall"],["What does she look like?","She's slim.","fig:slim"],["What does she look like?","She has long hair.","💇"],["What does he look like?","He has a round face.","🙂"]]},
 {id:14,name:"Daily activities",vi:"Hoạt động hằng ngày",icon:"🧽",color:"#ec4899",
  words:[["in the morning","vào buổi sáng","🌅"],["at noon","vào buổi trưa","clock:12:00"],["in the afternoon","vào buổi chiều","🌤️"],["in the evening","vào buổi tối","🌆"],["watch TV","xem ti vi","📺"],["clean the floor","lau nhà","🧽"],["help with the cooking","phụ giúp nấu ăn","🍲"],["wash the clothes","giặt quần áo","👕💦"],["wash the dishes","rửa bát","🍽️💦"]],
  sent:[["When do you watch TV?","I watch TV in the evening.","📺"],["When do you watch TV?","I watch TV at noon.","clock:12:00"],["What do you do in the morning?","I clean the floor.","🧽"],["What do you do in the afternoon?","I wash the clothes.","👕💦"]]},
 {id:15,name:"My family's weekends",vi:"Cuối tuần của gia đình em",icon:"🎬",color:"#10b981",
  words:[["cinema","rạp chiếu phim","🎬"],["shopping centre","trung tâm mua sắm","🛍️"],["sports centre","trung tâm thể thao","🏟️"],["swimming pool","bể bơi","🏊"],["cook meals","nấu ăn","🍲"],["do yoga","tập yoga","🧘"],["play tennis","chơi quần vợt","🎾"],["watch films","xem phim","🎞️"]],
  sent:[["Where does she go on Saturdays?","She goes to the cinema.","🎬"],["Where does he go on Saturdays?","He goes to the sports centre.","🏟️"],["What does he do on Sundays?","He plays tennis.","🎾"],["What does she do on Sundays?","She does yoga.","🧘"]]},
 {id:16,name:"Weather",vi:"Thời tiết",icon:"🌦️",color:"#f59e0b",
  words:[["sunny","có nắng","☀️"],["cloudy","nhiều mây","☁️"],["rainy","có mưa","🌧️"],["windy","có gió","🌬️"],["weather","thời tiết","🌦️"],["bakery","tiệm bánh","🥖"],["bookshop","hiệu sách","📖🏪"],["food stall","quầy đồ ăn","🍢"],["water park","công viên nước","💦🎢"]],
  sent:[["What was the weather like last weekend?","It was sunny.","☀️"],["What was the weather like last weekend?","It was rainy.","🌧️"],["Do you want to go to the bakery?","Great! Let's go.","🥖"],["Do you want to go to the water park?","Sorry, I can't.","💦🎢"]]},
 {id:17,name:"In the city",vi:"Trong thành phố",icon:"🚦",color:"#06b6d4",
  words:[["go straight","đi thẳng","⬆️"],["turn left","rẽ trái","⬅️"],["turn right","rẽ phải","➡️"],["turn round","quay lại","🔄"],["stop","dừng lại","🛑"]],
  sent:[["What does it say?","It says 'Stop'.","🛑"],["What does it say?","It says 'Turn left'.","⬅️"],["How can I get to the bookshop?","Go straight and turn left.","📖🏪"],["How can I get to the campsite?","Turn right.","⛺"]]},
 {id:18,name:"At the shopping centre",vi:"Ở trung tâm mua sắm",icon:"🛍️",color:"#a855f7",
  words:[["behind","phía sau","pos:behind"],["between","ở giữa","pos:between"],["near","ở gần","pos:near"],["opposite","đối diện","pos:opposite"],["gift shop","cửa hàng quà tặng","🎁"],["skirt","chân váy","👗"],["T-shirt","áo phông","👕"],["dong","đồng (tiền Việt Nam)","txt:₫"],["thousand","nghìn","txt:1 000"]],
  sent:[["Where's the bookshop?","It's near the cinema.","pos:near"],["Where's the gift shop?","It's opposite the bakery.","pos:opposite"],["How much is the skirt?","It's ninety thousand dong.","👗"],["How much is the T-shirt?","It's eighty thousand dong.","👕"]]},
 {id:19,name:"The animal world",vi:"Thế giới động vật",icon:"🦁",color:"#ef4444",
  words:[["crocodiles","những con cá sấu","🐊"],["giraffes","những con hươu cao cổ","🦒"],["hippos","những con hà mã","🦛"],["lions","những con sư tử","🦁"],["dance beautifully","nhảy múa đẹp","💃"],["roar loudly","gầm to","🐯📢"],["run quickly","chạy nhanh","🏃💨"],["sing merrily","hót vui vẻ","🐦🎶"]],
  sent:[["What are these animals?","They're lions.","🦁"],["What are these animals?","They're crocodiles.","🐊"],["Why do you like lions?","Because they roar loudly.","🐯📢"],["Why do you like giraffes?","Because they run quickly.","🦒"]]},
 {id:20,name:"At summer camp",vi:"Ở trại hè",icon:"⛺",color:"#0284c7",
  words:[["building a campfire","đốt lửa trại","🔥"],["dancing around the campfire","nhảy quanh lửa trại","💃🔥"],["playing card games","chơi bài","🃏"],["playing tug of war","chơi kéo co","💪🧑‍🤝‍🧑"],["putting up a tent","dựng lều","⛺"],["singing songs","hát","🎤"],["taking a photo","chụp ảnh","📷"],["telling a story","kể chuyện","🗣️📖"]],
  sent:[["What's he doing?","He's taking a photo.","📷"],["What's she doing?","She's singing songs.","🎤"],["What are they doing?","They're playing tug of war.","💪🧑‍🤝‍🧑"],["What are they doing?","They're putting up a tent.","⛺"]]}
];
const PATTERNS = {
 1:["Where are you from? – I'm from …","Where's he / she from? – He's / She's from …"],
 2:["What time is it? – It's …","What time do you …? – I … at …"],
 3:["What day is it today? – It's …","What do you do on …? – I …"],
 4:["When's your birthday? – It's in …","What do you want to eat / drink? – I want …"],
 5:["Can you …? – Yes, I can. / No, I can't.","Can he / she …? – Yes, he / she can. / No, he / she can't, but he / she can …"],
 6:["Where's your school? – It's in the …","How many … are there at your school? – There is / are …"],
 7:["What subjects do you have today? – I have …","When do you have …? – I have it on …"],
 8:["What's your favourite subject? – It's …","Why do you like …? – Because I want to be …"],
 9:["Is your sports day in …? – Yes, it is. / No, it isn't. It's in …","When's your sports day? – It's in …"],
 10:["Were you … last weekend? – Yes, I was. / No, I wasn't.","Where were you last summer? – I was in …"],
 11:["Where do you live? – I live …","What's the … like? – It's …"],
 12:["What does he / she do? – He's / She's …","Where does he / she work? – He / She works …"],
 13:["What does he / she look like? – He's / She's … / He / She has …"],
 14:["When do you watch TV? – I watch TV …","What do you do in the morning? – I …"],
 15:["Where does he / she go on Saturdays? – He / She goes to the …","What does he / she do on Sundays? – He / She …"],
 16:["What was the weather like last weekend? – It was …","Do you want to go to the …? – Great! Let's go. / Sorry, I can't."],
 17:["What does it say? – It says '…'.","How can I get to the …? – …"],
 18:["Where's the bookshop? – It's …","How much is the …? – It's …"],
 19:["What are these animals? – They're …","Why do you like …? – Because they …"],
 20:["What's he / she doing? – He's / She's …","What are they doing? – They're …"]
};
const REVIEWS = [{id:101,short:"R1",name:"Review 1",vi:"Ôn tập Unit 1–5",icon:"🏝️",color:"#16a34a",from:[1,2,3,4,5]},
                 {id:102,short:"R2",name:"Review 2",vi:"Ôn tập Unit 6–10",icon:"🏆",color:"#ca8a04",from:[6,7,8,9,10]},
                 {id:103,short:"R3",name:"Review 3",vi:"Ôn tập Unit 11–15",icon:"🏝️",color:"#16a34a",from:[11,12,13,14,15]},
                 {id:104,short:"R4",name:"Review 4",vi:"Ôn tập Unit 16–20",icon:"🏆",color:"#ca8a04",from:[16,17,18,19,20]}];
const GAMES = [
 {k:"learn",ic:"📖",n:"Thẻ từ",d:"Xem hình, nghe đọc, học nghĩa"},
 {k:"listen",ic:"🎧",n:"Nghe – chọn hình",d:"Nghe từ, chạm đúng hình"},
 {k:"spell",ic:"🔤",n:"Đánh vần",d:"Xếp chữ cái thành từ"},
 {k:"sentence",ic:"🧩",n:"Xếp câu",d:"Nghe câu hỏi, xếp câu trả lời"},
 {k:"memory",ic:"🃏",n:"Lật thẻ",d:"Ghép hình với từ"}
];

function unitById(id){
  const u = UNITS.find(x=>x.id==id); if(u) return u;
  const r = REVIEWS.find(x=>x.id==id); if(!r) return UNITS[0];
  const words=[], sent=[];
  r.from.forEach(i=>{const uu=UNITS[i-1]; words.push(...uu.words); sent.push(...uu.sent);});
  return {...r, words, sent, review:true};
}

/* ---------- HÌNH VẼ ---------- */
function flagSVG(c){
  const W=60,H=40, s=(x)=>`<svg viewBox="0 0 60 40" role="img" aria-label="lá cờ"><rect width="60" height="40" rx="3" fill="#fff"/>${x}<rect width="60" height="40" rx="3" fill="none" stroke="#0002"/></svg>`;
  const star=(cx,cy,r,f)=>{let p=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.4:r;p.push((cx+rr*Math.cos(a)).toFixed(1)+","+(cy+rr*Math.sin(a)).toFixed(1));}return `<polygon points="${p.join(" ")}" fill="${f}"/>`;};
  const uj=(w,h)=>`<g><rect width="${w}" height="${h}" fill="#1e3a8a"/><path d="M0,0L${w},${h}M${w},0L0,${h}" stroke="#fff" stroke-width="${h/5}"/><path d="M0,0L${w},${h}M${w},0L0,${h}" stroke="#dc2626" stroke-width="${h/14}"/><path d="M${w/2},0V${h}M0,${h/2}H${w}" stroke="#fff" stroke-width="${h/3.2}"/><path d="M${w/2},0V${h}M0,${h/2}H${w}" stroke="#dc2626" stroke-width="${h/5.5}"/></g>`;
  switch(c){
    case"VN":return s(`<rect width="60" height="40" rx="3" fill="#da251d"/>${star(30,20,11,"#ffde00")}`);
    case"JP":return s(`<circle cx="30" cy="20" r="11" fill="#bc002d"/>`);
    case"TH":return s(`<rect width="60" height="40" fill="#a51931"/><rect y="6.7" width="60" height="26.6" fill="#f4f5f8"/><rect y="13.3" width="60" height="13.4" fill="#2d2a4a"/>`);
    case"SG":return s(`<rect width="60" height="20" fill="#ef3340"/><circle cx="13" cy="10" r="6.5" fill="#fff"/><circle cx="15.5" cy="10" r="6" fill="#ef3340"/>${[[20,6],[17,9],[23,9],[18.5,13],[21.5,13]].map(p=>star(p[0],p[1],1.5,"#fff")).join("")}`);
    case"MY":{let st="";for(let i=0;i<14;i++)st+=`<rect y="${i*40/14}" width="60" height="${40/14}" fill="${i%2?"#fff":"#cc0001"}"/>`;return s(st+`<rect width="30" height="${40/14*8}" fill="#010066"/><circle cx="11" cy="11.4" r="7" fill="#fc0"/><circle cx="13" cy="11.4" r="6" fill="#010066"/>${star(22,11.4,5,"#fc0")}`);}
    case"US":{let st="";for(let i=0;i<13;i++)st+=`<rect y="${i*40/13}" width="60" height="${40/13}" fill="${i%2?"#fff":"#b22234"}"/>`;let d="";for(let r=0;r<5;r++)for(let k=0;k<6;k++)d+=`<circle cx="${2.5+k*4.2}" cy="${2.4+r*3.9}" r=".9" fill="#fff"/>`;return s(st+`<rect width="26" height="${40/13*7}" fill="#3c3b6e"/>${d}`);}
    case"GB":return s(uj(60,40));
    case"AU":return s(`<rect width="60" height="40" fill="#012169"/>${uj(30,20)}${star(15,30,4.5,"#fff")}${star(45,9,2.2,"#fff")}${star(39,18,2.2,"#fff")}${star(51,16,2.2,"#fff")}${star(45,32,2.4,"#fff")}`);
  }
  return "";
}
function clockSVG(h,m){
  const ma=m*6, ha=(h%12)*30+m*.5;
  let ticks="";for(let i=0;i<12;i++){const a=i*30*Math.PI/180;ticks+=`<line x1="${50+38*Math.sin(a)}" y1="${50-38*Math.cos(a)}" x2="${50+33*Math.sin(a)}" y2="${50-33*Math.cos(a)}" stroke="#334155" stroke-width="${i%3?2:4}" stroke-linecap="round"/>`;}
  const dig=`${h}:${String(m).padStart(2,"0")}`;
  return `<svg viewBox="0 0 100 128" role="img" aria-label="đồng hồ ${dig}"><circle cx="50" cy="50" r="46" fill="#fef3c7" stroke="#f59e0b" stroke-width="6"/>${ticks}
  <line x1="50" y1="50" x2="${50+20*Math.sin(ha*Math.PI/180)}" y2="${50-20*Math.cos(ha*Math.PI/180)}" stroke="#0f172a" stroke-width="6" stroke-linecap="round"/>
  <line x1="50" y1="50" x2="${50+31*Math.sin(ma*Math.PI/180)}" y2="${50-31*Math.cos(ma*Math.PI/180)}" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="50" r="4" fill="#0f172a"/>
  <rect x="22" y="102" width="56" height="24" rx="6" fill="#0f172a"/><text x="50" y="120" text-anchor="middle" font-size="17" font-weight="800" fill="#4ade80" font-family="Consolas,monospace">${dig}</text></svg>`;
}
function calSVG(t,top,col){
  return `<svg viewBox="0 0 90 90" role="img" aria-label="${t}"><rect x="5" y="10" width="80" height="76" rx="10" fill="#fff" stroke="#cbd5e1" stroke-width="2"/><rect x="5" y="10" width="80" height="24" rx="10" fill="${col}"/><rect x="5" y="24" width="80" height="10" fill="${col}"/>
  <circle cx="25" cy="12" r="4" fill="#475569"/><circle cx="65" cy="12" r="4" fill="#475569"/><text x="45" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="#fff" font-family="Segoe UI,Arial">${top}</text>
  <text x="45" y="66" text-anchor="middle" font-size="${t.length>6?15:19}" font-weight="900" fill="#0f172a" font-family="Segoe UI,Arial">${t}</text></svg>`;
}
function pic(p){
  return p.split("|").map(x=>{
    if(x.startsWith("flag:")) return flagSVG(x.slice(5));
    if(x.startsWith("clock:")){const [h,m]=x.slice(6).split(":").map(Number);return clockSVG(h,m);}
    if(x.startsWith("cal:")) return calSVG(x.slice(4),"THÁNG","#ef4444");
    if(x.startsWith("day:")) return calSVG(x.slice(4),"NGÀY","#0ea5e9");
    if(x.startsWith("fig:")) return figSVG(x.slice(4));
    if(x.startsWith("pos:")) return posSVG(x.slice(4));
    if(x.startsWith("txt:")) return `<svg viewBox="0 0 110 70" role="img" aria-label="${esc(x.slice(4))}"><rect x="3" y="3" width="104" height="64" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/><text x="55" y="46" text-anchor="middle" font-size="${x.length>6?24:34}" font-weight="900" fill="#166534" font-family="Segoe UI,Arial">${esc(x.slice(4))}</text></svg>`;
    return `<span>${x}</span>`;
  }).join("");
}
function figSVG(t){
  const P={tall:[98,24],short:[50,24],slim:[80,12],big:[80,42]}[t]||[70,24];
  const man=(x,h,w,col,op)=>{const top=100-h,hr=Math.max(6,h*.13);return `<g opacity="${op}"><circle cx="${x}" cy="${top+hr}" r="${hr}" fill="#fcd34d"/><rect x="${x-w/2}" y="${top+hr*2+1}" width="${w}" height="${h*.45}" rx="${w/3}" fill="${col}"/><rect x="${x-w/2+1}" y="${top+hr*2+h*.45}" width="${w/2-2}" height="${h-hr*2-h*.45}" fill="#334155"/><rect x="${x+1}" y="${top+hr*2+h*.45}" width="${w/2-2}" height="${h-hr*2-h*.45}" fill="#334155"/></g>`;};
  return `<svg viewBox="8 0 90 104" role="img" aria-label="${t}"><line x1="8" y1="101" x2="98" y2="101" stroke="#94a3b8" stroke-width="4"/>${man(28,70,24,"#cbd5e1",.55)}${man(70,P[0],P[1],"#f97316",1)}</svg>`;
}
function posSVG(t){
  const house=(x,y,c)=>`<g><polygon points="${x},${y+12} ${x+16},${y} ${x+32},${y+12}" fill="#ef4444"/><rect x="${x+3}" y="${y+12}" width="26" height="22" fill="${c}"/><rect x="${x+12}" y="${y+22}" width="8" height="12" fill="#7c2d12"/></g>`;
  const ball=(x,y)=>`<circle cx="${x}" cy="${y}" r="9" fill="#2563eb" stroke="#fff" stroke-width="2"/>`;
  let g="";
  if(t==="behind") g=ball(66,30)+house(44,28,"#fbbf24");
  if(t==="between") g=house(8,30,"#fbbf24")+ball(60,54)+house(80,30,"#a7f3d0");
  if(t==="near") g=house(30,30,"#fbbf24")+ball(76,54);
  if(t==="opposite") g=house(44,2,"#fbbf24")+`<rect x="0" y="42" width="120" height="16" fill="#64748b"/><path d="M4 50H116" stroke="#fff" stroke-width="2" stroke-dasharray="8 6"/>`+ball(60,70);
  return `<svg viewBox="0 0 120 82" role="img" aria-label="${t}">${g}</svg>`;
}
function islandSVG(color,icon,n){
  return `<svg viewBox="0 0 160 110" aria-hidden="true">
  <ellipse cx="80" cy="92" rx="70" ry="14" fill="#7dd3fc" opacity=".7"/>
  <ellipse cx="80" cy="84" rx="62" ry="18" fill="#fde68a"/>
  <path d="M28 82 Q40 44 80 40 Q122 44 132 82 Z" fill="${color}"/>
  <path d="M40 80 Q52 56 80 54 Q108 56 120 80 Z" fill="#fff" opacity=".18"/>
  <path d="M120 60 q4 -26 -2 -40" stroke="#92400e" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M118 20 q-16 -4 -22 8 M118 20 q14 -10 24 0 M118 20 q2 -14 -10 -16 M118 20 q12 2 14 14" stroke="#16a34a" stroke-width="6" fill="none" stroke-linecap="round"/>
  <text x="70" y="76" text-anchor="middle" font-size="28">${icon}</text>
  <circle cx="36" cy="30" r="15" fill="#fff" stroke="${color}" stroke-width="4"/><text x="36" y="36" text-anchor="middle" font-size="15" font-weight="900" fill="${color}" font-family="Segoe UI,Arial">${n}</text></svg>`;
}
const LOGO = `<svg class="logo" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="#fff"/><path d="M8 44 Q32 36 56 44 L56 50 Q32 60 8 50Z" fill="#0ea5e9"/><path d="M14 44 Q20 30 32 28 Q44 30 50 44Z" fill="#22c55e"/><path d="M33 12 V36" stroke="#7c2d12" stroke-width="3"/><path d="M34 13 L48 30 H34Z" fill="#f97316"/><path d="M32 16 L22 30 H32Z" fill="#facc15"/><text x="32" y="54" text-anchor="middle" font-size="9" font-weight="900" fill="#fff" font-family="Segoe UI,Arial">ABC</text></svg>`;

/* ---------- TIỆN ÍCH ---------- */
const $ = s=>document.querySelector(s);
const shuffle = a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const A = s=>esc(JSON.stringify(s)).replace(/'/g,"&#39;");
const esc = s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let STILL=false; // chế độ chụp: tắt ngẫu nhiên, tắt hiệu ứng
const pick = (a,n)=>STILL? a.slice(0,n) : shuffle(a).slice(0,n);
const uniqW = a=>{const seen=new Set();return a.filter(w=>{const k=w[0];if(seen.has(k))return false;seen.add(k);return true;});};

/* Lưu sao trong trình duyệt (không lưu tên) */
const KEY="daoTiengAnh4.v1";
let store={};
try{store=JSON.parse(localStorage.getItem(KEY)||"{}")}catch(e){store={}}
function saveStars(u,g,s){const k=u+":"+g; if(!store[k]||store[k]<s){store[k]=s; try{localStorage.setItem(KEY,JSON.stringify(store))}catch(e){}}}
const starsOf=(u,g)=>store[u+":"+g]||0;
const unitStars=u=>GAMES.filter(g=>g.k!=="learn").reduce((t,g)=>t+starsOf(u,g.k),0);
const totalStars=()=>[...UNITS,...REVIEWS].reduce((t,u)=>t+unitStars(u.id),0);
const starTxt=(n,max=3)=>"★".repeat(n)+"☆".repeat(max-n);

/* Giọng đọc tiếng Anh có sẵn trên máy */
let enVoice=null;
function findVoice(){
  if(!("speechSynthesis" in window))return;
  const vs=speechSynthesis.getVoices();
  enVoice=vs.find(v=>/^en[-_]GB/i.test(v.lang))||vs.find(v=>/^en[-_]US/i.test(v.lang))||vs.find(v=>/^en/i.test(v.lang))||null;
}
if("speechSynthesis" in window){findVoice();speechSynthesis.onvoiceschanged=findVoice;}
const canSpeak=()=>("speechSynthesis" in window)&&!!enVoice;
function say(t){
  if(!("speechSynthesis" in window))return;
  try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);if(enVoice){u.voice=enVoice;u.lang=enVoice.lang;}else u.lang="en-GB";u.rate=.85;speechSynthesis.speak(u);}catch(e){}
}

/* Âm thanh đúng / sai */
let ac=null;
function beep(ok){
  if(STILL)return;
  try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const t=ac.currentTime;
    (ok?[523,659,784]:[220,180]).forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=ok?"triangle":"sawtooth";o.frequency.value=f;g.gain.setValueAtTime(.0001,t+i*.1);g.gain.exponentialRampToValueAtTime(ok?.25:.12,t+i*.1+.02);g.gain.exponentialRampToValueAtTime(.0001,t+i*.1+.22);o.connect(g).connect(ac.destination);o.start(t+i*.1);o.stop(t+i*.1+.25);});
  }catch(e){}
}
function confetti(){
  if(STILL)return;
  const c=$("#confetti"),x=c.getContext("2d");c.width=innerWidth;c.height=innerHeight;
  const P=Array.from({length:120},()=>({x:Math.random()*c.width,y:-20-Math.random()*c.height*.5,v:2+Math.random()*4,r:4+Math.random()*6,a:Math.random()*6,col:["#facc15","#f97316","#22c55e","#0ea5e9","#ec4899","#8b5cf6"][Math.floor(Math.random()*6)]}));
  let f=0;(function loop(){x.clearRect(0,0,c.width,c.height);P.forEach(p=>{p.y+=p.v;p.a+=.1;x.save();x.translate(p.x+Math.sin(p.a)*10,p.y);x.rotate(p.a);x.fillStyle=p.col;x.fillRect(-p.r/2,-p.r/2,p.r,p.r*.6);x.restore();});if(++f<170)requestAnimationFrame(loop);else x.clearRect(0,0,c.width,c.height);})();
}
function go(h){location.hash=h;}

/* ---------- MÀN: BẢN ĐỒ ---------- */
function viewMap(){
  const isl=u=>`<button class="island" onclick="go('#unit&u=${u.id}')" aria-label="${esc(u.name)}">
     ${islandSVG(u.color,u.icon,u.review?u.short:u.id)}
     <div class="lab"><div class="u">${u.review?u.name.toUpperCase():"UNIT "+u.id}</div><div class="t">${esc(u.review?u.vi:u.name)}</div><div class="s">⭐ ${unitStars(u.id)}/12</div></div></button>`;
  const rv=REVIEWS.map(r=>({...r,review:true}));
  const grp=[["🧑‍🤝‍🧑 Me and my friends",0],["🏫 Me and my school",5],["👨‍👩‍👧 Me and my family",10],["🌍 Me and the world around",15]];
  $("#app").innerHTML=`
  <header class="top"><button class="back" onclick="go('#home')" aria-label="Trang chủ">🏠</button><div><h1>Đảo Tiếng Anh 4</h1><p>Chọn một hòn đảo để ôn bài nhé!</p></div><div class="totalstar">⭐ ${totalStars()}</div></header>
  <button class="exam-banner" onclick="go('#thi')"><span class="eb-ic">🏆</span><span><b>Đảo Thi Thử</b><br><small>Đề giữa kì I · cuối kì I · giữa kì II · cuối kì II — chấm điểm như thi thật</small></span><span class="eb-go">Vào thi ▶</span></button>
  <div class="sea">
    ${grp.map((g,k)=>`${k==2?`<div class="vol">📗 TẬP HAI</div>`:k==0?`<div class="vol">📘 TẬP MỘT</div>`:""}<div class="group-title">${g[0]}</div>
    <div class="islands">${UNITS.slice(g[1],g[1]+5).map(isl).join("")}${isl(rv[k])}</div>`).join("")}
    <div class="note">Bám sách Tiếng Anh 4 – Global Success · Không cần đăng nhập · Sao chỉ lưu trên máy này</div>
  </div>`;
}

/* ---------- MÀN: MỘT ĐẢO ---------- */
function viewUnit(id){
  const u=unitById(id);
  const pats=u.review? u.from.flatMap(i=>PATTERNS[i].slice(0,1)) : PATTERNS[u.id];
  $("#app").innerHTML=`
  <div class="bar"><button class="back" onclick="go('#map')">← Bản đồ</button><div class="title">${u.review?u.name:"Unit "+u.id}</div></div>
  <div class="panel">
    <div class="unit-head"><div class="big">${u.icon}</div><div><h2>${esc(u.name)}</h2><div class="sub">${esc(u.vi)} · ${u.words.length} từ · ⭐ ${unitStars(u.id)}/12</div></div></div>
    <div class="games">${GAMES.map(g=>`<button class="game g-${g.k}" onclick="go('#${g.k}&u=${u.id}')"><span class="ic">${g.ic}</span><b>${g.n}</b><span>${g.d}</span><span class="gs">${g.k==="learn"?"Học trước khi chơi":starTxt(starsOf(u.id,g.k))}</span></button>`).join("")}</div>
    <div class="patterns"><h3>🗣️ Mẫu câu của bài</h3>${pats.map(p=>`<div class="pat"><button class="spk" aria-label="Nghe" onclick='say(${A(p.replace(/…/g,""))})'>🔊</button><span>${esc(p)}</span></div>`).join("")}</div>
  </div>`;
}

/* ---------- TRÒ 1: THẺ TỪ ---------- */
function viewLearn(id,i=0){
  const u=unitById(id), w=u.words, n=w.length; i=((i%n)+n)%n;
  const [en,vi,p]=w[i];
  $("#app").innerHTML=`
  <div class="bar"><button class="back" onclick="go('#unit&u=${u.id}')">← Đảo</button><div class="title">📖 Thẻ từ</div><div class="prog"><i style="width:${(i+1)/n*100}%"></i></div></div>
  <div class="flash"><div class="pic lg">${pic(p)}</div><div class="word">${esc(en)}</div><div class="vi">${esc(vi)}</div>
    <button class="bigspk" onclick='say(${A(en)})' aria-label="Nghe đọc">🔊</button></div>
  <div class="flash-nav"><button class="navb" onclick="go('#learn&u=${u.id}&i=${i-1}')">◀ Trước</button><span>${i+1} / ${n}</span><button class="navb" onclick="go('#learn&u=${u.id}&i=${i+1}')">Tiếp ▶</button></div>
  <div class="rowbtn"><button class="soft" onclick="go('#listen&u=${u.id}')">Học xong rồi → chơi Nghe – chọn hình 🎧</button></div>`;
  if(!STILL) say(en);
}

/* ---------- KHUNG CHẠY TRÒ ---------- */
let G=null; // trạng thái trò đang chơi
function startGame(kind,id,rounds){G={kind,u:unitById(id),rounds,i:0,ok:0,locked:false};}
function barHTML(title){return `<div class="bar"><button class="back" onclick="go('#unit&u=${G.u.id}')">← Đảo</button><div class="title">${title}</div><div class="prog"><i style="width:${G.i/G.rounds.length*100}%"></i></div><div class="score">✔ ${G.ok}</div></div>`;}
function nextRound(render){G.i++;G.locked=false; if(G.i>=G.rounds.length) finish(); else render();}
function finish(){
  const t=G.rounds.length, s=G.ok>=t?3:G.ok>=Math.ceil(t*.7)?2:G.ok>=Math.ceil(t*.4)?1:0;
  saveStars(G.u.id,G.kind,s);
  go(`#result&u=${G.u.id}&g=${G.kind}&s=${G.ok}&t=${t}`);
}

/* ---------- TRÒ 2: NGHE – CHỌN HÌNH ---------- */
function viewListen(id){
  const u=unitById(id), n=Math.min(8,u.words.length);
  const targets=pick(u.words,n);
  startGame("listen",id,targets.map(t=>{const others=pick(uniqW(u.words.filter(w=>w[0]!==t[0]&&w[2]!==t[2])),3);return {t,opts:STILL?[t,...others]:shuffle([t,...others])};}));
  renderListen();
}
function renderListen(){
  const r=G.rounds[G.i], voice=canSpeak()||STILL;
  $("#app").innerHTML=`${barHTML("🎧 Nghe – chọn hình")}
  <div class="ask">${voice?`<button class="bigspk" id="play" aria-label="Nghe lại">🔊</button><div class="q" style="color:#fff">Bấm loa để nghe lại</div>`:`<div class="qbubble">Máy chưa có giọng đọc · Đọc: <b>${esc(r.t[0])}</b></div>`}</div>
  <div class="opts">${r.opts.map((o,k)=>`<button class="opt" data-k="${k}"><div class="pic">${pic(o[2])}</div><div class="w"></div></button>`).join("")}</div>
  <div class="feedback" id="fb"></div>`;
  if(voice){$("#play").onclick=()=>say(r.t[0]); if(!STILL)setTimeout(()=>say(r.t[0]),250);}
  document.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{
    if(G.locked)return; G.locked=true;
    const o=r.opts[+b.dataset.k], good=o===r.t;
    document.querySelectorAll(".opt").forEach((x,k)=>{x.querySelector(".w").textContent=r.opts[k][0]; if(r.opts[k]===r.t)x.classList.add("ok");});
    if(good){G.ok++;beep(true);$("#fb").className="feedback ok";$("#fb").textContent="🎉 Đúng rồi! "+r.t[0]+" = "+r.t[1];}
    else{b.classList.add("bad");beep(false);$("#fb").className="feedback bad";$("#fb").textContent="Chưa đúng — đáp án: "+r.t[0];say(r.t[0]);}
    setTimeout(()=>nextRound(renderListen),good?1300:2300);
  });
}

/* ---------- TRÒ 3: ĐÁNH VẦN ---------- */
function viewSpell(id){
  const u=unitById(id);
  const pool=uniqW(u.words.filter(w=>w[0].length<=14));
  startGame("spell",id,pick(pool,Math.min(6,pool.length)).map(t=>({t})));
  renderSpell();
}
function renderSpell(){
  const r=G.rounds[G.i], word=r.t[0], chars=[...word];
  const letters=chars.map((c,k)=>({c,k})).filter(o=>/[A-Za-z]/.test(o.c));
  if(!r.tiles) r.tiles=STILL?letters.slice().reverse():shuffle(letters);
  r.fill=r.fill||[];
  const slots=chars.map((c,k)=>/[A-Za-z]/.test(c)?{k,letter:true}:{k,letter:false,c});
  let fi=0;
  const slotHTML=slots.map(s=>{if(!s.letter)return `<div class="slot fix">${esc(s.c)}</div>`;const f=r.fill[fi++];return `<div class="slot ${f!=null?"fill":""}" data-f="${fi-1}">${f!=null?esc(r.tiles[f].c):""}</div>`;}).join("");
  $("#app").innerHTML=`${barHTML("🔤 Đánh vần")}
  <div class="panel" style="text-align:center">
    <div class="pic lg">${pic(r.t[2])}</div>
    <div class="q">${esc(r.t[1])} <button class="spk" aria-label="Nghe" onclick='say(${A(word)})'>🔊</button></div>
    <div class="slots" id="slots">${slotHTML}</div>
    <div class="tiles">${r.tiles.map((t,k)=>`<button class="tile ${r.fill.includes(k)?"used":""}" data-k="${k}">${esc(t.c)}</button>`).join("")}</div>
    <div class="rowbtn"><button class="soft" id="clr">↺ Xếp lại</button></div>
  </div><div class="feedback" id="fb"></div>`;
  if(!STILL&&!r.fill.length) setTimeout(()=>say(word),250);
  document.querySelectorAll(".tile").forEach(b=>b.onclick=()=>{if(G.locked)return;r.fill.push(+b.dataset.k);check();});
  document.querySelectorAll(".slot.fill").forEach(b=>b.onclick=()=>{if(G.locked)return;r.fill.splice(+b.dataset.f,1);renderSpell();});
  $("#clr").onclick=()=>{if(G.locked)return;r.fill=[];renderSpell();};
  function check(){
    if(r.fill.length<letters.length){renderSpell();return;}
    renderSpell(); G.locked=true;
    const typed=r.fill.map(f=>r.tiles[f].c).join(""), need=letters.map(o=>o.c).join("");
    const good=typed.toLowerCase()===need.toLowerCase();
    $("#slots").classList.add(good?"ok":"bad");
    if(good){G.ok++;beep(true);$("#fb").className="feedback ok";$("#fb").textContent="🎉 Giỏi quá! "+word;say(word);setTimeout(()=>nextRound(renderSpell),1400);}
    else{beep(false);$("#fb").className="feedback bad";$("#fb").textContent="Chưa đúng — từ đúng là: "+word;say(word);setTimeout(()=>nextRound(renderSpell),2600);}
  }
}

/* ---------- TRÒ 4: XẾP CÂU ---------- */
function viewSentence(id){
  const u=unitById(id);
  startGame("sentence",id,pick(u.sent,Math.min(u.review?6:4,u.sent.length)).map(s=>({s})));
  renderSentence();
}
function renderSentence(){
  const r=G.rounds[G.i], [q,a,p]=r.s, words=a.split(" ");
  if(!r.tiles) r.tiles=STILL?words.map((w,k)=>({w,k})).reverse():shuffle(words.map((w,k)=>({w,k})));
  r.fill=r.fill||[];
  $("#app").innerHTML=`${barHTML("🧩 Xếp câu")}
  <div class="panel" style="text-align:center">
    <div class="pic lg">${pic(p)}</div>
    <div class="qbubble">❓ ${esc(q)} <button class="spk" aria-label="Nghe câu hỏi" onclick='say(${A(q)})'>🔊</button></div>
    <div class="q" style="margin-top:10px;color:var(--muted);font-size:.95rem">Chạm các thẻ để xếp thành câu trả lời:</div>
    <div class="slots sent-slots" id="slots">${words.map((w,k)=>{const f=r.fill[k];return `<div class="slot ${f!=null?"fill":""}" data-f="${k}">${f!=null?esc(r.tiles[f].w):""}</div>`;}).join("")}</div>
    <div class="tiles">${r.tiles.map((t,k)=>`<button class="tile wordtile ${r.fill.includes(k)?"used":""}" data-k="${k}">${esc(t.w)}</button>`).join("")}</div>
    <div class="rowbtn"><button class="soft" id="clr">↺ Xếp lại</button></div>
  </div><div class="feedback" id="fb"></div>`;
  if(!STILL&&!r.fill.length) setTimeout(()=>say(q),250);
  document.querySelectorAll(".tile").forEach(b=>b.onclick=()=>{if(G.locked)return;r.fill.push(+b.dataset.k);check();});
  document.querySelectorAll(".slot.fill").forEach(b=>b.onclick=()=>{if(G.locked)return;r.fill.splice(+b.dataset.f,1);renderSentence();});
  $("#clr").onclick=()=>{if(G.locked)return;r.fill=[];renderSentence();};
  function check(){
    if(r.fill.length<words.length){renderSentence();return;}
    renderSentence(); G.locked=true;
    const good=r.fill.map(f=>r.tiles[f].w).join(" ")===a;
    $("#slots").classList.add(good?"ok":"bad");
    if(good){G.ok++;beep(true);$("#fb").className="feedback ok";$("#fb").textContent="🎉 Chuẩn rồi!";say(a);setTimeout(()=>nextRound(renderSentence),1800);}
    else{beep(false);$("#fb").className="feedback bad";$("#fb").textContent="Câu đúng: "+a;say(a);setTimeout(()=>nextRound(renderSentence),3000);}
  }
}

/* ---------- TRÒ 5: LẬT THẺ ---------- */
function viewMemory(id){
  const u=unitById(id);
  const ws=pick(uniqW(u.words),6);
  let cards=[];ws.forEach((w,k)=>{cards.push({k,type:"pic",w});cards.push({k,type:"word",w});});
  if(!STILL)cards=shuffle(cards);
  G={kind:"memory",u,cards,open:[],done:0,moves:0,locked:false,rounds:ws};
  renderMemory();
}
function renderMemory(){
  const pairs=G.rounds.length;
  $("#app").innerHTML=`<div class="bar"><button class="back" onclick="go('#unit&u=${G.u.id}')">← Đảo</button><div class="title">🃏 Lật thẻ</div><div class="prog"><i style="width:${G.done/pairs*100}%"></i></div><div class="score">🔄 ${G.moves}</div></div>
  <div class="mem">${G.cards.map((c,i)=>`<button class="card ${c.done?"done":""} ${G.open.includes(i)?"open":""}" data-i="${i}" aria-label="thẻ ${i+1}"><div class="in"><div class="f">❔</div><div class="b">${c.type==="pic"?`<div class="pic">${pic(c.w[2])}</div>`:esc(c.w[0])}</div></div></button>`).join("")}</div>
  <div class="feedback ok" id="fb">${G.done?"":"Lật 2 thẻ: một hình và một từ cùng nghĩa"}</div>`;
  document.querySelectorAll(".card").forEach(b=>b.onclick=()=>{
    const i=+b.dataset.i,c=G.cards[i];
    if(G.locked||c.done||G.open.includes(i))return;
    G.open.push(i);b.classList.add("open");
    if(c.type==="word")say(c.w[0]);
    if(G.open.length===2){
      G.moves++;G.locked=true;const [a,bb]=G.open.map(j=>G.cards[j]);
      if(a.k===bb.k&&a.type!==bb.type){a.done=bb.done=true;G.done++;beep(true);say(a.w[0]);
        setTimeout(()=>{G.open=[];G.locked=false;if(G.done===pairs){const s=G.moves<=10?3:G.moves<=16?2:1;saveStars(G.u.id,"memory",s);go(`#result&u=${G.u.id}&g=memory&s=${pairs}&t=${pairs}&m=${G.moves}`);}else renderMemory();},700);}
      else{beep(false);setTimeout(()=>{G.open=[];G.locked=false;renderMemory();},1100);}
    }
  });
}

/* ---------- MÀN KẾT QUẢ ---------- */
function viewResult(p){
  const u=unitById(p.u), g=GAMES.find(x=>x.k===p.g)||GAMES[1], s=+p.s||0, t=+p.t||1;
  let st; if(p.g==="memory"){const m=+p.m||0;st=m<=10?3:m<=16?2:1;} else st=s>=t?3:s>=Math.ceil(t*.7)?2:s>=Math.ceil(t*.4)?1:0;
  const msg=["Cố lên, chơi lại nhé! 💪","Khá lắm! 👍","Giỏi quá! 🌟","Xuất sắc! 🏆"][st];
  const d=new Date(), day=`${d.getDate()}/${d.getMonth()+1}/${d.getFullYear()}`;
  $("#app").innerHTML=`
  <div class="bar"><button class="back" onclick="go('#unit&u=${u.id}')">← Đảo</button><div class="title">Kết quả</div></div>
  <div class="panel result">
    ${p.mau?`<div class="demo">DỮ LIỆU THỬ</div>`:""}
    <div class="pic lg">${u.icon}</div>
    <h2>${msg}</h2>
    <div class="stars">${[0,1,2].map(i=>`<span class="${i<st?"":"off"}">⭐</span>`).join("")}</div>
    <div class="line">${p.g==="memory"?`Ghép đủ ${t} cặp sau ${p.m} lượt lật`:`Đúng ${s} / ${t} câu`}</div>
    <div class="receipt">📸 <b>Chụp màn hình này gửi cô nhé!</b><br>${u.review?u.name:"Unit "+u.id+" – "+esc(u.name)}<br>Trò: ${g.ic} ${g.n}<br>Kết quả: ${p.g==="memory"?`${t} cặp · ${p.m} lượt`:`${s}/${t}`} · ${"⭐".repeat(st)||"—"}<br>Ngày: ${day}</div>
    <div class="rowbtn"><button class="next" onclick="go('#${g.k}&u=${u.id}&r=${Date.now()}')">↻ Chơi lại</button><button class="next" style="background:#0ea5e9;box-shadow:0 4px 0 #0369a1" onclick="go('#unit&u=${u.id}')">Trò khác</button></div>
  </div>`;
  if(st>=2)confetti();
}


/* ---------- ĐẢO THI THỬ ---------- */
const EXAMS=[
 {id:"gk1",name:"Giữa học kì I",range:"Unit 1–5",units:[1,2,3,4,5],color:"linear-gradient(135deg,#06b6d4,#3b82f6)",
  passage:"Hi. My name is Lan. I'm from Viet Nam. I get up at six o'clock. I go to school at six forty-five. My birthday is in April. On Sundays, I listen to music. I can swim, but I can't ride a horse.",
  tf:[["Lan is from Japan.",false],["She gets up at six o'clock.",true],["Her birthday is in March.",false],["She listens to music on Sundays.",true],["She can ride a horse.",false]]},
 {id:"ck1",name:"Cuối học kì I",range:"Unit 1–10",units:[1,2,3,4,5,6,7,8,9,10],color:"linear-gradient(135deg,#8b5cf6,#ec4899)",
  passage:"Hello. I'm Ben. I'm from Australia. My school is in the city. There are three buildings and a big playground. I have English on Monday and Wednesday. My favourite subject is art because I want to be a painter. Our sports day is in October. Last summer, I was in Tokyo.",
  tf:[["Ben is from Britain.",false],["His school is in the city.",true],["He has English on Monday.",true],["His favourite subject is maths.",false],["Last summer, he was in London.",false]]},
 {id:"gk2",name:"Giữa học kì II",range:"Unit 11–15",units:[11,12,13,14,15],color:"linear-gradient(135deg,#10b981,#0ea5e9)",
  passage:"Hi. I'm Hoa. I live in Le Loi Street. It's busy and noisy. My father is a farmer. He works on a farm. My mother is a nurse. She works in a hospital. She has long hair. In the evening, I help with the cooking. On Saturdays, we go to the cinema.",
  tf:[["Hoa's street is quiet.",false],["Her father is a farmer.",true],["Her mother works in a factory.",false],["Hoa helps with the cooking in the evening.",true],["They go to the cinema on Saturdays.",true]]},
 {id:"ck2",name:"Cuối học kì II",range:"Unit 11–20",units:[11,12,13,14,15,16,17,18,19,20],color:"linear-gradient(135deg,#f59e0b,#ef4444)",
  passage:"Hello. I'm Tom. I live in a quiet village. It was rainy last weekend. The bookshop is opposite my house. I like lions because they roar loudly. Now I'm at summer camp. My friends are singing songs and I'm taking a photo.",
  tf:[["Tom lives in a noisy city.",false],["It was rainy last weekend.",true],["The bookshop is behind his house.",false],["He likes lions.",true],["His friends are playing tug of war.",false]]}
];
const PARTS=["Nghe","Từ vựng","Mẫu câu","Đọc hiểu"];
let X=null, TICK=null;
const grpOf=q=>q.split(" ").slice(0,2).join(" ").toLowerCase();
function buildExam(e){
  const W=uniqW(e.units.flatMap(i=>UNITS[i-1].words)), S=e.units.flatMap(i=>UNITS[i-1].sent);
  const tg=pick(W,10), qs=[];
  const pics=(t)=>{const o=pick(W.filter(w=>w[0]!==t[0]&&w[2]!==t[2]),3);return STILL?[t,...o]:shuffle([t,...o]);};
  tg.slice(0,5).forEach(t=>qs.push({p:0,kind:"listen",t,opts:pics(t),ans:null}));
  tg.slice(5,10).forEach(t=>qs.push({p:1,kind:"word",t,opts:pics(t),ans:null}));
  pick(S,5).forEach(sn=>{const g=grpOf(sn[0]);const d=pick(S.filter(x=>grpOf(x[0])!==g&&x[1]!==sn[1]).map(x=>x[1]).filter((v,i,a)=>a.indexOf(v)===i),2);
    const o=STILL?[sn[1],...d]:shuffle([sn[1],...d]);qs.push({p:2,kind:"sent",q:sn[0],pic:sn[2],t:sn[1],opts:o,ans:null});});
  e.tf.forEach(([st,v])=>qs.push({p:3,kind:"tf",q:st,t:v?"True":"False",opts:["True","False"],ans:null}));
  return {e,qs,i:0,left:35*60,done:false};
}
function stopTick(){if(TICK){clearInterval(TICK);TICK=null;}}
const fmt=t=>`${String(Math.floor(t/60)).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`;
function viewExams(){
  stopTick();
  $("#app").innerHTML=`<div class="bar"><button class="back" onclick="go('#map')">← Bản đồ</button><div class="title">🏆 Đảo Thi Thử</div></div>
  <div class="panel">
   <div class="unit-head"><div class="big">📝</div><div><h2>Chọn đề thi thử</h2><div class="sub">20 câu · 35 phút · thang điểm 10 · mỗi lần làm câu hỏi được trộn lại</div></div></div>
   <div class="exams">${EXAMS.map(e=>`<button class="excard" style="background:${e.color}" onclick="go('#thi-lam&e=${e.id}')"><span style="font-size:1.8rem">📝</span><b>${e.name}</b><span>${e.range}</span><span class="best">${store["exam:"+e.id]!=null?"Điểm cao nhất: "+String(store["exam:"+e.id]).replace(".",","):"Chưa làm"}</span></button>`).join("")}</div>
   <div class="patterns"><h3>📋 Đề gồm 4 phần</h3>
    <div class="pat">🎧 <b>Phần 1 – Nghe</b>: nghe từ, chọn hình đúng (5 câu)</div>
    <div class="pat">🖼️ <b>Phần 2 – Từ vựng</b>: nhìn hình, chọn từ đúng (5 câu)</div>
    <div class="pat">💬 <b>Phần 3 – Mẫu câu</b>: chọn câu trả lời đúng (5 câu)</div>
    <div class="pat">📖 <b>Phần 4 – Đọc hiểu</b>: đọc đoạn văn, chọn True / False (5 câu)</div></div>
  </div>`;
}
function startExam(id){
  const e=EXAMS.find(x=>x.id===id)||EXAMS[0];
  X=buildExam(e); renderExam();
  stopTick(); if(!STILL) TICK=setInterval(()=>{X.left--; const t=document.getElementById("tm"); if(t){t.textContent="⏱ "+fmt(X.left); t.classList.toggle("low",X.left<300);} if(X.left<=0){stopTick(); submitExam();}},1000);
}
function renderExam(){
  const q=X.qs[X.i], n=X.qs.length, L="ABCD";
  let body="";
  if(q.kind==="listen"){
    const v=canSpeak()||STILL;
    body=`<div class="ask">${v?`<button class="bigspk" id="play" aria-label="Nghe">🔊</button><div class="q" style="color:#fff">Nghe và chọn hình đúng</div>`:`<div class="qbubble">Máy chưa có giọng đọc · Từ: <b>${esc(q.t[0])}</b></div>`}</div>
    <div class="opts">${q.opts.map((o,k)=>`<button class="opt ${q.ans===k?"sel":""}" data-k="${k}"><div class="pic">${pic(o[2])}</div><div class="w">${L[k]}</div></button>`).join("")}</div>`;
  } else if(q.kind==="word"){
    body=`<div class="panel" style="text-align:center"><div class="pic lg">${pic(q.t[2])}</div><div class="q">Chọn từ đúng với hình:</div>
    <div class="aopts">${q.opts.map((o,k)=>`<button class="aopt ${q.ans===k?"sel":""}" data-k="${k}"><span class="L">${L[k]}</span>${esc(o[0])}</button>`).join("")}</div></div>`;
  } else if(q.kind==="sent"){
    body=`<div class="panel" style="text-align:center"><div class="pic lg">${pic(q.pic)}</div><div class="qbubble">❓ ${esc(q.q)} <button class="spk" aria-label="Nghe" onclick='say(${A(q.q)})'>🔊</button></div>
    <div class="aopts">${q.opts.map((o,k)=>`<button class="aopt ${q.ans===k?"sel":""}" data-k="${k}"><span class="L">${L[k]}</span>${esc(o)}</button>`).join("")}</div></div>`;
  } else {
    body=`<div class="panel"><div class="passage">📖 ${esc(X.e.passage)}</div><div class="q">${esc(q.q)}</div>
    <div class="aopts">${q.opts.map((o,k)=>`<button class="aopt ${q.ans===k?"sel":""}" data-k="${k}"><span class="L">${o==="True"?"✔":"✘"}</span>${o==="True"?"True (Đúng)":"False (Sai)"}</button>`).join("")}</div></div>`;
  }
  $("#app").innerHTML=`<div class="bar"><button class="back" onclick="go('#thi')">← Đề</button><div class="title">📝 ${X.e.name}</div><div class="prog"><i style="width:${X.qs.filter(x=>x.ans!=null).length/n*100}%"></i></div></div>
  <div class="exhead"><span class="part">Phần ${q.p+1} · ${PARTS[q.p]}</span><span class="qnum" style="color:#fff">Câu ${X.i+1}/${n}</span><span class="timer ${X.left<300?"low":""}" id="tm">⏱ ${fmt(X.left)}</span></div>
  ${body}
  <div class="rowbtn"><button class="navb" id="prev" ${X.i?"":"disabled style='opacity:.4'"}>◀ Câu trước</button>${X.i<n-1?`<button class="navb" id="nxt">Câu sau ▶</button>`:`<button class="next" id="sub" style="margin:0">📤 Nộp bài</button>`}</div>
  <div class="dots">${X.qs.map((x,k)=>`<button class="dot ${x.ans!=null?"done":""} ${k===X.i?"cur":""}" data-j="${k}">${k+1}</button>`).join("")}</div>`;
  if(q.kind==="listen"&&$("#play")){$("#play").onclick=()=>say(q.t[0]); if(!STILL&&q.ans==null)setTimeout(()=>say(q.t[0]),250);}
  document.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{q.ans=+b.dataset.k; if(X.i<n-1){X.i++;} renderExam();});
  document.querySelectorAll(".dot").forEach(b=>b.onclick=()=>{X.i=+b.dataset.j;renderExam();});
  $("#prev").onclick=()=>{if(X.i){X.i--;renderExam();}};
  if($("#nxt"))$("#nxt").onclick=()=>{X.i++;renderExam();};
  if($("#sub"))$("#sub").onclick=()=>{const miss=X.qs.filter(x=>x.ans==null).length;
    if(!miss) return submitExam();
    const m=document.createElement("div");m.className="modal";m.innerHTML=`<div><div style="font-size:2rem">🤔</div><p style="font-weight:800">Còn ${miss} câu chưa làm. Nộp luôn không?</p><div class="rowbtn"><button class="navb" id="mk">Làm tiếp</button><button class="next" id="mo" style="margin:0">Nộp bài</button></div></div>`;
    document.body.appendChild(m);$("#mk").onclick=()=>{m.remove();const j=X.qs.findIndex(x=>x.ans==null);X.i=j;renderExam();};$("#mo").onclick=()=>{m.remove();submitExam();};};
}
const isRight=q=>q.ans!=null&&(q.kind==="listen"||q.kind==="word"? q.opts[q.ans]===q.t : q.opts[q.ans]===q.t);
const ansTxt=(q,k)=>k==null?"(bỏ trống)":(q.kind==="listen"||q.kind==="word")?q.opts[k][0]:q.opts[k];
function submitExam(){
  stopTick(); X.done=true;
  const ok=X.qs.filter(isRight).length, sc=ok*0.5;
  const k="exam:"+X.e.id; if(store[k]==null||store[k]<sc){store[k]=sc;try{localStorage.setItem(KEY,JSON.stringify(store))}catch(e){}}
  go("#thi-kq&e="+X.e.id);
}
function viewExamResult(p){
  if(!X||!X.done){ if(!p.mau) return go("#thi"); X=buildExam(EXAMS.find(x=>x.id===p.e)||EXAMS[0]); X.qs.forEach((q,i)=>{const r=q.opts.findIndex(o=>o===q.t); q.ans=(i%5===3)?(r+1)%q.opts.length:r;}); X.left=12*60+5; X.done=true; }
  const ok=X.qs.filter(isRight).length, sc=ok*0.5, used=35*60-X.left;
  const msg=sc>=9?"Xuất sắc! 🏆":sc>=7?"Giỏi lắm! 🌟":sc>=5?"Khá rồi, cố thêm nhé! 👍":"Ôn lại rồi thi tiếp nhé! 💪";
  const d=new Date(), day=`${d.getDate()}/${d.getMonth()+1}/${d.getFullYear()}`;
  const wrong=X.qs.map((q,i)=>({q,i})).filter(o=>!isRight(o.q));
  $("#app").innerHTML=`<div class="bar"><button class="back" onclick="go('#thi')">← Đề</button><div class="title">Kết quả thi thử</div></div>
  <div class="panel result">${p.mau?`<div class="demo">DỮ LIỆU THỬ</div>`:""}
   <h2>${msg}</h2><div class="score10">${String(sc).replace(".",",")}<span style="font-size:1.4rem;color:#64748b"> / 10</span></div>
   <div class="line">Đúng ${ok}/20 câu · làm trong ${fmt(Math.max(0,used))}</div>
   <div class="pbars">${PARTS.map((nm,pi)=>{const qq=X.qs.filter(q=>q.p===pi),c=qq.filter(isRight).length;return `<div class="pbar"><span>${nm}</span><span class="tr"><i style="width:${c/qq.length*100}%"></i></span><span>${c}/${qq.length}</span></div>`;}).join("")}</div>
   <div class="receipt">📸 <b>Chụp màn hình này gửi cô nhé!</b><br>Đề: ${X.e.name} (${X.e.range})<br>Điểm: <b>${String(sc).replace(".",",")} / 10</b> · đúng ${ok}/20<br>Ngày: ${day}</div>
   ${wrong.length?`<div class="wrong"><h3 style="margin:6px 0">🔎 Xem lại câu sai</h3>${wrong.map(({q,i})=>`<div><b>Câu ${i+1}</b> (${PARTS[q.p]}) ${q.kind==="sent"||q.kind==="tf"?esc(q.q)+" → ":""}em chọn: <span style="color:#dc2626">${esc(ansTxt(q,q.ans))}</span> · đúng: <span style="color:#16a34a;font-weight:800">${esc(q.kind==="listen"||q.kind==="word"?q.t[0]:q.t)}</span></div>`).join("")}</div>`:""}
   <div class="rowbtn"><button class="next" onclick="go('#thi-lam&e=${X.e.id}&r=${Date.now()}')">↻ Làm đề mới</button><button class="next" style="background:#0ea5e9;box-shadow:0 4px 0 #0369a1" onclick="go('#thi')">Đề khác</button></div>
  </div>`;
  if(sc>=7)confetti();
}


