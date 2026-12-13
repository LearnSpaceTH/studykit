"use strict";
const subjects=["คณิตศาสตร์","วิทยาศาสตร์","ภาษาไทย","ภาษาอังกฤษ","สังคมศึกษา","ประวัติศาสตร์","สุขศึกษา","คอมพิวเตอร์","ภูมิศาสตร์","ศิลปะ","ดนตรี","การงานอาชีพ"];
// รูปแบบข้อมูล: วิชา, ระดับ, คำถาม, ตัวเลือก, ลำดับคำตอบที่ถูก (เริ่มจาก 0), คำอธิบาย
const quizData=[
["คณิตศาสตร์","easy","8 × 7 มีค่าเท่าใด?",["54","56","58","64"],1,"8 คูณ 7 เท่ากับ 56."],
["คณิตศาสตร์","easy","เศษส่วน 1/2 เท่ากับทศนิยมใด?",["0.2","0.25","0.5","1.5"],2,"1 หาร 2 เท่ากับ 0.5."],
["คณิตศาสตร์","medium","สี่เหลี่ยมผืนผ้ากว้าง 5 ซม. ยาว 8 ซม. มีพื้นที่เท่าใด?",["13","26","40","80"],2,"พื้นที่ = กว้าง × ยาว = 40 ตารางเซนติเมตร."],
["คณิตศาสตร์","hard","ถ้า 3x + 5 = 20 แล้ว x เท่ากับเท่าใด?",["3","5","7","8"],1,"3x = 15 ดังนั้น x = 5."],
["วิทยาศาสตร์","easy","พืชสร้างอาหารด้วยกระบวนการใด?",["การหายใจ","การสังเคราะห์ด้วยแสง","การระเหย","การย่อยอาหาร"],1,"พืชใช้พลังงานแสงในการสังเคราะห์ด้วยแสง."],
["วิทยาศาสตร์","easy","น้ำบริสุทธิ์เดือดที่อุณหภูมิประมาณเท่าใดที่ระดับน้ำทะเล?",["0°C","50°C","100°C","150°C"],2,"ประมาณ 100°C ที่ความดันบรรยากาศ 1 atm."],
["วิทยาศาสตร์","medium","อวัยวะใดทำหน้าที่สูบฉีดเลือด?",["ปอด","หัวใจ","ตับ","ไต"],1,"หัวใจทำหน้าที่สูบฉีดเลือดไปทั่วร่างกาย."],
["วิทยาศาสตร์","hard","หน่วย SI ของกระแสไฟฟ้าคือข้อใด?",["โวลต์","วัตต์","แอมแปร์","โอห์ม"],2,"แอมแปร์เป็นหน่วย SI ของกระแสไฟฟ้า."],
["ภาษาไทย","easy","คำใดเป็นคำนาม?",["วิ่ง","สวย","โรงเรียน","อย่างรวดเร็ว"],2,"โรงเรียนเป็นคำนาม."],
["ภาษาไทย","easy","คำตรงข้ามของ “ขยัน” คือข้อใด?",["อดทน","เกียจคร้าน","ตั้งใจ","พยายาม"],1,"เกียจคร้านมีความหมายตรงข้ามกับขยัน."],
["ภาษาไทย","medium","ประโยคใดเป็นประโยคคำถาม?",["วันนี้อากาศดี","คุณจะไปไหน","ฉันอ่านหนังสือ","กรุณาปิดประตู"],1,"คุณจะไปไหน เป็นประโยคคำถาม."],
["ภาษาไทย","hard","ข้อใดเป็นคำซ้อน?",["บ้านเรือน","รถไฟ","น้ำปลา","ลูกเสือ"],0,"บ้านเรือนเป็นคำซ้อน."],
["ภาษาอังกฤษ","easy","คำว่า Apple แปลว่าอะไร?",["ส้ม","กล้วย","แอปเปิล","องุ่น"],2,"Apple หมายถึง แอปเปิล."],
["ภาษาอังกฤษ","easy","ข้อใดเป็นคำทักทายภาษาอังกฤษตอนเช้า?",["Good morning","Good night","Thank you","Sorry"],0,"Good morning ใช้ทักทายในตอนเช้า."],
["ภาษาอังกฤษ","medium","She ___ a student.",["am","are","is","be"],2,"ประธาน She ใช้ is."],
["ภาษาอังกฤษ","hard","beautiful หมายถึงข้อใด?",["รวดเร็ว","สวยงาม","อันตราย","เงียบสงบ"],1,"Beautiful หมายถึง สวยงาม."],
["สังคมศึกษา","easy","ประเทศไทยปกครองด้วยระบอบใด?",["สมบูรณาญาสิทธิราชย์","ประชาธิปไตยอันมีพระมหากษัตริย์ทรงเป็นประมุข","เผด็จการทหาร","สาธารณรัฐ"],1,"ประเทศไทยมีระบอบประชาธิปไตยอันมีพระมหากษัตริย์ทรงเป็นประมุข."],
["สังคมศึกษา","easy","วันใดระลึกถึงการประสูติ ตรัสรู้ และปรินิพพานของพระพุทธเจ้า?",["มาฆบูชา","วิสาขบูชา","อาสาฬหบูชา","เข้าพรรษา"],1,"วันวิสาขบูชาเกี่ยวข้องกับเหตุการณ์สำคัญทั้งสาม."],
["สังคมศึกษา","medium","ข้อใดเป็นหน้าที่ของพลเมือง?",["เคารพกฎหมาย","ทำลายทรัพย์สินสาธารณะ","ละเมิดสิทธิผู้อื่น","หลีกเลี่ยงกฎจราจร"],0,"พลเมืองควรเคารพกฎหมายและสิทธิของผู้อื่น."],
["สังคมศึกษา","hard","หลักการแบ่งแยกอำนาจโดยทั่วไปแบ่งเป็นกี่ฝ่าย?",["2 ฝ่าย","3 ฝ่าย","4 ฝ่าย","5 ฝ่าย"],1,"แบ่งเป็นฝ่ายนิติบัญญัติ บริหาร และตุลาการ."],
["ประวัติศาสตร์","easy","หลักฐานใดเป็นหลักฐานลายลักษณ์อักษร?",["เครื่องปั้นดินเผา","จารึก","โครงกระดูก","เครื่องมือหิน"],1,"จารึกมีข้อความบันทึกเป็นลายลักษณ์อักษร."],
["ประวัติศาสตร์","easy","กรุงศรีอยุธยาเป็นราชธานีประมาณกี่ปี?",["117 ปี","217 ปี","417 ปี","617 ปี"],2,"อยุธยาเป็นราชธานีประมาณ 417 ปี."],
["ประวัติศาสตร์","medium","พ่อขุนรามคำแหงมหาราชเกี่ยวข้องกับอาณาจักรใด?",["ล้านนา","สุโขทัย","อยุธยา","ธนบุรี"],1,"พระองค์เป็นกษัตริย์สำคัญแห่งอาณาจักรสุโขทัย."],
["ประวัติศาสตร์","hard","สิ่งใดช่วยศึกษาวิถีชีวิตผู้คนในอดีตจากการขุดค้น?",["หลักฐานโบราณคดี","พยากรณ์อากาศ","ข่าวปัจจุบัน","แผนที่ดาวเทียมปัจจุบัน"],0,"โบราณวัตถุและแหล่งโบราณคดีช่วยศึกษาชีวิตในอดีต."],
["สุขศึกษา","easy","การออกกำลังกายสม่ำเสมอมีประโยชน์อย่างไร?",["ทำให้ร่างกายแข็งแรง","ทำให้นอนน้อยลงเสมอ","ทำให้ไม่ต้องกินอาหาร","ทำให้ไม่ต้องพักผ่อน"],0,"ช่วยเสริมสร้างสุขภาพและความแข็งแรง."],
["สุขศึกษา","easy","อาหารหลักของไทยแบ่งเป็นกี่หมู่?",["3 หมู่","4 หมู่","5 หมู่","6 หมู่"],2,"อาหารหลักของไทยแบ่งเป็น 5 หมู่."],
["สุขศึกษา","medium","เมื่อพบแผลถลอกเล็กน้อย ควรทำสิ่งใดก่อน?",["ใช้มือสกปรกจับแผล","ล้างแผลด้วยน้ำสะอาด","ทาสีลงบนแผล","ปิดแผลโดยไม่ทำความสะอาด"],1,"ควรล้างสิ่งสกปรกออกด้วยน้ำสะอาดก่อนดูแลแผล."],
["สุขศึกษา","hard","การนอนหลับมีบทบาทสำคัญต่อสิ่งใด?",["การฟื้นฟูร่างกายและสมอง","การหยุดทำงานของสมองถาวร","การทดแทนอาหารทุกชนิด","การทำให้ไม่ต้องออกกำลังกาย"],0,"การนอนช่วยให้ร่างกายและสมองฟื้นตัว."],
["คอมพิวเตอร์","easy","อุปกรณ์ใดใช้พิมพ์ข้อความเข้าสู่คอมพิวเตอร์?",["จอภาพ","แป้นพิมพ์","ลำโพง","เครื่องพิมพ์"],1,"แป้นพิมพ์เป็นอุปกรณ์รับข้อมูล."],
["คอมพิวเตอร์","easy","เว็บเบราว์เซอร์ใช้ทำอะไร?",["เปิดเว็บไซต์","ซักผ้า","ชาร์จแบตเตอรี่","วาดลงกระดาษ"],0,"เว็บเบราว์เซอร์ใช้เข้าถึงหน้าเว็บไซต์."],
["คอมพิวเตอร์","medium","รหัสผ่านที่ปลอดภัยควรมีลักษณะอย่างไร?",["ใช้ 123456","ใช้วันเกิดอย่างเดียว","ยาวและคาดเดายาก","ใช้ชื่อเล่นอย่างเดียว"],2,"รหัสผ่านที่ยาวและคาดเดายากช่วยเพิ่มความปลอดภัย."],
["คอมพิวเตอร์","hard","HTML ใช้ทำหน้าที่หลักใดในการสร้างเว็บไซต์?",["กำหนดโครงสร้างเนื้อหา","จ่ายไฟให้คอมพิวเตอร์","ป้องกันไวรัสทั้งหมด","เพิ่มความเร็วอินเทอร์เน็ต"],0,"HTML ใช้กำหนดโครงสร้างและเนื้อหาของหน้าเว็บ."],
["ภูมิศาสตร์","easy","โลกมีลักษณะใกล้เคียงรูปทรงใด?",["ทรงกระบอก","ทรงกลมแป้นเล็กน้อย","ทรงลูกบาศก์","ทรงกรวย"],1,"โลกมีลักษณะเป็นทรงกลมแป้นเล็กน้อยบริเวณขั้ว."],
["ภูมิศาสตร์","easy","ดวงอาทิตย์ขึ้นทางทิศใดโดยทั่วไป?",["เหนือ","ใต้","ตะวันออก","ตะวันตก"],2,"ดวงอาทิตย์ขึ้นทางทิศตะวันออกโดยทั่วไป."],
["ภูมิศาสตร์","medium","เครื่องมือใดใช้แสดงตำแหน่งและลักษณะพื้นที่บนโลก?",["แผนที่","นาฬิกาจับเวลา","เครื่องชั่ง","กล้องจุลทรรศน์"],0,"แผนที่แสดงตำแหน่งและข้อมูลลักษณะพื้นที่."],
["ภูมิศาสตร์","hard","เส้นศูนย์สูตรแบ่งโลกออกเป็นซีกใด?",["ซีกตะวันออกและตะวันตก","ซีกเหนือและใต้","ซีกบกและน้ำ","ซีกฤดูร้อนและหนาว"],1,"เส้นศูนย์สูตรแบ่งโลกเป็นซีกเหนือและซีกใต้."],
["ศิลปะ","easy","แม่สีในระบบสีวัตถุแบบดั้งเดิมคือสีใด?",["แดง เหลือง น้ำเงิน","เขียว ม่วง ส้ม","ดำ ขาว เทา","ชมพู ฟ้า น้ำตาล"],0,"แม่สีแบบดั้งเดิมคือแดง เหลือง และน้ำเงิน."],
["ศิลปะ","easy","งานปั้นดินเหนียวเป็นงานศิลปะประเภทใด?",["จิตรกรรม","ประติมากรรม","วรรณกรรม","นาฏศิลป์"],1,"การปั้นเป็นการสร้างรูปทรงสามมิติ."],
["ศิลปะ","medium","ทัศนธาตุใดใช้แสดงขอบเขตหรือแนวทางในงานศิลป์?",["เส้น","กลิ่น","เสียง","รส"],0,"เส้นเป็นองค์ประกอบพื้นฐานในงานศิลป์."],
["ศิลปะ","hard","สีคู่ตรงข้ามของสีแดงในวงล้อสีแบบดั้งเดิมคือสีใด?",["ส้ม","ม่วง","เขียว","เหลือง"],2,"สีเขียวอยู่ตรงข้ามกับสีแดงในวงล้อสีแบบดั้งเดิม."],
["ดนตรี","easy","เครื่องดนตรีชนิดใดเป็นเครื่องสาย?",["กลอง","ขลุ่ย","กีตาร์","ฉิ่ง"],2,"กีตาร์สร้างเสียงจากการสั่นของสาย."],
["ดนตรี","easy","จังหวะในดนตรีเกี่ยวข้องกับสิ่งใด?",["การจัดเวลาเสียง","สีของเครื่องดนตรี","กลิ่นของห้อง","ขนาดเวที"],0,"จังหวะเกี่ยวข้องกับการจัดระยะเวลาและรูปแบบเสียง."],
["ดนตรี","medium","เครื่องดนตรีไทยชนิดใดเป็นเครื่องตี?",["ระนาดเอก","ซอด้วง","ขลุ่ยเพียงออ","จะเข้"],0,"ระนาดเอกเป็นเครื่องดนตรีประเภทเครื่องตี."],
["ดนตรี","hard","โน้ตตัวกลมมีค่าเท่ากับโน้ตตัวดำกี่ตัว?",["1 เท่า","2 เท่า","4 เท่า","8 เท่า"],2,"โน้ตตัวกลมมีค่าเท่ากับโน้ตตัวดำ 4 ตัวในระบบพื้นฐาน."],
["การงานอาชีพ","easy","ก่อนทำอาหารควรทำสิ่งใด?",["ล้างมือให้สะอาด","ใช้ภาชนะสกปรก","วางอาหารบนพื้น","ไม่ต้องตรวจวัตถุดิบ"],0,"การล้างมือช่วยลดการปนเปื้อนในอาหาร."],
["การงานอาชีพ","easy","การจัดโต๊ะอ่านหนังสือให้เป็นระเบียบช่วยเรื่องใด?",["ค้นหาของได้ง่ายขึ้น","ทำให้หนังสือหายเร็วขึ้น","ทำให้แสงลดลง","ทำให้ทำงานช้าลงเสมอ"],0,"พื้นที่เป็นระเบียบช่วยให้หยิบอุปกรณ์ได้สะดวก."],
["การงานอาชีพ","medium","ข้อใดเป็นการใช้ไฟฟ้าอย่างประหยัด?",["เปิดไฟทิ้งไว้","ปิดไฟเมื่อไม่ใช้งาน","เปิดเครื่องใช้ทุกชิ้นพร้อมกัน","เปิดแอร์โดยเปิดหน้าต่าง"],1,"ปิดไฟเมื่อไม่ใช้งานช่วยลดการใช้พลังงาน."],
["การงานอาชีพ","hard","การวางแผนงานก่อนลงมือทำมีประโยชน์อย่างไร?",["ช่วยกำหนดขั้นตอนและเวลา","ทำให้งานไม่มีเป้าหมาย","เพิ่มความสับสน","ทำให้ไม่ต้องตรวจงาน"],0,"การวางแผนช่วยจัดลำดับขั้นตอนและบริหารเวลา."]
];

