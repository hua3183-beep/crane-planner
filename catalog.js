// Verified catalogue configuration options. Arrays intentionally omit unconfirmed configurations.
const fixed=(id,label,lengths,angles=[0,20,40],more={})=>({id,label,lengths,angles,...more});
const plain={id:'none',label:'T · 主吊臂',lengths:[0],angles:[0]};
const range7=(start,end)=>Array.from({length:Math.floor((end-start)/7)+1},(_,i)=>start+i*7);
const F=[0,20,40],F45=[0,22.5,45];
const modern=(K,angles,V,S,NZF)=>[
 fixed('TK','TK · 機械式折疊副桿',K,angles),
 fixed('TNZK','TNZK · 液壓式折疊副桿',K,angles),
 ...(V?.length?[fixed('TVK','TVK · 主臂延伸＋機械副桿',K,angles,{extensions:V}),fixed('TVNZK','TVNZK · 主臂延伸＋液壓副桿',K,angles,{extensions:V})]:[]),
 ...(S?.length?[fixed('TS','TS · 強力桿',S,[0])]:[]),
 ...(NZF?.length?[fixed('TNZF','TNZF · 液壓可調固定格構副桿',NZF,angles)]:[])
];
const catalog={
'1080/1':{
 ballast:[6.6,8.5,16],defaultBallast:8.5,chartBallast:8.5,
 systems:[fixed('TK','K · 單／雙折疊副桿',[10.5,19],F,{main:[38.2,41.6,45,48]})], pages:'型錄 pp. 2–7（臂長、配重與折疊副桿）'},
'1100-5.2':{
 ballast:[0,11.5,26,35],defaultBallast:26,chartBallast:26,
 detail:'https://www.safework.sa.gov.au/__data/assets/pdf_file/0009/980613/C1-LOAD-CHART_LIEBHERR-LTM1100-5.2.PDF',
 systems:[fixed('TK','K · 單／雙折疊副桿',[10.8,19],F)],pages:'Bracht pp. 4–7；SafeWork SA 荷重表'},
'1150-5.3':{
 lens:[12.3,16.4,20.6,24.7,28.8,32.9,37,41.1,45.2,49.4,53.5,57.6,59.7,60.5,61.2,61.7,63.1,66],
 ballast:[6.2,9,29,45],defaultBallast:45,
 detail:'https://spencecranehire.co.uk/wp-content/uploads/2023/07/Liebherr-LTM-1150-5.3.pdf',
 systems:[...modern([10.8,19],F,[7],[],[]),fixed('TK-A','TK · 安裝短副桿',[2.9],[0])],pages:'LTM 1150-5.3 型錄 pp. 9–17、21（安裝桿）'},
'1200-5.1':{
 ballast:[0,32,52,72],defaultBallast:52,chartBallast:52,
 detail:'https://cranetechcranes.com.au/wp-content/uploads/2024/09/LIEBHERR-200T-Chart.pdf',
 systems:modern([5.4,12.2,22,29,36],F45,[7],[],[]),pages:'BKL pp. 4–7；LTM 1200-5.1 技術資料副桿章節'},
'1230-5.1':{
 lens:[12.7,16.7,20.8,24.8,28.8,32.9,36.9,39.5,40.9,44.9,48.5,48.9,52.9,56.9,57.4,60.8,64.8,66.2,68.8,69.6,70.2,72.3,74.1,75],
 ballast:[0,22,47,72],defaultBallast:72,
 detail:'https://www.forsythofdenny.co.uk/wp-content/uploads/2020/03/230t-Liebherr-LTM1230-5.1.pdf',
 additional:'https://assets-cdn.liebherr.com/versions/0ed10331-23d3-4275-8871-d1db7d6de5dc/original/#page=68',
 systems:modern([11.5,20],F,[7,14],range7(4,39),range7(8,43)),pages:'型錄 pp. 10–18、19–57；原廠新版 T 荷重表 p.68'},
'1250-5.1':{
 lens:[13.1,17.4,21.7,22.4,26,30.3,34.6,39,43.3,47.6,51.9,54.9,56.2,59.2,60],
 ballast:[0,11,16,36,43,53,68,88],defaultBallast:88,
 detail:'https://sistermi.com.br/wp-content/uploads/2023/07/Tabela-de-Carga-LIEBHERR-LTM1250-5.1.pdf',
 systems:modern([5.4,12.2,22,29,36],F45,[7,14],range7(4,46),range7(8,50)),pages:'型錄 pp. 9–15、17–21（68 t 標準配重）'},
'1300-6.1':{
 ballast:[87.5,112.5],defaultBallast:112.5,chartBallast:112.5,
 detail:'https://www.passion-liebherr.net/download/pdf/122_ltm_1300-6_1_pn_122_01_f02_2006.pdf',
 systems:[
 fixed('TA','TA · 主臂拉索補強架',[0],[0],{guy:'TA',main:[30.5,35.7,40.9,46.1,51.2,56.4,60],ballast:[112.5]}),
 fixed('TK','TK · 折疊副桿',[12.1,21],F),
 fixed('TAK','TAK · 拉索補強＋折疊副桿',[12.1,21],F,{guy:'TA',main:[51.2,56.4,60],ballast:[112.5]}),
 fixed('TF','TF · 固定格構副桿',[10.5,14,21,28,35,42,49],F),
 fixed('TAF','TAF · 拉索補強＋固定格構副桿',[14,21,28,35,42,49],F,{guy:'TA',ballast:[112.5]}),
 fixed('TN','TN · 變幅格構副桿',[17.5,21,28,35,42,49,56,63,70],null,{main:[15,20.2,25.4,30.5,35.7,40.9,46.1,51.2,56.4]}),
 fixed('TAN','TAN · 拉索補強＋變幅格構副桿',[21,28,35,42,49,56,63,70],null,{guy:'TA',main:[35.7,40.9,46.1,51.2,56.4],ballast:[112.5]})
 ],pages:'型錄 pp. 2–5、各副桿荷重表；原廠簡介 p.6（TA 系統）'},
'1300-6.3':{
 lens:[14.7,19.6,24.6,29.6,34.6,39.5,44.5,49.5,54.5,59.4,64.3,69.2,74.2,79.1,84,90],
 ballast:[22,42,68,88],defaultBallast:88,
 detail:'https://wp.kanson.com.hk/wp-content/uploads/2025/06/Liebherr-LTM1300-6.3.pdf',
 systems:modern([11.5,20],F,[7,14],range7(4,39),range7(8,43)),pages:'型錄 pp. 9–17、18–47（版本標註 Preliminary；僅作選單參考）'},
'1400-7.1':{
 ballast:[100,120,140],defaultBallast:100,chartBallast:100,
 detail:'https://specsthecraneclub.com/uploads/specs/7a0bf3ca8c6911308100f5e35.pdf#page=9',
 systems:[
 fixed('TY','TY · Y 型人字臂',[0],[0],{guy:'Y'}),
 fixed('TF','TF · 固定格構副桿',range7(7,56),F),
 fixed('TYSF','TYSF · Y 型＋固定格構副桿',range7(7,56),F,{guy:'Y',note:'含專用間隔構件；側視採簡化投影。'}),
 fixed('TN','TN · 變幅格構副桿',range7(14,84),null,{main:[15.4,20.5,25.7,30.8,36,41.1,46.3,51.4,56.6]}),
 fixed('TYSN','TYSN · Y 型＋變幅格構副桿',range7(14,84),null,{guy:'Y',main:[15.4,20.5,25.7,30.8,36,41.1,46.3,51.4,56.6],note:'含專用間隔構件；側視採簡化投影。'})
 ],pages:'Bracht pp. 12–14；原廠技術簡介 p.9（TY、TF、TN）'}
};