const MAX_CALC_LEN=200;
const MAX_CALC_DEPTH=32;
const MAX_PLAN_LEN=200;
const MAX_PLANS=200;
const MAX_NOTE_TITLE_LEN=120;
const MAX_NOTE_BODY_LEN=5000;
const MAX_NOTES=200;
const MAX_TEXT_LEN=50000;
const MAX_STORAGE_CHARS=1500000;
const MAX_IMPORT_BYTES=2*1024*1024;
const MAX_IMPORT_CHARS=1500000;

const $=id=>document.getElementById(id);

function el(tag,props,children){
 const node=document.createElement(tag);
 if(props){
  for(const [k,v] of Object.entries(props)){
   if(k==="className")node.className=v;
   else if(k==="textContent")node.textContent=v;
   else if(k==="dataset"&&v&&typeof v==="object"){
    for(const [dk,dv] of Object.entries(v))node.dataset[dk]=String(dv);
   }else node.setAttribute(k,String(v));
  }
 }
 if(Array.isArray(children)){
  children.forEach(c=>{if(c!==null&&c!==undefined)node.appendChild(typeof c==="string"?document.createTextNode(c):c);});
 }
 return node;
}

function isStorageAccessError(err){
 if(!err)return false;
 if(err.name==="SecurityError")return true;
 const msg=typeof err.message==="string"?err.message.toLowerCase():"";
 return msg.includes("localstorage")||msg.includes("storage")||msg.includes("access is denied");
}

function safeReadRaw(key){
 try{
  return{ok:true,raw:localStorage.getItem(key),storageError:false};
 }catch(err){
  return{ok:false,raw:null,storageError:isStorageAccessError(err)};
 }
}

function validatePlanItem(item){
 if(typeof item!=="string")return{value:null,truncated:false};
 const trimmed=item.trim();
 if(!trimmed)return{value:null,truncated:false};
 return{
  value:trimmed.slice(0,MAX_PLAN_LEN),
  truncated:trimmed.length>MAX_PLAN_LEN
 };
}

function validateNoteItem(item){
 if(!item||typeof item!=="object"||Array.isArray(item))return{value:null,truncated:false};
 if(typeof item.title!=="string"||typeof item.body!=="string")return{value:null,truncated:false};
 const rawTitle=item.title.trim();
 const rawBody=item.body.trim();
 if(!rawTitle||!rawBody)return{value:null,truncated:false};
 return{
  value:{
   title:rawTitle.slice(0,MAX_NOTE_TITLE_LEN),
   body:rawBody.slice(0,MAX_NOTE_BODY_LEN)
  },
  truncated:rawTitle.length>MAX_NOTE_TITLE_LEN||rawBody.length>MAX_NOTE_BODY_LEN
 };
}

function safeLoadArray(key,validator,maxItems){
 const limit=Number.isInteger(maxItems)&&maxItems>0?maxItems:200;
 const maxInspect=limit*5;
 const rawRes=safeReadRaw(key);
 if(!rawRes.ok){
  return{
   data:[],
   corrupted:false,
   oversized:false,
   truncated:false,
   hadTruncatedItem:false,
   storageError:true,
   protectExisting:true,
   errorMessage:rawRes.storageError
    ?"ไม่สามารถเข้าถึงพื้นที่จัดเก็บข้อมูลของเบราว์เซอร์ได้ (เช่น โหมดส่วนตัวหรือเบราว์เซอร์บล็อก Storage)"
    :"ไม่สามารถอ่านข้อมูลจากพื้นที่จัดเก็บข้อมูลของเบราว์เซอร์ได้"
  };
 }
 const raw=rawRes.raw;
 if(raw===null||raw===""){
  return{data:[],corrupted:false,oversized:false,truncated:false,hadTruncatedItem:false,storageError:false,protectExisting:false,errorMessage:""};
 }
 if(typeof raw!=="string"||raw.length>MAX_STORAGE_CHARS){
  return{
   data:[],
   corrupted:false,
   oversized:true,
   truncated:false,
   hadTruncatedItem:false,
   storageError:false,
   protectExisting:true,
   errorMessage:`ข้อมูลเดิมใน ${key} มีขนาดเกินขีดจำกัดที่ปลอดภัย (${MAX_STORAGE_CHARS.toLocaleString("th-TH")} ตัวอักษร) ระบบจึงไม่โหลดเข้าสู่หน่วยความจำและยังคงรักษาข้อมูลเดิมไว้ (กรุณาส่งออกข้อมูลสำรองก่อนดำเนินการ)`
  };
 }
 try{
  const parsed=JSON.parse(raw);
  if(!Array.isArray(parsed)){
   return{
    data:[],
    corrupted:true,
    oversized:false,
    truncated:false,
    hadTruncatedItem:false,
    storageError:false,
    protectExisting:true,
    errorMessage:"พบข้อมูลเดิมในอุปกรณ์ผิดรูปแบบ (ไม่ใช่รายการแบบ Array) ระบบยังคงรักษาข้อมูลเดิมไว้และระงับการบันทึกทับอัตโนมัติ"
   };
  }
  const valid=[];
  let hadInvalid=false;
  let hadTruncatedItem=false;
  let truncated=false;
  for(let i=0;i<parsed.length;i++){
   if(valid.length>=limit||i>=maxInspect){
    truncated=true;
    break;
   }
   const res=validator(parsed[i]);
   if(res&&res.value!==null){
    valid.push(res.value);
    if(res.truncated)hadTruncatedItem=true;
   }else{
    hadInvalid=true;
   }
  }
  // ป้องกันการเขียนทับข้อมูลเดิมโดยอัตโนมัติทุกกรณีที่มีการกรอง ตัดทอน หรือข้อมูลเกินกำหนด
  const protectExisting=truncated||hadInvalid||hadTruncatedItem;
  let errorMessage="";
  if(truncated){
   errorMessage=`พบข้อมูลเดิมมากกว่า ${limit} รายการ ระบบโหลดเฉพาะ ${valid.length} รายการแรกเข้าสู่หน่วยความจำ และระงับการบันทึกทับอัตโนมัติเพื่อรักษาข้อมูลเดิมทั้งหมดไว้ (แนะนำให้ส่งออกข้อมูลสำรอง JSON ก่อน)`;
  }else if(hadInvalid&&valid.length===0){
   errorMessage="ข้อมูลเดิมทั้งหมดผิดรูปแบบหรือไม่สมบูรณ์ ระบบไม่สามารถกู้คืนได้และยังคงรักษาข้อมูลเดิมไว้โดยไม่ลบทิ้ง";
  }else if(hadInvalid&&hadTruncatedItem){
   errorMessage="พบข้อมูลเดิมบางส่วนผิดรูปแบบและบางรายการยาวเกินขีดจำกัด ระบบแสดงเฉพาะข้อมูลที่ปลอดภัยและระงับการบันทึกทับอัตโนมัติเพื่อไม่ให้ข้อมูลต้นฉบับสูญหาย";
  }else if(hadInvalid){
   errorMessage="พบข้อมูลเดิมมีรายการที่ถูกต้องและรายการผิดรูปแบบปะปนกัน ระบบแสดงเฉพาะรายการที่ถูกต้องและระงับการบันทึกทับอัตโนมัติเพื่อรักษาข้อมูลต้นฉบับไว้";
  }else if(hadTruncatedItem){
   errorMessage="พบข้อมูลเดิมบางรายการยาวเกินขีดจำกัดและถูกตัดทอนสำหรับแสดงผล ระบบจึงระงับการบันทึกทับอัตโนมัติเพื่อรักษาข้อความต้นฉบับในอุปกรณ์ไว้";
  }
  return{
   data:valid,
   corrupted:hadInvalid,
   oversized:false,
   truncated,
   hadTruncatedItem,
   storageError:false,
   protectExisting,
   errorMessage
  };
 }catch{
  return{
   data:[],
   corrupted:true,
   oversized:false,
   truncated:false,
   hadTruncatedItem:false,
   storageError:false,
   protectExisting:true,
   errorMessage:"พบข้อมูล JSON เดิมในอุปกรณ์ผิดรูปแบบ ระบบไม่สามารถอ่านได้และยังคงรักษาข้อมูลเดิมไว้โดยไม่ลบทิ้ง"
  };
 }
}

function safeSaveArray(key,arr){
 try{
  const payload=JSON.stringify(arr);
  if(payload.length>MAX_STORAGE_CHARS){
   return{ok:false,error:"ข้อมูลมีขนาดเกินขีดจำกัดที่ปลอดภัย ไม่สามารถบันทึกเพิ่มได้"};
  }
  localStorage.setItem(key,payload);
  return{ok:true,error:""};
 }catch(err){
  const isQuota=err&&((err.name==="QuotaExceededError")||(err.code===22)||(err.code===1014));
  return{ok:false,error:isQuota?"พื้นที่จัดเก็บในอุปกรณ์เต็ม ไม่สามารถบันทึกข้อมูลเพิ่มได้":"ไม่สามารถเข้าถึงพื้นที่จัดเก็บข้อมูลของเบราว์เซอร์ได้"};
 }
}

function safeEvaluateMath(expr){
 if(typeof expr!=="string"||!expr.trim()||expr.length>MAX_CALC_LEN)return null;
 if(!/^[0-9+\-*/().%\s]+$/.test(expr)||/\+\+|--/.test(expr))return null;
 const tokens=[];
 let i=0;
 while(i<expr.length){
  const ch=expr[i];
  if(/\s/.test(ch)){i++;continue;}
  if(/[0-9.]/.test(ch)){
   let numStr="",dots=0;
   while(i<expr.length&&/[0-9.]/.test(expr[i])){
    if(expr[i]===".")dots++;
    if(dots>1)return null;
    numStr+=expr[i++];
   }
   if(numStr===".")return null;
   const val=Number(numStr);
   if(!Number.isFinite(val))return null;
   tokens.push({type:"num",value:val});
   continue;
  }
  if("+-*/()%".includes(ch)){
   tokens.push({type:"op",value:ch});
   i++;
   continue;
  }
  return null;
 }
 if(!tokens.length)return null;
 let pos=0;
 const peek=()=>tokens[pos];
 const consume=()=>tokens[pos++];
 function parseExpr(depth){
  if(depth>MAX_CALC_DEPTH)throw new Error("depth");
  let left=parseTerm(depth);
  while(peek()&&peek().type==="op"&&(peek().value==="+"||peek().value==="-")){
   const op=consume().value;
   const right=parseTerm(depth);
   left=op==="+"?left+right:left-right;
   if(!Number.isFinite(left))throw new Error("range");
  }
  return left;
 }
 function parseTerm(depth){
  if(depth>MAX_CALC_DEPTH)throw new Error("depth");
  let left=parseFactor(depth);
  while(peek()&&peek().type==="op"&&(peek().value==="*"||peek().value==="/"||peek().value==="%")){
   const op=consume().value;
   const right=parseFactor(depth);
   if((op==="/"||op==="%")&&right===0)throw new Error("div0");
   left=op==="*"?left*right:op==="/"?left/right:left%right;
   if(!Number.isFinite(left))throw new Error("range");
  }
  return left;
 }
 function parseFactor(depth){
  if(depth>MAX_CALC_DEPTH)throw new Error("depth");
  const tok=peek();
  if(!tok)throw new Error("syntax");
  if(tok.type==="op"&&(tok.value==="+"||tok.value==="-")){
   consume();
   const val=parseFactor(depth+1);
   return tok.value==="-"?-val:val;
  }
  if(tok.type==="op"&&tok.value==="("){
   consume();
   const val=parseExpr(depth+1);
   const close=consume();
   if(!close||close.type!=="op"||close.value!==")")throw new Error("paren");
   return val;
  }
  if(tok.type==="num"){
   consume();
   return tok.value;
  }
  throw new Error("syntax");
 }
 try{
  const result=parseExpr(0);
  if(pos!==tokens.length||!Number.isFinite(result))return null;
  return result===0?0:result;
 }catch{
  return null;
 }
}

const subjectList=$("subjectList");
const allInput=el("input",{type:"checkbox",id:"allSubjects",checked:"checked"});
subjectList.appendChild(el("label",{className:"subject"},[allInput," ทุกวิชา (12 วิชา)"]));
subjects.forEach(s=>{
 const cb=el("input",{type:"checkbox",className:"subjectCheck",value:s});
 subjectList.appendChild(el("label",{className:"subject"},[cb,` ${s}`]));
});
const allBox=$("allSubjects");
allBox.addEventListener("change",()=>{document.querySelectorAll(".subjectCheck").forEach(x=>{x.checked=false;});});
document.querySelectorAll(".subjectCheck").forEach(x=>x.addEventListener("change",()=>{if(x.checked)allBox.checked=false;if(![...document.querySelectorAll(".subjectCheck")].some(y=>y.checked))allBox.checked=true;}));
document.querySelectorAll(".tool").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".tool").forEach(x=>x.classList.toggle("active",x===b));document.querySelectorAll(".panel").forEach(x=>x.classList.toggle("active",x.id===b.dataset.panel));}));

let currentQuiz=[];
function startQuiz(){
 const chosen=allBox.checked?subjects:[...document.querySelectorAll(".subjectCheck:checked")].map(x=>x.value);
 const level=$("level").value,wanted=Number($("count").value);
 const pool=quizData.filter(q=>chosen.includes(q[0])&&(level==="all"||q[1]===level));
 const area=$("quizArea");
 area.textContent="";
 if(!pool.length){
  area.appendChild(el("div",{className:"result",textContent:"ไม่พบข้อสอบในตัวเลือกนี้ กรุณาเลือกวิชาอื่นหรือเลือกระดับคละระดับ"}));
  return;
 }
 for(let i=pool.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [pool[i],pool[j]]=[pool[j],pool[i]];
 }
 currentQuiz=pool.slice(0,wanted);
 area.appendChild(document.createElement("hr"));
 area.appendChild(el("h3",{textContent:`แบบทดสอบ (${currentQuiz.length} ข้อ)`}));
 if(currentQuiz.length<wanted){
  const noteBox=el("div",{className:"result"},[
   el("strong",{textContent:"แจ้งให้ทราบ:"}),
   ` คุณเลือก ${wanted} ข้อ แต่ตัวเลือกนี้มีข้อสอบจริง ${currentQuiz.length} ข้อ ระบบจึงเริ่มแบบทดสอบด้วย ${currentQuiz.length} ข้อครับ`
  ]);
  area.appendChild(noteBox);
 }else{
  area.appendChild(el("p",{className:"feedback",textContent:`มีข้อสอบ ${currentQuiz.length} ข้อ ตามจำนวนที่เลือก`}));
 }
 const form=el("form",{id:"quizForm"});
 currentQuiz.forEach((q,i)=>{
  const qBox=el("div",{className:"question",id:`q${i}`});
  qBox.appendChild(el("p",{textContent:`${i+1}. [${q[0]}] ${q[2]}`}));
  q[3].forEach((o,j)=>{
   const radio=el("input",{type:"radio",name:`answer${i}`,value:String(j)});
   qBox.appendChild(el("label",{className:"option"},[radio,` ${String.fromCharCode(65+j)}. ${o}`]));
  });
  qBox.appendChild(el("div",{className:"feedback",id:`fb${i}`}));
  form.appendChild(qBox);
 });
 form.appendChild(el("button",{className:"action",type:"submit",textContent:"ส่งคำตอบและตรวจคะแนน"}));
 area.appendChild(form);
 area.appendChild(el("div",{id:"quizResult"}));
 form.addEventListener("submit",gradeQuiz);
}
function gradeQuiz(e){
 e.preventDefault();let score=0;
 currentQuiz.forEach((q,i)=>{const picked=document.querySelector(`input[name="answer${i}"]:checked`),val=picked?Number(picked.value):-1,box=$("q"+i);
 box.querySelectorAll(".option").forEach((l,j)=>{if(j===q[4])l.classList.add("correct");if(j===val&&val!==q[4])l.classList.add("wrong");});
 if(val===q[4])score++;$("fb"+i).textContent=`เฉลย: ${q[3][q[4]]} — ${q[5]}`;
 });
 document.querySelectorAll("#quizForm input").forEach(x=>{x.disabled=true;});
 const submitBtn=document.querySelector('#quizForm button[type="submit"]');
 if(submitBtn)submitBtn.disabled=true;
 const pct=Math.round(score/currentQuiz.length*100);
 const summaryMsg=score===currentQuiz.length?"ยอดเยี่ยม! ตอบถูกทุกข้อ":score>=currentQuiz.length/2?"ทำได้ดี ลองทบทวนข้อที่ผิดอีกครั้ง":"ไม่เป็นไร ลองอ่านเฉลยแล้วฝึกใหม่อีกครั้ง";
 const resBox=$("quizResult");
 resBox.textContent="";
 const retryBtn=el("button",{className:"action",type:"button",id:"retryQuiz",textContent:"ทำชุดใหม่"});
 resBox.appendChild(el("div",{className:"result"},[
  el("strong",{textContent:`คะแนน ${score} / ${currentQuiz.length} (${pct}%)`}),
  document.createElement("br"),
  summaryMsg,
  document.createElement("br"),
  retryBtn
 ]));
 retryBtn.addEventListener("click",startQuiz);
}
function getAvailableQuestions(){
 const chosen=allBox.checked?subjects:[...document.querySelectorAll(".subjectCheck:checked")].map(x=>x.value);
 const level=$("level").value;
 return quizData.filter(q=>chosen.includes(q[0])&&(level==="all"||q[1]===level));
}
function updateQuizAvailability(){
 const chosen=allBox.checked?subjects:[...document.querySelectorAll(".subjectCheck:checked")].map(x=>x.value);
 const available=getAvailableQuestions().length;
 const wanted=Number($("count").value);
 const subjectText=allBox.checked?"ทุกวิชา":(chosen.length?chosen.join("、"):"ยังไม่ได้เลือกวิชา");
 let message=`${subjectText} • มีข้อสอบที่ตรงกับระดับความยากนี้ ${available} ข้อ`;
 if(!available) message+=" — กรุณาเลือกวิชาหรือระดับความยากใหม่";
 else if(available<wanted) message+=` — เลือก ${wanted} ข้อ แต่มีจริง ${available} ข้อ ระบบจะเริ่มด้วย ${available} ข้อ`;
 else message+=` — สามารถทำได้ ${wanted} ข้อตามที่เลือก`;
 $("quizAvailability").textContent=message;
}
document.querySelectorAll(".subjectCheck").forEach(x=>x.addEventListener("change",updateQuizAvailability));
allBox.addEventListener("change",updateQuizAvailability);
$("level").addEventListener("change",updateQuizAvailability);
$("count").addEventListener("change",updateQuizAvailability);
$("startQuiz").addEventListener("click",startQuiz);
updateQuizAvailability();

$("calcScore").addEventListener("click",()=>{
 const rawGot=$("got").value.trim(),rawTotal=$("total").value.trim();
 const a=Number(rawGot),b=Number(rawTotal);
 $("scoreResult").textContent=(rawGot===""||rawTotal===""||!Number.isFinite(a)||!Number.isFinite(b)||b<=0||a<0||a>b)?"กรุณากรอกคะแนนให้ถูกต้อง (คะแนนที่ได้ต้องไม่เกินคะแนนเต็ม)":`ได้ ${a} จาก ${b} คะแนน คิดเป็น ${(a/b*100).toFixed(2)}%`;
});

$("wordText").addEventListener("input",()=>{
 const val=$("wordText").value.slice(0,MAX_TEXT_LEN);
 const t=val.trim();
 const words=t?t.split(/\s+/u).length:0;
 $("wordResult").textContent=`ตัวอักษร ${val.length} | คำ/ส่วนที่คั่นด้วยช่องว่าง ${words}`;
});

$("doCalc").addEventListener("click",()=>{
 const s=$("calcInput").value.trim();
 if(!s){$("calcResult").textContent="กรุณาใส่โจทย์";return;}
 if(s.length>MAX_CALC_LEN){$("calcResult").textContent=`โจทย์ยาวเกินกำหนด (สูงสุด ${MAX_CALC_LEN} ตัวอักษร)`;return;}
 if(!/^[0-9+\-*/().%\s]+$/.test(s)){$("calcResult").textContent="กรุณาใช้เฉพาะตัวเลขและเครื่องหมาย + - * / % ( )";return;}
 const v=safeEvaluateMath(s);
 $("calcResult").textContent=v!==null?`ผลลัพธ์: ${v}`:"ไม่สามารถคำนวณโจทย์นี้ได้ (ตรวจสอบรูปแบบหรือการหารด้วยศูนย์)";
});

$("showTable").addEventListener("click",()=>{
 const n=Number($("tableNum").value);
 if(!Number.isInteger(n)||n<1||n>99){$("tableResult").textContent="กรุณาเลือกแม่สูตรคูณ 1–99";return;}
 $("tableResult").textContent=Array.from({length:12},(_,i)=>`${n} × ${i+1} = ${n*(i+1)}`).join("\n");
});

const planState=safeLoadArray("ls_plans",validatePlanItem,MAX_PLANS);
let plans=planState.data;
let planProtectExisting=planState.protectExisting;
if(planState.errorMessage)$("planFeedback").textContent=planState.errorMessage;

function renderPlanRecoveryActions(){
 const box=$("planRecoveryActions");
 if(!box)return;
 box.textContent="";
 if(planProtectExisting&&!planState.storageError&&plans.length>0){
  const btn=el("button",{className:"action secondary",type:"button",id:"recoverPlansBtn",textContent:`กู้คืนเฉพาะรายการที่อ่านได้ (${plans.length} รายการ)`});
  btn.addEventListener("click",()=>{
   const ok=confirm(`คำเตือน: แนะนำให้กด "ส่งออกข้อมูลสำรอง (JSON)" ก่อนดำเนินการ\n\nคุณยินยอมแทนที่ข้อมูล ls_plans เดิมด้วยรายการที่อ่านได้ ${plans.length} รายการหรือไม่?`);
   if(!ok)return;
   const res=safeSaveArray("ls_plans",plans);
   if(!res.ok){
    $("planFeedback").textContent=res.error;
    return;
   }
   planProtectExisting=false;
   $("planFeedback").textContent=`กู้คืนและบันทึกแผนการอ่าน ${plans.length} รายการเรียบร้อยแล้ว`;
   renderPlanRecoveryActions();
  });
  box.appendChild(btn);
 }
}

function renderPlans(){
 const list=$("planList");
 list.textContent="";
 if(!plans.length){
  list.appendChild(el("p",{className:"feedback",textContent:"ยังไม่มีรายการ"}));
  return;
 }
 plans.forEach((p,i)=>{
  const row=el("div",{className:"item"},[
   el("span",{textContent:p}),
   el("button",{type:"button",dataset:{delPlan:i},textContent:"ลบ"})
  ]);
  list.appendChild(row);
 });
}
$("addPlan").addEventListener("click",()=>{
 if(planProtectExisting){
  $("planFeedback").textContent=planState.errorMessage||"พบข้อมูลเดิมที่ไม่สามารถโหลดได้ครบ ระบบจึงระงับการบันทึกทับเพื่อรักษาข้อมูลเดิมไว้";
  return;
 }
 const v=$("planInput").value.trim();
 if(!v)return;
 if(v.length>MAX_PLAN_LEN){$("planFeedback").textContent=`ข้อความยาวเกินกำหนด (สูงสุด ${MAX_PLAN_LEN} ตัวอักษร)`;return;}
 if(plans.length>=MAX_PLANS){$("planFeedback").textContent=`บันทึกรายการได้สูงสุด ${MAX_PLANS} รายการ กรุณาลบรายการเก่าออกก่อน`;return;}
 plans.push(v);
 const res=safeSaveArray("ls_plans",plans);
 if(!res.ok){
  plans.pop();
  $("planFeedback").textContent=res.error;
  return;
 }
 $("planFeedback").textContent="";
 $("planInput").value="";
 renderPlans();
});
$("planList").addEventListener("click",e=>{
 const b=e.target.closest("[data-del-plan]");
 if(!b)return;
 if(planProtectExisting){
  $("planFeedback").textContent=planState.errorMessage||"พบข้อมูลเดิมที่ไม่สามารถโหลดได้ครบ ระบบจึงระงับการบันทึกทับเพื่อรักษาข้อมูลเดิมไว้";
  return;
 }
 const idx=Number(b.dataset.delPlan);
 if(!Number.isInteger(idx)||idx<0||idx>=plans.length)return;
 const removed=plans.splice(idx,1);
 const res=safeSaveArray("ls_plans",plans);
 if(!res.ok){
  plans.splice(idx,0,removed[0]);
  $("planFeedback").textContent=res.error;
  return;
 }
 $("planFeedback").textContent="";
 renderPlans();
});
renderPlanRecoveryActions();
renderPlans();

let answer=0;
function newGame(){
 const a=Math.floor(Math.random()*20)+1,b=Math.floor(Math.random()*20)+1,ops=["+","-","×"],op=ops[Math.floor(Math.random()*ops.length)];
 answer=op==="+"?a+b:op==="-"?a-b:a*b;
 $("gameQuestion").textContent=`${a} ${op} ${b} = ?`;
 $("gameAnswer").value="";
 $("gameResult").textContent="";
}
$("newGame").addEventListener("click",newGame);
$("checkGame").addEventListener("click",()=>{
 const raw=$("gameAnswer").value.trim();
 const val=Number(raw);
 $("gameResult").textContent=(raw===""||!Number.isFinite(val))?"กรุณาใส่คำตอบ":val===answer?"ถูกต้อง! เก่งมาก 🎉":`ยังไม่ถูก คำตอบที่ถูกคือ ${answer}`;
});

$("doSummary").addEventListener("click",()=>{
 const t=$("longText").value.trim().slice(0,MAX_TEXT_LEN);
 if(!t){$("summaryResult").textContent="กรุณาใส่ข้อความก่อน";return;}
 const rawCount=Number($("sentenceCount").value);
 const count=Number.isInteger(rawCount)&&rawCount>=1&&rawCount<=10?rawCount:2;
 const parts=t.match(/[^.!?。！？]+[.!?。！？]?/gu)||[t];
 $("summaryResult").textContent=parts.slice(0,count).join("").trim();
});

const noteState=safeLoadArray("ls_notes",validateNoteItem,MAX_NOTES);
let notes=noteState.data;
let noteProtectExisting=noteState.protectExisting;
if(noteState.errorMessage)$("noteFeedback").textContent=noteState.errorMessage;

function renderNoteRecoveryActions(){
 const box=$("noteRecoveryActions");
 if(!box)return;
 box.textContent="";
 if(noteProtectExisting&&!noteState.storageError&&notes.length>0){
  const btn=el("button",{className:"action secondary",type:"button",id:"recoverNotesBtn",textContent:`กู้คืนเฉพาะโน้ตที่อ่านได้ (${notes.length} รายการ)`});
  btn.addEventListener("click",()=>{
   const ok=confirm(`คำเตือน: แนะนำให้กด "ส่งออกข้อมูลสำรอง (JSON)" ก่อนดำเนินการ\n\nคุณยินยอมแทนที่ข้อมูล ls_notes เดิมด้วยโน้ตที่อ่านได้ ${notes.length} รายการหรือไม่?`);
   if(!ok)return;
   const res=safeSaveArray("ls_notes",notes);
   if(!res.ok){
    $("noteFeedback").textContent=res.error;
    return;
   }
   noteProtectExisting=false;
   $("noteFeedback").textContent=`กู้คืนและบันทึกโน้ต ${notes.length} รายการเรียบร้อยแล้ว`;
   renderNoteRecoveryActions();
  });
  box.appendChild(btn);
 }
}

function renderNotes(){
 const list=$("noteList");
 list.textContent="";
 if(!notes.length){
  list.appendChild(el("p",{className:"feedback",textContent:"ยังไม่มีโน้ต"}));
  return;
 }
 notes.forEach((n,i)=>{
  const bodySpan=document.createElement("span");
  const lines=n.body.split("\n");
  lines.forEach((line,idx)=>{
   bodySpan.appendChild(document.createTextNode(line));
   if(idx<lines.length-1)bodySpan.appendChild(document.createElement("br"));
  });
  const contentDiv=el("div",null,[
   el("strong",{textContent:n.title}),
   document.createElement("br"),
   bodySpan
  ]);
  const row=el("div",{className:"item"},[
   contentDiv,
   el("button",{type:"button",dataset:{delNote:i},textContent:"ลบ"})
  ]);
  list.appendChild(row);
 });
}
$("saveNote").addEventListener("click",()=>{
 if(noteProtectExisting){
  $("noteFeedback").textContent=noteState.errorMessage||"พบข้อมูลเดิมที่ไม่สามารถโหลดได้ครบ ระบบจึงระงับการบันทึกทับเพื่อรักษาข้อมูลเดิมไว้";
  return;
 }
 const title=$("noteTitle").value.trim(),body=$("noteBody").value.trim();
 if(!title||!body){alert("กรุณากรอกหัวข้อและเนื้อหา");return;}
 if(title.length>MAX_NOTE_TITLE_LEN||body.length>MAX_NOTE_BODY_LEN){
  $("noteFeedback").textContent=`หัวข้อสูงสุด ${MAX_NOTE_TITLE_LEN} ตัวอักษร และเนื้อหาสูงสุด ${MAX_NOTE_BODY_LEN} ตัวอักษร`;
  return;
 }
 
 if(notes.length>=MAX_NOTES){
  $("noteFeedback").textContent=`บันทึกโน้ตได้สูงสุด ${MAX_NOTES} รายการ กรุณาลบโน้ตเก่าออกก่อน`;
  return;
 }
 notes.unshift({title,body});
 const res=safeSaveArray("ls_notes",notes);
 if(!res.ok){
  notes.shift();
  $("noteFeedback").textContent=res.error;
  return;
 }
 $("noteFeedback").textContent="";
 $("noteTitle").value="";
 $("noteBody").value="";
 renderNotes();
});
$("noteList").addEventListener("click",e=>{
 const b=e.target.closest("[data-del-note]");
 if(!b)return;
 if(noteProtectExisting){
  $("noteFeedback").textContent=noteState.errorMessage||"พบข้อมูลเดิมที่ไม่สามารถโหลดได้ครบ ระบบจึงระงับการบันทึกทับเพื่อรักษาข้อมูลเดิมไว้";
  return;
 }
 const idx=Number(b.dataset.delNote);
 if(!Number.isInteger(idx)||idx<0||idx>=notes.length)return;
 const removed=notes.splice(idx,1);
 const res=safeSaveArray("ls_notes",notes);
 if(!res.ok){
  notes.splice(idx,0,removed[0]);
  $("noteFeedback").textContent=res.error;
  return;
 }
 $("noteFeedback").textContent="";
 renderNotes();
});
renderNoteRecoveryActions();
renderNotes();

function buildBackupPayload(){
 const payload={
  app:"LearnSpace TH",
  version:1,
  exportedAt:new Date().toISOString(),
  ls_plans:plans,
  ls_notes:notes
 };
 if(planProtectExisting||noteProtectExisting){
  const rawPlans=safeReadRaw("ls_plans");
  const rawNotes=safeReadRaw("ls_notes");
  payload.rawBackup={
   ls_plans:rawPlans.ok?rawPlans.raw:null,
   ls_notes:rawNotes.ok?rawNotes.raw:null
  };
 }
 return payload;
}

function validateAndParseImportJson(rawText){
 if(typeof rawText!=="string"||!rawText.trim()){
  return{ok:false,error:"ไฟล์ว่างเปล่าหรือไม่มีข้อมูล JSON"};
 }
 if(rawText.length>MAX_IMPORT_CHARS){
  return{ok:false,error:`ไฟล์มีขนาดใหญ่เกินกำหนด (สูงสุด ${MAX_IMPORT_CHARS.toLocaleString("th-TH")} ตัวอักษร)`};
 }
 let parsed;
 try{
  parsed=JSON.parse(rawText);
 }catch{
  return{ok:false,error:"รูปแบบไฟล์ JSON ไม่ถูกต้อง ไม่สามารถนำเข้าได้ (ข้อมูลเดิมยังคงอยู่ครบ)"};
 }
 if(!parsed||typeof parsed!=="object"||Array.isArray(parsed)){
  return{ok:false,error:"โครงสร้างไฟล์สำรองไม่ถูกต้อง (ต้องเป็น JSON Object)"};
 }
 const hasPlans=Object.prototype.hasOwnProperty.call(parsed,"ls_plans");
 const hasNotes=Object.prototype.hasOwnProperty.call(parsed,"ls_notes");
 if(!hasPlans&&!hasNotes){
  return{ok:false,error:"ไม่พบข้อมูล ls_plans หรือ ls_notes ในไฟล์นี้"};
 }
 if(hasPlans&&!Array.isArray(parsed.ls_plans)){
  return{ok:false,error:"ข้อมูล ls_plans ในไฟล์ต้องเป็น Array"};
 }
 if(hasNotes&&!Array.isArray(parsed.ls_notes)){
  return{ok:false,error:"ข้อมูล ls_notes ในไฟล์ต้องเป็น Array"};
 }
 const nextPlans=[];
 let skippedPlans=0,truncatedPlans=false;
 if(hasPlans){
  for(const item of parsed.ls_plans){
   if(nextPlans.length>=MAX_PLANS){truncatedPlans=true;break;}
   const res=validatePlanItem(item);
   if(res.value!==null){
    nextPlans.push(res.value);
    if(res.truncated)truncatedPlans=true;
   }else{
    skippedPlans++;
   }
  }
 }
 const nextNotes=[];
 let skippedNotes=0,truncatedNotes=false;
 if(hasNotes){
  for(const item of parsed.ls_notes){
   if(nextNotes.length>=MAX_NOTES){truncatedNotes=true;break;}
   const res=validateNoteItem(item);
   if(res.value!==null){
    nextNotes.push(res.value);
    if(res.truncated)truncatedNotes=true;
   }else{
    skippedNotes++;
   }
  }
 }
 return{
  ok:true,
  hasPlans,
  hasNotes,
  plans:nextPlans,
  notes:nextNotes,
  skippedPlans,
  skippedNotes,
  truncatedPlans,
  truncatedNotes
 };
}

function importBackupText(rawText){
 const check=validateAndParseImportJson(rawText);
 if(!check.ok){
  $("backupFeedback").textContent=check.error;
  return false;
 }
 const prevPlansRes=safeReadRaw("ls_plans");
 const prevNotesRes=safeReadRaw("ls_notes");
 const hasExisting=(prevPlansRes.ok&&prevPlansRes.raw!==null&&prevPlansRes.raw!=="")||(prevNotesRes.ok&&prevNotesRes.raw!==null&&prevNotesRes.raw!=="")||planProtectExisting||noteProtectExisting;
 const summaryParts=[];
 if(check.hasPlans)summaryParts.push(`แผนการอ่าน ${check.plans.length} รายการ`);
 if(check.hasNotes)summaryParts.push(`โน้ต ${check.notes.length} รายการ`);
 if(check.skippedPlans||check.skippedNotes)summaryParts.push(`ข้ามรายการผิดรูปแบบ ${check.skippedPlans+check.skippedNotes} รายการ`);
 if(check.truncatedPlans||check.truncatedNotes)summaryParts.push("มีรายการที่ถูกตัดทอนตามขีดจำกัดความยาว/จำนวน");
 if(hasExisting){
  const confirmed=confirm(`ยืนยันการนำเข้าข้อมูล (${summaryParts.join(", ")})?\n\nคำเตือน: การนำเข้าจะแทนที่ข้อมูลเดิมในอุปกรณ์นี้ กรุณาสำรองข้อมูลเดิมไว้ก่อนหากจำเป็น`);
  if(!confirmed){
   $("backupFeedback").textContent="ยกเลิกการนำเข้าข้อมูลแล้ว ข้อมูลเดิมยังคงอยู่ครบถ้วน";
   return false;
  }
 }
 if(check.hasPlans){
  const saveP=safeSaveArray("ls_plans",check.plans);
  if(!saveP.ok){
   $("backupFeedback").textContent=`นำเข้าไม่สำเร็จ: ${saveP.error}`;
   return false;
  }
 }
 if(check.hasNotes){
  const saveN=safeSaveArray("ls_notes",check.notes);
  if(!saveN.ok){
   if(check.hasPlans&&prevPlansRes.ok){
    try{
     if(prevPlansRes.raw===null)localStorage.removeItem("ls_plans");
     else localStorage.setItem("ls_plans",prevPlansRes.raw);
    }catch{}
   }
   $("backupFeedback").textContent=`นำเข้าไม่สำเร็จ: ${saveN.error}`;
   return false;
  }
 }
 if(check.hasPlans){
  plans=check.plans;
  planProtectExisting=false;
  $("planFeedback").textContent="";
  renderPlanRecoveryActions();
  renderPlans();
 }
 if(check.hasNotes){
  notes=check.notes;
  noteProtectExisting=false;
  $("noteFeedback").textContent="";
  renderNoteRecoveryActions();
  renderNotes();
 }
 $("backupFeedback").textContent=`นำเข้าข้อมูลสำเร็จ (${summaryParts.join(", ")})`;
 return true;
}

$("exportDataBtn").addEventListener("click",()=>{
 try{
  const payload=buildBackupPayload();
  const json=JSON.stringify(payload,null,2);
  const blob=new Blob([json],{type:"application/json"});
  const url=URL.createObjectURL(blob);
  const dateTag=new Date().toISOString().slice(0,10);
  const a=el("a",{href:url,download:`learnspace-th-backup-${dateTag}.json`});
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(()=>URL.revokeObjectURL(url),1000);
  $("backupFeedback").textContent=`ส่งออกข้อมูลสำรองเรียบร้อยแล้ว (แผน ${plans.length} รายการ, โน้ต ${notes.length} รายการ)`;
 }catch{
  $("backupFeedback").textContent="ไม่สามารถสร้างไฟล์สำรองข้อมูลได้";
 }
});

$("importDataBtn").addEventListener("click",()=>{
 const input=$("importFileInput");
 const file=input&&input.files&&input.files[0];
 if(!file){
  $("backupFeedback").textContent="กรุณาเลือกไฟล์สำรอง (.json) ก่อนนำเข้า";
  return;
 }
 if(file.size>MAX_IMPORT_BYTES){
  $("backupFeedback").textContent=`ไฟล์มีขนาดใหญ่เกินกำหนด (สูงสุด ${(MAX_IMPORT_BYTES/(1024*1024)).toFixed(0)} MB) จึงไม่ดำเนินการนำเข้า`;
  return;
 }
 const reader=new FileReader();
 reader.onload=()=>{
  importBackupText(typeof reader.result==="string"?reader.result:"");
  input.value="";
 };
 reader.onerror=()=>{
  $("backupFeedback").textContent="ไม่สามารถอ่านไฟล์ที่เลือกได้ ข้อมูลเดิมยังคงอยู่ครบถ้วน";
 };
 reader.readAsText(file,"utf-8");
 });
