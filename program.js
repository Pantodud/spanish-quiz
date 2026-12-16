async function __qbjs_run() {
async function __qblib_github_sync_js() {
/* global constants: */ 
/* shared variables: */ 
/* static method variables: */ 
async function main() {

/* implicit variables: */ 
} await main();

}
var GitHubSync = await __qblib_github_sync_js();
/* global constants: */ const CSV_FILE  =   "spanish_dict.csv"; const STATS_FILE  =   "study_stats.csv"; const MAX_ENTRIES  =    50000; const MAX_SEARCH_RESULTS  =    200; const MAX_BTNS  =    95; const LIST_ROWS  =    6; 
/* shared variables: */ var dict = QB.initArray([0], {spanish:'',english:'',weight:0,missed:0}); var dictCount = 0; var filteredIdx = QB.initArray([0], 0); var filteredCount = 0; var totalMatches = 0; var btns = QB.initArray([0], {x:0,y:0,w:0,h:0,label:'',action:'',param:''}); var btnCount = 0; var appMode = 0; var searchQuery = ''; var scrollOffset = 0; var selectedEntry = 0; var statusMsg = ''; var statusIsError = 0; var quizDirection = 0; var missedOnlyMode = 0; var quizQuestionIdx = 0; var lastQuestionIdx = 0; var quizChoices = QB.initArray([0], 0); var quizCorrectSlot = 0; var quizPickedSlot = 0; var quizScore = 0; var quizTotal = 0; var spellInput = ''; var spellShiftOn = 0; var spellChecked = 0; var spellWasCorrect = 0; var spellHintsUsed = 0; var addSpanish = ''; var addEnglish = ''; var addActiveField = 0; 
/* static method variables: */ 
async function main() {
QB.start(); QB.setTypeMap({ GXPOSITION:[{ name: 'x', type: 'LONG' }, { name: 'y', type: 'LONG' }], GXDEVICEINPUT:[{ name: 'deviceId', type: 'INTEGER' }, { name: 'deviceType', type: 'INTEGER' }, { name: 'inputType', type: 'INTEGER' }, { name: 'inputId', type: 'INTEGER' }, { name: 'inputValue', type: 'INTEGER' }], FETCHRESPONSE:[{ name: 'ok', type: 'INTEGER' }, { name: 'status', type: 'INTEGER' }, { name: 'statusText', type: 'STRING' }, { name: 'text', type: 'STRING' }], DICTENTRY:[{ name: 'spanish', type: 'STRING' }, { name: 'english', type: 'STRING' }, { name: 'weight', type: 'INTEGER' }, { name: 'missed', type: 'INTEGER' }], UIBTN:[{ name: 'x', type: 'INTEGER' }, { name: 'y', type: 'INTEGER' }, { name: 'w', type: 'INTEGER' }, { name: 'h', type: 'INTEGER' }, { name: 'label', type: 'STRING' }, { name: 'action', type: 'STRING' }, { name: 'param', type: 'STRING' }]});
    await GX.registerGameEvents(function(e){});
    QB.sub_Screen(0);

QB.setData(["Muchas gracias" , "Thank you very much","Por favor" , "Please","La biblioteca" , "The library","END_DATA" , "END_DATA"]);
QB.setDataLabel('STARTERDICTDATA',  0);
/* implicit variables: */ 
   QB.resizeArray(dict, [{l: 1,u: MAX_ENTRIES}], {spanish:'',english:'',weight:0,missed:0}, false);  /* DICTENTRY */ 
   dictCount = 0;  /* LONG */ 
   QB.resizeArray(filteredIdx, [{l: 1,u: MAX_SEARCH_RESULTS}], 0, false);  /* LONG */ 
   filteredCount = 0;  /* INTEGER */ 
   totalMatches = 0;  /* LONG */ 
   QB.resizeArray(btns, [{l: 1,u: MAX_BTNS}], {x:0,y:0,w:0,h:0,label:'',action:'',param:''}, false);  /* UIBTN */ 
   btnCount = 0;  /* INTEGER */ 
   appMode = 0;  /* INTEGER */ 
   searchQuery = '';  /* STRING */ 
   scrollOffset = 0;  /* INTEGER */ 
   selectedEntry = 0;  /* LONG */ 
   statusMsg = '';  /* STRING */ 
   statusIsError = 0;  /* INTEGER */ 
   quizDirection = 0;  /* INTEGER */ 
   missedOnlyMode = 0;  /* INTEGER */ 
   quizQuestionIdx = 0;  /* LONG */ 
   lastQuestionIdx = 0;  /* LONG */ 
   QB.resizeArray(quizChoices, [{l: 1,u: 4}], 0, false);  /* LONG */ 
   quizCorrectSlot = 0;  /* INTEGER */ 
   quizPickedSlot = 0;  /* INTEGER */ 
   quizScore = 0;  /* LONG */ 
   quizTotal = 0;  /* LONG */ 
   spellInput = '';  /* STRING */ 
   spellShiftOn = 0;  /* INTEGER */ 
   spellChecked = 0;  /* INTEGER */ 
   spellWasCorrect = 0;  /* INTEGER */ 
   spellHintsUsed = 0;  /* INTEGER */ 
   addSpanish = '';  /* STRING */ 
   addEnglish = '';  /* STRING */ 
   addActiveField = 0;  /* INTEGER */ 
   QB.sub_Randomize(false, QB.func_Timer())
   QB.sub_Screen( (QB.func__NewImage(  960,    740,    32)));
   QB.sub__Title( "Spanish Dictionary & Trainer");
   appMode = Math.round(  1 );
   searchQuery = "";
   scrollOffset = Math.round(  0 );
   selectedEntry = Math.round(  0 );
   quizDirection = Math.round(  1 );
   missedOnlyMode = Math.round(  0 );
   quizQuestionIdx = Math.round(  0 );
   lastQuestionIdx = Math.round(  0 );
   quizScore = Math.round(  0 );
   quizTotal = Math.round(  0 );
   spellInput = "";
   spellShiftOn = Math.round(  0 );
   spellChecked = Math.round(  0 );
   spellWasCorrect = Math.round(  0 );
   spellHintsUsed = Math.round(  0 );
   addSpanish = "";
   addEnglish = "";
   addActiveField = Math.round(  1 );
   // GitHubSync.SyncOnStartup
   await sub_InitOrLoadDictionary();
   await sub_LoadStudyStats(  STATS_FILE);
   await sub_ApplySearchFilter();
   if ( dictCount >=  4) {
      await sub_SetupNewQuizQuestion();
   }
   await sub_MainLoop();
   QB.halt(); return;
/* implicit variables: */ 
QB.end();
} await main();

async function sub_MainLoop() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var mx = 0;  /* INTEGER */ var my = 0;  /* INTEGER */ var mb = 0;  /* INTEGER */ 
   var prevMb = 0;  /* INTEGER */ var i = 0;  /* INTEGER */ 
   var ___v9919851 = 0; ___l2294313: do { if (QB.halted()) { return; }___v9919851++;   if (___v9919851 % 100 == 0) { await QB.autoLimit(); }
      await QB.sub__Limit(  60);
      var ___v5229358 = 0; ___l506980: while (QB.func__MouseInput()) { if (QB.halted()) { return; }___v5229358++;   if (___v5229358 % 100 == 0) { await QB.autoLimit(); }
         mx = Math.round( QB.func__MouseX() );
         my = Math.round( QB.func__MouseY() );
         mb = Math.round( (QB.func__MouseButton(  1)) );
         if ( mb ==   - 1 &  prevMb ==   0) {
            if ( appMode ==   1 &  mx >=  20 &  mx <=  725 &  my >=  210 &  my <=  402) {
               var clickedRow = 0;  /* INTEGER */ 
               clickedRow = Math.round(  QB.func_Fix(QB.func_Cint(( my -  210)  ) / QB.func_Cint(   32)) +  1 +  scrollOffset );
               if ( clickedRow >=  1 &  clickedRow <=  filteredCount) {
                  selectedEntry = Math.round( QB.arrayValue(filteredIdx, [ clickedRow]).value );
               }
            } else if ( appMode ==   4) {
               if ( mx >=  20 &  mx <=  725 &  my >=  130 &  my <=  176) {
                  addActiveField = Math.round(  1 );
               } else if ( mx >=  20 &  mx <=  725 &  my >=  205 &  my <=  251) {
                  addActiveField = Math.round(  2 );
               }
            }
            var ___v5820094 = 0; ___l985931: for ( i=  1; (1 > 0) ? ( i <=  btnCount) : ( i >=  btnCount);  i+=1) { if (QB.halted()) { return; } ___v5820094++;   if (___v5820094 % 100 == 0) { await QB.autoLimit(); }
               if ( mx >= QB.arrayValue(btns, [ i]).value .x &  mx <= QB.arrayValue(btns, [ i]).value .x + QB.arrayValue(btns, [ i]).value .w) {
                  if ( my >= QB.arrayValue(btns, [ i]).value .y &  my <= QB.arrayValue(btns, [ i]).value .y + QB.arrayValue(btns, [ i]).value .h) {
                     await sub_HandleButtonClick( QB.arrayValue(btns, [ i]).value .action,   QB.arrayValue(btns, [ i]).value .param);
                     break ___l985931;
                  }
               }
            } 
         }
         prevMb = Math.round(  mb );
      }
      await sub_DrawScreen();
      QB.sub__Display();
   } while ((1));
}
async function sub_HandleButtonClick(act/*STRING*/,param/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var slot = 0;  /* INTEGER */ var mCount = 0;  /* LONG */ var ch = '';  /* STRING */ 
   var i = 0;  /* LONG */ 
   ___v1383297: { var ___v9380960 =  act; 
      if (___v9380960 == "MODE_DICT") {___v6696478: { 
      appMode = Math.round(  1 );
      statusIsError = Math.round(  0 );
      statusMsg = "Dictionary Mode: Tap an accent button to filter entries.";
      } } else if (___v9380960 == "MODE_QUIZ") {___v8671363: { 
      if ( dictCount < 4) {
         statusIsError = Math.round(  1 );
         statusMsg = "Add at least 4 entries to start Multiple-Choice Quiz.";
      } else {
         appMode = Math.round(  2 );
         statusIsError = Math.round(  0 );
         if ( quizQuestionIdx ==   0) {
            await sub_SetupNewQuizQuestion();
         }
         statusMsg = "Multiple-Choice Quiz: Tap the matching translation.";
      }
      } } else if (___v9380960 == "MODE_SPELL") {___v3378422: { 
      appMode = Math.round(  3 );
      statusIsError = Math.round(  0 );
      if ( quizQuestionIdx ==   0) {
         await sub_SetupNewQuizQuestion();
      }
      statusMsg = "Spelling Test: Use the Spanish keyboard below or tap HINT.";
      } } else if (___v9380960 == "MODE_ADD") {___v4237103: { 
      appMode = Math.round(  4 );
      statusIsError = Math.round(  0 );
      statusMsg = "Add New Entry: Type Spanish & English, then tap SAVE ENTRY.";
      } } else if (___v9380960 == "GH_CONFIG") {___v6096486: { 
      // GitHubSync.Configure
      } } else if (___v9380960 == "ADD_CHAR") {___v9087062: { 
      searchQuery =  searchQuery +  param;
      await sub_ApplySearchFilter();
      } } else if (___v9380960 == "BKSP_SEARCH") {___v8784156: { 
      if ((QB.func_Len(  searchQuery))  > 0) {
         searchQuery = (QB.func_Left(  searchQuery,   (QB.func_Len(  searchQuery))  -  1));
         await sub_ApplySearchFilter();
      }
      } } else if (___v9380960 == "CLEAR_SEARCH") {___v561406: { 
      searchQuery = "";
      await sub_ApplySearchFilter();
      } } else if (___v9380960 == "SCROLL_UP") {___v1999065: { 
      if ( scrollOffset > 0) {
         scrollOffset = Math.round(  scrollOffset -  1 );
      }
      } } else if (___v9380960 == "SCROLL_DOWN") {___v9252861: { 
      if ( scrollOffset +  LIST_ROWS < filteredCount) {
         scrollOffset = Math.round(  scrollOffset +  1 );
      }
      } } else if (___v9380960 == "TOGGLE_DIR") {___v7166154: { 
      quizDirection = Math.round(  3 -  quizDirection );
      quizScore = Math.round(  0 );
      quizTotal = Math.round(  0 );
      await sub_SetupNewQuizQuestion();
      } } else if (___v9380960 == "TOGGLE_POOL") {___v1277227: { 
      if ( missedOnlyMode ==   0) {
         mCount = Math.round( await func_CountMissedWords() );
         if ( mCount ==   0) {
            statusIsError = Math.round(  1 );
            statusMsg = "No missed words right now!";
         } else {
            missedOnlyMode = Math.round(  1 );
            lastQuestionIdx = Math.round(  0 );
            await sub_SetupNewQuizQuestion();
         }
      } else {
         missedOnlyMode = Math.round(  0 );
         await sub_SetupNewQuizQuestion();
      }
      } } else if (___v9380960 == "RESET_STATS") {___v4766153: { 
      var ___v8031864 = 0; ___l8707944: for ( i=  1; (1 > 0) ? ( i <=  dictCount) : ( i >=  dictCount);  i+=1) { if (QB.halted()) { return; } ___v8031864++;   if (___v8031864 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(dict, [ i]).value .weight = Math.round(  3 );
         QB.arrayValue(dict, [ i]).value .missed = Math.round(  0 );
      } 
      missedOnlyMode = Math.round(  0 );
      quizScore = Math.round(  0 );
      quizTotal = Math.round(  0 );
      await sub_SaveStudyStats(  STATS_FILE);
      await sub_SetupNewQuizQuestion();
      statusIsError = Math.round(  0 );
      statusMsg = "Spaced-repetition stats reset.";
      } } else if (___v9380960 == "QUIZ_CHOICE") {___v3487226: { 
      if ( quizPickedSlot ==   0) {
         slot = Math.round( (QB.func_Val(  param)) );
         quizPickedSlot = Math.round(  slot );
         quizTotal = Math.round(  quizTotal +  1 );
         if ( slot ==   quizCorrectSlot) {
            quizScore = Math.round(  quizScore +  1 );
            await sub_RecordMasteryResult(  quizQuestionIdx,    1);
            statusIsError = Math.round(  0 );
            statusMsg = "CORRECT! Tap NEXT QUESTION.";
         } else {
            await sub_RecordMasteryResult(  quizQuestionIdx,    0);
            statusIsError = Math.round(  1 );
            statusMsg = "INCORRECT. Added to Missed Queue.";
         }
      }
      } } else if (___v9380960 == "NEXT_Q") {___v6214768: { 
      await sub_AdvanceAfterQuestion();
      } } else if (___v9380960 == "VK_CHAR") {___v2626260: { 
      ch =  param;
      if ( spellShiftOn ==   1) {
         ch = (await func_ToSpanishUpper(  ch));
      }
      if ( appMode ==   3 &  spellChecked ==   0) {
         spellInput =  spellInput +  ch;
      } else if ( appMode ==   4) {
         if ( addActiveField ==   1) {
            addSpanish =  addSpanish +  ch;
         } else {
            addEnglish =  addEnglish +  ch;
         }
      }
      if ( spellShiftOn ==   1) {
         spellShiftOn = Math.round(  0 );
      }
      } } else if (___v9380960 == "VK_SHIFT") {___v3984435: { 
      spellShiftOn = Math.round(  1 -  spellShiftOn );
      } } else if (___v9380960 == "VK_SPACE") {___v5006956: { 
      if ( appMode ==   3 &  spellChecked ==   0) {
         spellInput =  spellInput + " ";
      } else if ( appMode ==   4) {
         if ( addActiveField ==   1) {
            addSpanish =  addSpanish + " ";
         } else {
            addEnglish =  addEnglish + " ";
         }
      }
      } } else if (___v9380960 == "VK_BKSP") {___v6023253: { 
      if ( appMode ==   3 &  spellChecked ==   0 & (QB.func_Len(  spellInput))  > 0) {
         spellInput = (QB.func_Left(  spellInput,   (QB.func_Len(  spellInput))  -  1));
      } else if ( appMode ==   4) {
         if ( addActiveField ==   1 & (QB.func_Len(  addSpanish))  > 0) {
            addSpanish = (QB.func_Left(  addSpanish,   (QB.func_Len(  addSpanish))  -  1));
         } else if ( addActiveField ==   2 & (QB.func_Len(  addEnglish))  > 0) {
            addEnglish = (QB.func_Left(  addEnglish,   (QB.func_Len(  addEnglish))  -  1));
         }
      }
      } } else if (___v9380960 == "VK_CLEAR") {___v2597776: { 
      if ( appMode ==   3 &  spellChecked ==   0) {
         spellInput = "";
      } else if ( appMode ==   4) {
         addSpanish = "";
         addEnglish = "";
         addActiveField = Math.round(  1 );
      }
      } } else if (___v9380960 == "VK_SWITCH") {___v8378968: { 
      addActiveField = Math.round(  3 -  addActiveField );
      } } else if (___v9380960 == "VK_HINT") {___v1396109: { 
      if ( spellChecked ==   0) {
         await sub_ShowSpellingHint();
      }
      } } else if (___v9380960 == "VK_SUBMIT") {___v637532: { 
      if ( spellChecked ==   0) {
         await sub_GradeSpellingAnswer();
      } else {
         await sub_AdvanceAfterQuestion();
      }
      } } else if (___v9380960 == "SAVE_NEW_WORD") {___v9909723: { 
      await sub_SaveNewDictionaryEntry();
    }  } } 
}
async function sub_SaveNewDictionaryEntry() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var sClean = '';  /* STRING */ var eClean = '';  /* STRING */ 
   sClean = (QB.func__Trim(  addSpanish));
   eClean = (QB.func__Trim(  addEnglish));
   if ((QB.func_Len(  sClean))  ==   0 | (QB.func_Len(  eClean))  ==   0) {
      statusIsError = Math.round(  1 );
      statusMsg = "Enter both a Spanish phrase and English definition.";
      return;
   }
   if ( dictCount >=  MAX_ENTRIES) {
      statusIsError = Math.round(  1 );
      statusMsg = "Dictionary limit ("  + (QB.func__Trim( (QB.func_Str(  MAX_ENTRIES))))  + ") reached.";
      return;
   }
   dictCount = Math.round(  dictCount +  1 );
   QB.arrayValue(dict, [ dictCount]).value .spanish =  sClean;
   QB.arrayValue(dict, [ dictCount]).value .english =  eClean;
   QB.arrayValue(dict, [ dictCount]).value .weight = Math.round(  3 );
   QB.arrayValue(dict, [ dictCount]).value .missed = Math.round(  0 );
   await sub_SaveFullDictionaryCSV();
   // GitHubSync.PushCSV sClean, eClean
   await sub_ApplySearchFilter();
   addSpanish = "";
   addEnglish = "";
   addActiveField = Math.round(  1 );
   statusIsError = Math.round(  0 );
   statusMsg = "SAVED & SYNCING (#"  + (QB.func__Trim( (QB.func_Str(  dictCount))))  + "): "  +  sClean + " -> "  +  eClean;
}
async function sub_ShowSpellingHint() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var targetAns = '';  /* STRING */ var masked = '';  /* STRING */ var c = '';  /* STRING */ 
   var i = 0;  /* INTEGER */ var targetLen = 0;  /* INTEGER */ 
   targetAns = (QB.func__Trim( QB.arrayValue(dict, [ quizQuestionIdx]).value .spanish));
   targetLen = Math.round( (QB.func_Len(  targetAns)) );
   if ( targetLen ==   0) {
      return;
   }
   if ( spellHintsUsed < targetLen) {
      spellHintsUsed = Math.round(  spellHintsUsed +  1 );
      var ___v5489768 = 0; ___l5478771: while ( spellHintsUsed < targetLen & (QB.func_Mid(  targetAns,    spellHintsUsed,    1))  ==  " ") { if (QB.halted()) { return; }___v5489768++;   if (___v5489768 % 100 == 0) { await QB.autoLimit(); }
         spellHintsUsed = Math.round(  spellHintsUsed +  1 );
      }
   }
   if ((QB.func_Len(  spellInput))  ==   0 &  spellHintsUsed >=  1) {
      spellInput = (QB.func_Left(  targetAns,    1));
   }
   masked = "";
   var ___v1327849 = 0; ___l4677356: for ( i=  1; (1 > 0) ? ( i <=  targetLen) : ( i >=  targetLen);  i+=1) { if (QB.halted()) { return; } ___v1327849++;   if (___v1327849 % 100 == 0) { await QB.autoLimit(); }
      c = (QB.func_Mid(  targetAns,    i,    1));
      if ( i <=  spellHintsUsed |  c ==  " " ) {
         masked =  masked +  c;
      } else {
         masked =  masked + "_";
      }
   } 
   statusIsError = Math.round(  0 );
   statusMsg = "HINT ("  + (QB.func__Trim( (QB.func_Str(  spellHintsUsed))))  + "/"  + (QB.func__Trim( (QB.func_Str(  targetLen))))  + "): "  +  masked;
}
async function sub_AdvanceAfterQuestion() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   if ( missedOnlyMode ==   1 & await func_CountMissedWords() ==   0) {
      missedOnlyMode = Math.round(  0 );
      await sub_SetupNewQuizQuestion();
      statusIsError = Math.round(  0 );
      statusMsg = "All missed words cleared! Returned to All-Words mode.";
   } else {
      await sub_SetupNewQuizQuestion();
   }
}
async function sub_RecordMasteryResult(idx/*LONG*/,isCorrect/*INTEGER*/) {
if (QB.halted()) { return; }; idx = Math.round(idx); isCorrect = Math.round(isCorrect); 
/* implicit variables: */ 
   if ( isCorrect ==   1) {
      if (QB.arrayValue(dict, [ idx]).value .weight > 1) {
         QB.arrayValue(dict, [ idx]).value .weight = Math.round( QB.arrayValue(dict, [ idx]).value .weight -  1 );
      }
      QB.arrayValue(dict, [ idx]).value .missed = Math.round(  0 );
   } else {
      QB.arrayValue(dict, [ idx]).value .weight = Math.round( QB.arrayValue(dict, [ idx]).value .weight +  4 );
      if (QB.arrayValue(dict, [ idx]).value .weight > 20) {
         QB.arrayValue(dict, [ idx]).value .weight = Math.round(  20 );
      }
      QB.arrayValue(dict, [ idx]).value .missed = Math.round(  1 );
   }
   await sub_SaveStudyStats(  STATS_FILE);
}
async function sub_GradeSpellingAnswer() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var userAns = '';  /* STRING */ var targetAns = '';  /* STRING */ 
   var userLower = '';  /* STRING */ var targetLower = '';  /* STRING */ 
   userAns = (QB.func__Trim(  spellInput));
   targetAns = (QB.func__Trim( QB.arrayValue(dict, [ quizQuestionIdx]).value .spanish));
   if ((QB.func_Len(  userAns))  ==   0) {
      statusIsError = Math.round(  1 );
      statusMsg = "Type your Spanish spelling (or tap HINT) first.";
      return;
   }
   spellChecked = Math.round(  1 );
   quizTotal = Math.round(  quizTotal +  1 );
   userLower = (await func_ToSpanishLower(  userAns));
   targetLower = (await func_ToSpanishLower(  targetAns));
   if ( userLower ==   targetLower) {
      spellWasCorrect = Math.round(  1 );
      quizScore = Math.round(  quizScore +  1 );
      await sub_RecordMasteryResult(  quizQuestionIdx,    1);
      statusIsError = Math.round(  0 );
      statusMsg = "EXACT MATCH! Tap NEXT WORD.";
   } else {
      spellWasCorrect = Math.round(  0 );
      await sub_RecordMasteryResult(  quizQuestionIdx,    0);
      statusIsError = Math.round(  1 );
      if ((await func_StripAccentsLower(  userLower))  ==  (await func_StripAccentsLower(  targetLower)) ) {
         statusMsg = "ALMOST! Check accents -> Correct: "  +  targetAns;
      } else {
         statusMsg = "INCORRECT -> Correct: "  +  targetAns;
      }
   }
}
async function sub_InitOrLoadDictionary() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var ff = 0;  /* INTEGER */ var lineNum = 0;  /* LONG */ 
   var sVal = '';  /* STRING */ var eVal = '';  /* STRING */ 
   dictCount = Math.round(  0 );
   if (~(await QB.func__FileExists(  CSV_FILE)) ) {
      QB.sub_Restore('STARTERDICTDATA');
      var ___v9429657 = 0; ___l3111601: do { if (QB.halted()) { return; }___v9429657++;   if (___v9429657 % 100 == 0) { await QB.autoLimit(); }
         var ___v4842554 = new Array( 2); QB.sub_Read(___v4842554);  sVal = ___v4842554[ 0];  eVal = ___v4842554[ 1]; 
         if ( sVal ==  "END_DATA" ) {
            break ___l3111601;
         }
         if ( dictCount < MAX_ENTRIES) {
            dictCount = Math.round(  dictCount +  1 );
            QB.arrayValue(dict, [ dictCount]).value .spanish =  sVal;
            QB.arrayValue(dict, [ dictCount]).value .english =  eVal;
            QB.arrayValue(dict, [ dictCount]).value .weight = Math.round(  3 );
            QB.arrayValue(dict, [ dictCount]).value .missed = Math.round(  0 );
         }
      } while ((1));
      await sub_SaveFullDictionaryCSV();
      statusMsg = "Loaded"  + (QB.func_Str(  dictCount))  + " starter entries into offline storage.";
      return;
   }
   ff = Math.round( QB.func_FreeFile() );
   await QB.sub_Open(CSV_FILE, QB.INPUT, ff);
   lineNum = Math.round(  0 );
   var ___v7825921 = 0; ___l7377666: while (~(QB.func_EOF(  ff))  &  dictCount < MAX_ENTRIES) { if (QB.halted()) { return; }___v7825921++;   if (___v7825921 % 100 == 0) { await QB.autoLimit(); }
      var ___v9195389 = new Array( 2); await QB.sub_InputFromFile(ff, ___v9195389);    sVal = ___v9195389[ 0];    eVal = ___v9195389[ 1]; 
      lineNum = Math.round(  lineNum +  1 );
      if ( lineNum ==   1 & (QB.func_UCase( (QB.func__Trim(  sVal))))  ==  "SPANISH"  & (QB.func_UCase( (QB.func__Trim(  eVal))))  ==  "ENGLISH" ) {
      } else if ((QB.func_Len( (QB.func__Trim(  sVal))))  > 0 & (QB.func_Len( (QB.func__Trim(  eVal))))  > 0) {
         dictCount = Math.round(  dictCount +  1 );
         QB.arrayValue(dict, [ dictCount]).value .spanish = (await func_Utf8ToCp437( (QB.func__Trim(  sVal))));
         QB.arrayValue(dict, [ dictCount]).value .english = (await func_Utf8ToCp437( (QB.func__Trim(  eVal))));
         QB.arrayValue(dict, [ dictCount]).value .weight = Math.round(  3 );
         QB.arrayValue(dict, [ dictCount]).value .missed = Math.round(  0 );
      }
   }
   QB.sub_Close(ff);
   statusMsg = "Loaded"  + (QB.func_Str(  dictCount))  + " entries from offline/synced storage.";
}
async function sub_SaveFullDictionaryCSV() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var ff = 0;  /* INTEGER */ var i = 0;  /* LONG */ 
   ff = Math.round( QB.func_FreeFile() );
   await QB.sub_Open(CSV_FILE, QB.OUTPUT, ff);
   await QB.sub_PrintToFile(ff, [  (QB.func_Chr(  34))  + "Spanish"  + (QB.func_Chr(  34))  + ","  + (QB.func_Chr(  34))  + "English"  + (QB.func_Chr(  34))]);
   var ___v3125702 = 0; ___l6319283: for ( i=  1; (1 > 0) ? ( i <=  dictCount) : ( i >=  dictCount);  i+=1) { if (QB.halted()) { return; } ___v3125702++;   if (___v3125702 % 100 == 0) { await QB.autoLimit(); }
      await QB.sub_PrintToFile(ff, [  (QB.func_Chr(  34))  + QB.arrayValue(dict, [ i]).value .spanish + (QB.func_Chr(  34))  + ","  + (QB.func_Chr(  34))  + QB.arrayValue(dict, [ i]).value .english + (QB.func_Chr(  34))]);
   } 
   QB.sub_Close(ff);
}
async function sub_LoadStudyStats(filename/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var ff = 0;  /* INTEGER */ var i = 0;  /* LONG */ 
   var sVal = '';  /* STRING */ var wVal = 0;  /* INTEGER */ var mVal = 0;  /* INTEGER */ 
   if (~(await QB.func__FileExists(  filename))  |  dictCount ==   0) {
      return;
   }
   ff = Math.round( QB.func_FreeFile() );
   await QB.sub_Open(filename, QB.INPUT, ff);
   var ___v1635720 = 0; ___l2547145: while (~(QB.func_EOF(  ff))) { if (QB.halted()) { return; }___v1635720++;   if (___v1635720 % 100 == 0) { await QB.autoLimit(); }
      var ___v1686279 = new Array( 3); await QB.sub_InputFromFile(ff, ___v1686279);    sVal = ___v1686279[ 0];    wVal = QB.toInteger(___v1686279[ 1]);    mVal = QB.toInteger(___v1686279[ 2]); 
      var ___v6733892 = 0; ___l1460751: for ( i=  1; (1 > 0) ? ( i <=  dictCount) : ( i >=  dictCount);  i+=1) { if (QB.halted()) { return; } ___v6733892++;   if (___v6733892 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(dict, [ i]).value .spanish ==   sVal) {
            if ( wVal >=  1 &  wVal <=  20) {
               QB.arrayValue(dict, [ i]).value .weight = Math.round(  wVal );
            }
            if ( mVal ==   0 |  mVal ==   1) {
               QB.arrayValue(dict, [ i]).value .missed = Math.round(  mVal );
            }
            break ___l1460751;
         }
      } 
   }
   QB.sub_Close(ff);
}
async function sub_SaveStudyStats(filename/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var ff = 0;  /* INTEGER */ var i = 0;  /* LONG */ 
   ff = Math.round( QB.func_FreeFile() );
   await QB.sub_Open(filename, QB.OUTPUT, ff);
   var ___v2321104 = 0; ___l3999795: for ( i=  1; (1 > 0) ? ( i <=  dictCount) : ( i >=  dictCount);  i+=1) { if (QB.halted()) { return; } ___v2321104++;   if (___v2321104 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(dict, [ i]).value .weight !=   3 | QB.arrayValue(dict, [ i]).value .missed !=   0) {
         await QB.sub_PrintToFile(ff, [  (QB.func_Chr(  34))  + QB.arrayValue(dict, [ i]).value .spanish + (QB.func_Chr(  34))  + ","  + (QB.func__Trim( (QB.func_Str( QB.arrayValue(dict, [ i]).value .weight))))  + ","  + (QB.func__Trim( (QB.func_Str( QB.arrayValue(dict, [ i]).value .missed))))]);
      }
   } 
   QB.sub_Close(ff);
}
async function func_CountMissedWords() {
if (QB.halted()) { return; }; 
var CountMissedWords = null;
/* implicit variables: */ 
   var i = 0;  /* LONG */ var c = 0;  /* LONG */ 
   c = Math.round(  0 );
   var ___v9034233 = 0; ___l8875123: for ( i=  1; (1 > 0) ? ( i <=  dictCount) : ( i >=  dictCount);  i+=1) { if (QB.halted()) { return; } ___v9034233++;   if (___v9034233 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(dict, [ i]).value .missed ==   1) {
         c = Math.round(  c +  1 );
      }
   } 
   CountMissedWords = Math.round(  c );
return CountMissedWords;
}
async function sub_ApplySearchFilter() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* LONG */ 
   var qLower = '';  /* STRING */ var sLower = '';  /* STRING */ var eLower = '';  /* STRING */ 
   filteredCount = Math.round(  0 );
   totalMatches = Math.round(  0 );
   scrollOffset = Math.round(  0 );
   qLower = (await func_ToSpanishLower( (QB.func__Trim(  searchQuery))));
   var ___v2306401 = 0; ___l5968401: for ( i=  1; (1 > 0) ? ( i <=  dictCount) : ( i >=  dictCount);  i+=1) { if (QB.halted()) { return; } ___v2306401++;   if (___v2306401 % 100 == 0) { await QB.autoLimit(); }
      if ((QB.func_Len(  qLower))  ==   0) {
         totalMatches = Math.round(  totalMatches +  1 );
         if ( filteredCount < MAX_SEARCH_RESULTS) {
            filteredCount = Math.round(  filteredCount +  1 );
            QB.arrayValue(filteredIdx, [ filteredCount]).value = Math.round(  i );
         }
      } else {
         sLower = (await func_ToSpanishLower( QB.arrayValue(dict, [ i]).value .spanish));
         eLower = (await func_ToSpanishLower( QB.arrayValue(dict, [ i]).value .english));
         if ((QB.func_InStr(  sLower,    qLower))  > 0 | (QB.func_InStr(  eLower,    qLower))  > 0) {
            totalMatches = Math.round(  totalMatches +  1 );
            if ( filteredCount < MAX_SEARCH_RESULTS) {
               filteredCount = Math.round(  filteredCount +  1 );
               QB.arrayValue(filteredIdx, [ filteredCount]).value = Math.round(  i );
            }
         }
      }
   } 
   if ( filteredCount > 0) {
      selectedEntry = Math.round( QB.arrayValue(filteredIdx, [ 1]).value );
   } else {
      selectedEntry = Math.round(  0 );
   }
}
async function sub_SetupNewQuizQuestion() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* LONG */ var j = 0;  /* INTEGER */ var candidate = 0;  /* LONG */ var duplicate = 0;  /* INTEGER */ 
   var totalWeight = 0;  /* LONG */ var roll = 0;  /* LONG */ var running = 0;  /* LONG */ var mCount = 0;  /* LONG */ 
   if ( dictCount < 1) {
      return;
   }
   quizPickedSlot = Math.round(  0 );
   spellInput = "";
   spellShiftOn = Math.round(  0 );
   spellChecked = Math.round(  0 );
   spellWasCorrect = Math.round(  0 );
   spellHintsUsed = Math.round(  0 );
   statusIsError = Math.round(  0 );
   mCount = Math.round( await func_CountMissedWords() );
   if ( missedOnlyMode ==   1 &  mCount ==   0) {
      missedOnlyMode = Math.round(  0 );
   }
   totalWeight = Math.round(  0 );
   var ___v2441943 = 0; ___l3745893: for ( i=  1; (1 > 0) ? ( i <=  dictCount) : ( i >=  dictCount);  i+=1) { if (QB.halted()) { return; } ___v2441943++;   if (___v2441943 % 100 == 0) { await QB.autoLimit(); }
      if ( missedOnlyMode ==   0 | QB.arrayValue(dict, [ i]).value .missed ==   1) {
         if ( i !=   lastQuestionIdx |  dictCount ==   1 | ( missedOnlyMode ==   1 &  mCount ==   1) ) {
            totalWeight = Math.round(  totalWeight + QB.arrayValue(dict, [ i]).value .weight );
         }
      }
   } 
   roll = Math.round( (QB.func_Int( QB.func_Rnd() *  totalWeight))  +  1 );
   running = Math.round(  0 );
   quizQuestionIdx = Math.round(  1 );
   var ___v4836138 = 0; ___l4185213: for ( i=  1; (1 > 0) ? ( i <=  dictCount) : ( i >=  dictCount);  i+=1) { if (QB.halted()) { return; } ___v4836138++;   if (___v4836138 % 100 == 0) { await QB.autoLimit(); }
      if ( missedOnlyMode ==   0 | QB.arrayValue(dict, [ i]).value .missed ==   1) {
         if ( i !=   lastQuestionIdx |  dictCount ==   1 | ( missedOnlyMode ==   1 &  mCount ==   1) ) {
            running = Math.round(  running + QB.arrayValue(dict, [ i]).value .weight );
            if ( roll <=  running) {
               quizQuestionIdx = Math.round(  i );
               break ___l4185213;
            }
         }
      }
   } 
   lastQuestionIdx = Math.round(  quizQuestionIdx );
   if ( dictCount >=  4) {
      quizCorrectSlot = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  1 );
      QB.arrayValue(quizChoices, [ quizCorrectSlot]).value = Math.round(  quizQuestionIdx );
      var ___v1952748 = 0; ___l7116151: for ( i=  1; (1 > 0) ? ( i <=  4) : ( i >=  4);  i+=1) { if (QB.halted()) { return; } ___v1952748++;   if (___v1952748 % 100 == 0) { await QB.autoLimit(); }
         if ( i !=   quizCorrectSlot) {
            var ___v1121866 = 0; ___l9288051: do { if (QB.halted()) { return; }___v1121866++;   if (___v1121866 % 100 == 0) { await QB.autoLimit(); }
               candidate = Math.round( (QB.func_Int( QB.func_Rnd() *  dictCount))  +  1 );
               duplicate = Math.round(  0 );
               if ( candidate ==   quizQuestionIdx) {
                  duplicate = Math.round(  1 );
               }
               var ___v4720581 = 0; ___l5976256: for ( j=  1; (1 > 0) ? ( j <=  i -  1) : ( j >=  i -  1);  j+=1) { if (QB.halted()) { return; } ___v4720581++;   if (___v4720581 % 100 == 0) { await QB.autoLimit(); }
                  if (QB.arrayValue(quizChoices, [ j]).value  ==   candidate) {
                     duplicate = Math.round(  1 );
                  }
               } 
            } while (( duplicate ==   1))
            QB.arrayValue(quizChoices, [ i]).value = Math.round(  candidate );
         }
      } 
   }
}
async function sub_DrawScreen() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ 
   var btnBg = 0;  /* _UNSIGNED LONG */ var statusBg = 0;  /* _UNSIGNED LONG */ var statusFg = 0;  /* _UNSIGNED LONG */ 
   btnCount = Math.round(  0 );
   QB.sub_Cls(undefined,   (QB.func__RGB32(  22,    26,    34)));
   QB.sub_Line(false,  0 ,   0, false,  735 ,   52,   (QB.func__RGB32(  15,    76,    129)) , 'BF', undefined);
   QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,   (QB.func__RGB32(  15,    76,    129)));
   QB.sub__PrintString( 12 ,   18,   "TERMS:"  + (QB.func__Trim( (QB.func_Str(  dictCount)))));
   await sub_RegisterBtn(  125,    10,    115,    28,   "1. DICT" ,   "MODE_DICT" ,   "");
   await sub_RegisterBtn(  240,    10,    145,    28,   "2. QUIZ" ,   "MODE_QUIZ" ,   "");
   await sub_RegisterBtn(  385,    10,    135,    28,   "3. SPELL" ,   "MODE_SPELL" ,   "");
   await sub_RegisterBtn(  520,    10,    115,    28,   "4. + ADD" ,   "MODE_ADD" ,   "");
   await sub_RegisterBtn(  635,    10,    100,    28,   "GITHUB" ,   "GH_CONFIG" ,   "");
   if ( statusIsError ==   1) {
      statusBg = Math.round( (QB.func__RGB32(  145,    35,    35)) );
      statusFg = Math.round( (QB.func__RGB32(  255,    240,    240)) );
   } else {
      statusBg = Math.round( (QB.func__RGB32(  32,    38,    50)) );
      statusFg = Math.round( (QB.func__RGB32(  255,    215,    100)) );
   }
   QB.sub_Line(false,  20 ,   62, false,  725 ,   92,    statusBg, 'BF', undefined);
   QB.sub_Line(false,  20 ,   62, false,  725 ,   92,   (QB.func__RGB32(  80,    92,    112)) , 'B', undefined);
   QB.sub_Color(  statusFg,    statusBg);
   QB.sub__PrintString( 32 ,   70,   (QB.func_Left(  statusMsg,    84)));
   ___v1798958: { var ___v5440120 =  appMode; 
      if (___v5440120 ==  1) {___v9045077: { 
      await sub_DrawDictionaryMode();
      } } else if (___v5440120 ==  2) {___v2713823: { 
      await sub_DrawQuizMode();
      } } else if (___v5440120 ==  3) {___v2361271: { 
      await sub_DrawSpellingMode();
      } } else if (___v5440120 ==  4) {___v832869: { 
      await sub_DrawAddWordMode();
    }  } } 
   var textX = 0;  /* INTEGER */ 
   var ___v7871563 = 0; ___l5051253: for ( i=  1; (1 > 0) ? ( i <=  btnCount) : ( i >=  btnCount);  i+=1) { if (QB.halted()) { return; } ___v7871563++;   if (___v7871563 % 100 == 0) { await QB.autoLimit(); }
      btnBg = Math.round( (await func_GetButtonColor( QB.arrayValue(btns, [ i]).value .action,   QB.arrayValue(btns, [ i]).value .param)) );
      QB.sub_Line(false, QB.arrayValue(btns, [ i]).value .x ,  QB.arrayValue(btns, [ i]).value .y, false, QB.arrayValue(btns, [ i]).value .x + QB.arrayValue(btns, [ i]).value .w -  8 ,  QB.arrayValue(btns, [ i]).value .y + QB.arrayValue(btns, [ i]).value .h,    btnBg, 'BF', undefined);
      QB.sub_Line(false, QB.arrayValue(btns, [ i]).value .x ,  QB.arrayValue(btns, [ i]).value .y, false, QB.arrayValue(btns, [ i]).value .x + QB.arrayValue(btns, [ i]).value .w -  8 ,  QB.arrayValue(btns, [ i]).value .y + QB.arrayValue(btns, [ i]).value .h,   (QB.func__RGB32(  130,    145,    165)) , 'B', undefined);
      QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,    btnBg);
      if (QB.arrayValue(btns, [ i]).value .action ==  "QUIZ_CHOICE" ) {
         textX = Math.round( QB.arrayValue(btns, [ i]).value .x +  10 );
      } else {
         textX = Math.round( QB.arrayValue(btns, [ i]).value .x +  QB.func_Fix(QB.func_Cint((QB.arrayValue(btns, [ i]).value .w -  8 - (QB.func_Len( QB.arrayValue(btns, [ i]).value .label))  *  8)  ) / QB.func_Cint(   2)) );
      }
      QB.sub__PrintString( textX ,  QB.arrayValue(btns, [ i]).value .y +  QB.func_Fix(QB.func_Cint((QB.arrayValue(btns, [ i]).value .h -  16)  ) / QB.func_Cint(   2)),   (QB.func_Left( QB.arrayValue(btns, [ i]).value .label,    QB.func_Fix(QB.func_Cint((QB.arrayValue(btns, [ i]).value .w -  12)  ) / QB.func_Cint(   8)))));
   } 
}
async function sub_DrawDictionaryMode() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var acc = QB.initArray([{l: 1,u: 9}], '');  /* STRING */ 
   var col = 0;  /* INTEGER */ var r = 0;  /* INTEGER */ var idx = 0;  /* LONG */ var rowY = 0;  /* INTEGER */ 
   var rowBg = 0;  /* _UNSIGNED LONG */ 
   QB.sub_Color( (QB.func__RGB32(  190,    215,    240)) ,   (QB.func__RGB32(  22,    26,    34)));
   QB.sub__PrintString( 20 ,   104,   "[Tap accents below to filter Spanish/English entries]");
   QB.sub_Line(false,  20 ,   124, false,  410 ,   160,   (QB.func__RGB32(  38,    44,    56)) , 'BF', undefined);
   QB.sub_Line(false,  20 ,   124, false,  410 ,   160,   (QB.func__RGB32(  80,    200,    120)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,   (QB.func__RGB32(  38,    44,    56)));
   QB.sub__PrintString( 25 ,   135,    searchQuery + "_");
   await sub_RegisterBtn(  430,    124,    95,    36,   "BKSP" ,   "BKSP_SEARCH" ,   "");
   await sub_RegisterBtn(  530,    124,    95,    36,   "CLEAR" ,   "CLEAR_SEARCH" ,   "");
   QB.arrayValue(acc, [ 1]).value = "á";
   QB.arrayValue(acc, [ 2]).value = "é";
   QB.arrayValue(acc, [ 3]).value = "í";
   QB.arrayValue(acc, [ 4]).value = "ó";
   QB.arrayValue(acc, [ 5]).value = "ú";
   QB.arrayValue(acc, [ 6]).value = "ü";
   QB.arrayValue(acc, [ 7]).value = "ñ";
   QB.arrayValue(acc, [ 8]).value = "¿";
   QB.arrayValue(acc, [ 9]).value = "¡";
   var ___v1925381 = 0; ___l9859242: for ( col=  1; (1 > 0) ? ( col <=  9) : ( col >=  9);  col+=1) { if (QB.halted()) { return; } ___v1925381++;   if (___v1925381 % 100 == 0) { await QB.autoLimit(); }
      await sub_RegisterBtn(  20 + ( col -  1)  *  56,    168,    48,    32,   QB.arrayValue(acc, [ col]).value ,   "ADD_CHAR" ,   QB.arrayValue(acc, [ col]).value);
   } 
   QB.sub_Color( (QB.func__RGB32(  160,    180,    205)) ,   (QB.func__RGB32(  22,    26,    34)));
   QB.sub__PrintString( 440 ,   104,   "Matches:"  + (QB.func_Str(  totalMatches))  + "/"  + (QB.func_Str(  dictCount)));
   await sub_RegisterBtn(  635,    124,    95,    32,   "UP" ,   "SCROLL_UP" ,   "");
   await sub_RegisterBtn(  635,    168,    95,    32,   "DOWN" ,   "SCROLL_DOWN" ,   "");
   QB.sub_Line(false,  20 ,   210, false,  725 ,   404,   (QB.func__RGB32(  30,    35,    45)) , 'BF', undefined);
   QB.sub_Line(false,  20 ,   210, false,  725 ,   404,   (QB.func__RGB32(  80,    95,    115)) , 'B', undefined);
   var ___v9759841 = 0; ___l3514438: for ( r=  1; (1 > 0) ? ( r <=  LIST_ROWS) : ( r >=  LIST_ROWS);  r+=1) { if (QB.halted()) { return; } ___v9759841++;   if (___v9759841 % 100 == 0) { await QB.autoLimit(); }
      if ( scrollOffset +  r <=  filteredCount) {
         idx = Math.round( QB.arrayValue(filteredIdx, [ scrollOffset +  r]).value );
         rowY = Math.round(  211 + ( r -  1)  *  32 );
         if ( idx ==   selectedEntry) {
            rowBg = Math.round( (QB.func__RGB32(  45,    95,    150)) );
         } else if ( r %  2 ==   0) {
            rowBg = Math.round( (QB.func__RGB32(  35,    41,    53)) );
         } else {
            rowBg = Math.round( (QB.func__RGB32(  30,    35,    45)) );
         }
         QB.sub_Line(false,  21 ,   rowY, false,  724 ,   rowY +  30,    rowBg, 'BF', undefined);
         QB.sub_Color( (QB.func__RGB32(  255,    230,    140)) ,    rowBg);
         QB.sub__PrintString( 26 ,   rowY +  8,   (QB.func_Left( QB.arrayValue(dict, [ idx]).value .spanish,    32)));
         QB.sub_Color( (QB.func__RGB32(  235,    240,    248)) ,    rowBg);
         QB.sub__PrintString( 300 ,   rowY +  8,   (QB.func_Left( QB.arrayValue(dict, [ idx]).value .english,    40)));
         if (QB.arrayValue(dict, [ idx]).value .missed ==   1) {
            QB.sub_Color( (QB.func__RGB32(  255,    120,    120)) ,    rowBg);
            QB.sub__PrintString( 635 ,   rowY +  8,   "[MISSED]");
         } else if (QB.arrayValue(dict, [ idx]).value .weight ==   1) {
            QB.sub_Color( (QB.func__RGB32(  120,    230,    150)) ,    rowBg);
            QB.sub__PrintString( 625 ,   rowY +  8,   "[MASTERED]");
         }
      }
   } 
   QB.sub_Line(false,  20 ,   418, false,  725 ,   535,   (QB.func__RGB32(  28,    34,    44)) , 'BF', undefined);
   QB.sub_Line(false,  20 ,   418, false,  725 ,   535,   (QB.func__RGB32(  80,    140,    200)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  150,    210,    255)) ,   (QB.func__RGB32(  28,    34,    44)));
   QB.sub__PrintString( 28 ,   430,   "SELECTED ENTRY DETAILS:");
   if ( selectedEntry >=  1 &  selectedEntry <=  dictCount) {
      QB.sub_Color( (QB.func__RGB32(  255,    225,    120)) ,   (QB.func__RGB32(  28,    34,    44)));
      QB.sub__PrintString( 28 ,   458,   "Spanish: "  + (QB.func_Left( QB.arrayValue(dict, [ selectedEntry]).value .spanish,    74)));
      QB.sub_Color( (QB.func__RGB32(  230,    245,    235)) ,   (QB.func__RGB32(  28,    34,    44)));
      QB.sub__PrintString( 28 ,   484,   "English: "  + (QB.func_Left( QB.arrayValue(dict, [ selectedEntry]).value .english,    74)));
      QB.sub_Color( (QB.func__RGB32(  165,    185,    210)) ,   (QB.func__RGB32(  28,    34,    44)));
      QB.sub__PrintString( 28 ,   510,   "Study Priority Weight:"  + (QB.func_Str( QB.arrayValue(dict, [ selectedEntry]).value .weight)));
   }
}
async function sub_DrawQuizMode() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ var slotY = 0;  /* INTEGER */ var mCount = 0;  /* LONG */ var choiceIdx = 0;  /* LONG */ 
   var promptHeader = '';  /* STRING */ var promptWord = '';  /* STRING */ var choiceText = '';  /* STRING */ var poolLabel = '';  /* STRING */ 
   mCount = Math.round( await func_CountMissedWords() );
   QB.sub_Line(false,  20 ,   108, false,  725 ,   158,   (QB.func__RGB32(  32,    38,    50)) , 'BF', undefined);
   QB.sub_Line(false,  20 ,   108, false,  725 ,   158,   (QB.func__RGB32(  75,    90,    110)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  130,    230,    160)) ,   (QB.func__RGB32(  32,    38,    50)));
   QB.sub__PrintString( 25 ,   125,   "SCORE:"  + (QB.func_Str(  quizScore))  + "/"  + (QB.func_Str(  quizTotal)));
   if ( missedOnlyMode ==   1) {
      poolLabel = "POOL: MISSED ("  + (QB.func__Trim( (QB.func_Str(  mCount))))  + ")";
   } else {
      poolLabel = "POOL: ALL (Missed:"  + (QB.func__Trim( (QB.func_Str(  mCount))))  + ")";
   }
   await sub_RegisterBtn(  150,    116,    220,    34,    poolLabel,   "TOGGLE_POOL" ,   "");
   if ( quizDirection ==   1) {
      await sub_RegisterBtn(  375,    116,    215,    34,   "DIR: SPAN -> ENG" ,   "TOGGLE_DIR" ,   "");
      promptHeader = "Translate this Spanish word or phrase into English:";
      promptWord = QB.arrayValue(dict, [ quizQuestionIdx]).value .spanish;
   } else {
      await sub_RegisterBtn(  375,    116,    215,    34,   "DIR: ENG -> SPAN" ,   "TOGGLE_DIR" ,   "");
      promptHeader = "Translate this English definition into Spanish:";
      promptWord = QB.arrayValue(dict, [ quizQuestionIdx]).value .english;
   }
   await sub_RegisterBtn(  595,    116,    130,    34,   "RESET STATS" ,   "RESET_STATS" ,   "");
   QB.sub_Line(false,  20 ,   174, false,  725 ,   290,   (QB.func__RGB32(  34,    42,    56)) , 'BF', undefined);
   QB.sub_Line(false,  20 ,   174, false,  725 ,   290,   (QB.func__RGB32(  95,    150,    210)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  170,    205,    240)) ,   (QB.func__RGB32(  34,    42,    56)));
   QB.sub__PrintString( 25 ,   192,    promptHeader);
   QB.sub_Color( (QB.func__RGB32(  255,    235,    130)) ,   (QB.func__RGB32(  34,    42,    56)));
   QB.sub__PrintString( 25 ,   228,   (QB.func_Left(  promptWord,    84)));
   var ___v7420856 = 0; ___l4860913: for ( i=  1; (1 > 0) ? ( i <=  4) : ( i >=  4);  i+=1) { if (QB.halted()) { return; } ___v7420856++;   if (___v7420856 % 100 == 0) { await QB.autoLimit(); }
      slotY = Math.round(  310 + ( i -  1)  *  40 );
      choiceIdx = Math.round( QB.arrayValue(quizChoices, [ i]).value );
      if ( quizDirection ==   1) {
         choiceText = (QB.func_Chr(  64 +  i))  + ")  "  + QB.arrayValue(dict, [ choiceIdx]).value .english;
      } else {
         choiceText = (QB.func_Chr(  64 +  i))  + ")  "  + QB.arrayValue(dict, [ choiceIdx]).value .spanish;
      }
      await sub_RegisterBtn(  20,    slotY,    713,    22,    choiceText,   "QUIZ_CHOICE" ,   (QB.func__Trim( (QB.func_Str(  i)))));
   } 
   if ( quizPickedSlot > 0) {
      await sub_RegisterBtn(  220,    632,    300,    56,   "NEXT QUESTION ->" ,   "NEXT_Q" ,   "");
   }
}
async function sub_DrawSpellingMode() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var mCount = 0;  /* LONG */ 
   var poolLabel = '';  /* STRING */ var submitLabel = '';  /* STRING */ var hintLabel = '';  /* STRING */ 
   var boxBorder = 0;  /* _UNSIGNED LONG */ var boxBg = 0;  /* _UNSIGNED LONG */ 
   mCount = Math.round( await func_CountMissedWords() );
   QB.sub_Line(false,  20 ,   106, false,  725 ,   152,   (QB.func__RGB32(  32,    38,    50)) , 'BF', undefined);
   QB.sub_Line(false,  20 ,   106, false,  725 ,   152,   (QB.func__RGB32(  75,    90,    110)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  130,    230,    160)) ,   (QB.func__RGB32(  32,    38,    50)));
   QB.sub__PrintString( 25 ,   121,   "SCORE:"  + (QB.func_Str(  quizScore))  + "/"  + (QB.func_Str(  quizTotal)));
   if ( missedOnlyMode ==   1) {
      poolLabel = "POOL: MISSED ("  + (QB.func__Trim( (QB.func_Str(  mCount))))  + ")";
   } else {
      poolLabel = "POOL: ALL (Missed:"  + (QB.func__Trim( (QB.func_Str(  mCount))))  + ")";
   }
   await sub_RegisterBtn(  155,    113,    225,    32,    poolLabel,   "TOGGLE_POOL" ,   "");
   QB.sub_Color( (QB.func__RGB32(  170,    205,    240)) ,   (QB.func__RGB32(  32,    38,    50)));
   QB.sub__PrintString( 400 ,   121,   "ENGLISH -> SPANISH");
   await sub_RegisterBtn(  595,    113,    128,    32,   "RESET STATS" ,   "RESET_STATS" ,   "");
   QB.sub_Line(false,  20 ,   164, false,  725 ,   246,   (QB.func__RGB32(  34,    42,    56)) , 'BF', undefined);
   QB.sub_Line(false,  20 ,   164, false,  725 ,   246,   (QB.func__RGB32(  95,    150,    210)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  170,    205,    240)) ,   (QB.func__RGB32(  34,    42,    56)));
   QB.sub__PrintString( 25 ,   176,   "Spell the Spanish word or phrase for:");
   QB.sub_Color( (QB.func__RGB32(  255,    235,    130)) ,   (QB.func__RGB32(  34,    42,    56)));
   QB.sub__PrintString( 25 ,   206,   (QB.func_Left( QB.arrayValue(dict, [ quizQuestionIdx]).value .english,    84)));
   if ( spellChecked ==   0) {
      boxBg = Math.round( (QB.func__RGB32(  38,    44,    56)) );
      boxBorder = Math.round( (QB.func__RGB32(  80,    200,    120)) );
   } else if ( spellWasCorrect ==   1) {
      boxBg = Math.round( (QB.func__RGB32(  26,    78,    48)) );
      boxBorder = Math.round( (QB.func__RGB32(  80,    220,    120)) );
   } else {
      boxBg = Math.round( (QB.func__RGB32(  92,    34,    34)) );
      boxBorder = Math.round( (QB.func__RGB32(  235,    95,    95)) );
   }
   QB.sub_Line(false,  20 ,   258, false,  725 ,   342,    boxBg, 'BF', undefined);
   QB.sub_Line(false,  20 ,   258, false,  725 ,   342,    boxBorder, 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  200,    220,    240)) ,    boxBg);
   QB.sub__PrintString( 28 ,   268,   "Your Spanish Spelling:");
   QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,    boxBg);
   if ( spellChecked ==   0) {
      QB.sub__PrintString( 28 ,   294,    spellInput + "_");
   } else {
      QB.sub__PrintString( 28 ,   294,    spellInput);
      if ( spellWasCorrect ==   0) {
         QB.sub_Color( (QB.func__RGB32(  140,    255,    160)) ,    boxBg);
         QB.sub__PrintString( 28 ,   318,   "Correct Answer: "  + (QB.func_Left( QB.arrayValue(dict, [ quizQuestionIdx]).value .spanish,    68)));
      }
   }
   await sub_DrawVirtualKeyboard(  0);
   await sub_RegisterBtn(  20,    594,    275,    40,   "SPACE" ,   "VK_SPACE" ,   "");
   if ( spellHintsUsed > 0) {
      hintLabel = "HINT ("  + (QB.func__Trim( (QB.func_Str(  spellHintsUsed))))  + ")";
   } else {
      hintLabel = "HINT";
   }
   await sub_RegisterBtn(  310,    594,    125,    40,    hintLabel,   "VK_HINT" ,   "");
   if ( spellChecked ==   0) {
      submitLabel = "CHECK ANSWER";
   } else {
      submitLabel = "NEXT WORD ->";
   }
   await sub_RegisterBtn(  450,    594,    275,    40,    submitLabel,   "VK_SUBMIT" ,   "");
}
async function sub_DrawAddWordMode() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var b1 = 0;  /* _UNSIGNED LONG */ var b2 = 0;  /* _UNSIGNED LONG */ 
   if ( addActiveField ==   1) {
      b1 = Math.round( (QB.func__RGB32(  80,    200,    120)) );
   } else {
      b1 = Math.round( (QB.func__RGB32(  90,    100,    115)) );
   }
   if ( addActiveField ==   2) {
      b2 = Math.round( (QB.func__RGB32(  80,    200,    120)) );
   } else {
      b2 = Math.round( (QB.func__RGB32(  90,    100,    115)) );
   }
   QB.sub_Color( (QB.func__RGB32(  200,    220,    240)) ,   (QB.func__RGB32(  22,    26,    34)));
   QB.sub__PrintString( 25 ,   108,   "1. Spanish Word or Phrase (Tap box to focus):");
   QB.sub_Line(false,  20 ,   130, false,  725 ,   176,   (QB.func__RGB32(  38,    44,    56)) , 'BF', undefined);
   QB.sub_Line(false,  20 ,   130, false,  725 ,   176,    b1, 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,   (QB.func__RGB32(  38,    44,    56)));
   if ( addActiveField ==   1) {
      QB.sub__PrintString( 32 ,   145,    addSpanish + "_");
   } else {
      QB.sub__PrintString( 32 ,   145,    addSpanish);
   }
   QB.sub_Color( (QB.func__RGB32(  200,    220,    240)) ,   (QB.func__RGB32(  22,    26,    34)));
   QB.sub__PrintString( 25 ,   184,   "2. English Definition (Tap box to focus):");
   QB.sub_Line(false,  20 ,   205, false,  725 ,   251,   (QB.func__RGB32(  38,    44,    56)) , 'BF', undefined);
   QB.sub_Line(false,  20 ,   205, false,  725 ,   251,    b2, 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,   (QB.func__RGB32(  38,    44,    56)));
   if ( addActiveField ==   2) {
      QB.sub__PrintString( 32 ,   220,    addEnglish + "_");
   } else {
      QB.sub__PrintString( 32 ,   220,    addEnglish);
   }
   await sub_DrawVirtualKeyboard(  1);
   await sub_RegisterBtn(  20,    594,    275,    40,   "SPACE" ,   "VK_SPACE" ,   "");
   await sub_RegisterBtn(  375,    594,    355,    40,   "SAVE & SYNC TO GITHUB" ,   "SAVE_NEW_WORD" ,   "");
}
async function sub_DrawVirtualKeyboard(includeSwitch/*INTEGER*/) {
if (QB.halted()) { return; }; includeSwitch = Math.round(includeSwitch); 
/* implicit variables: */ 
   var col = 0;  /* INTEGER */ var keyLbl = '';  /* STRING */ 
   var r1 = QB.initArray([{l: 1,u: 11}], '');  /* STRING */ var r2 = QB.initArray([{l: 1,u: 10}], '');  /* STRING */ var r3 = QB.initArray([{l: 1,u: 10}], '');  /* STRING */ var r4 = QB.initArray([{l: 1,u: 9}], '');  /* STRING */ 
   QB.arrayValue(r1, [ 1]).value = "á";
   QB.arrayValue(r1, [ 2]).value = "é";
   QB.arrayValue(r1, [ 3]).value = "í";
   QB.arrayValue(r1, [ 4]).value = "ó";
   QB.arrayValue(r1, [ 5]).value = "ú";
   QB.arrayValue(r1, [ 6]).value = "ü";
   QB.arrayValue(r1, [ 7]).value = "ñ";
   QB.arrayValue(r1, [ 8]).value = "¿";
   QB.arrayValue(r1, [ 9]).value = "¡";
   QB.arrayValue(r1, [ 10]).value = "-";
   QB.arrayValue(r1, [ 11]).value = "'";
   var ___v5727899 = 0; ___l8026550: for ( col=  1; (1 > 0) ? ( col <=  11) : ( col >=  11);  col+=1) { if (QB.halted()) { return; } ___v5727899++;   if (___v5727899 % 100 == 0) { await QB.autoLimit(); }
      keyLbl = QB.arrayValue(r1, [ col]).value;
      if ( spellShiftOn ==   1) {
         keyLbl = (await func_ToSpanishUpper(  keyLbl));
      }
      await sub_RegisterBtn(  20 + ( col -  1)  *  58,    358,    50,    40,    keyLbl,   "VK_CHAR" ,   QB.arrayValue(r1, [ col]).value);
   } 
   QB.arrayValue(r2, [ 1]).value = "q";
   QB.arrayValue(r2, [ 2]).value = "w";
   QB.arrayValue(r2, [ 3]).value = "e";
   QB.arrayValue(r2, [ 4]).value = "r";
   QB.arrayValue(r2, [ 5]).value = "t";
   QB.arrayValue(r2, [ 6]).value = "y";
   QB.arrayValue(r2, [ 7]).value = "u";
   QB.arrayValue(r2, [ 8]).value = "i";
   QB.arrayValue(r2, [ 9]).value = "o";
   QB.arrayValue(r2, [ 10]).value = "p";
   var ___v9712480 = 0; ___l943555: for ( col=  1; (1 > 0) ? ( col <=  10) : ( col >=  10);  col+=1) { if (QB.halted()) { return; } ___v9712480++;   if (___v9712480 % 100 == 0) { await QB.autoLimit(); }
      keyLbl = QB.arrayValue(r2, [ col]).value;
      if ( spellShiftOn ==   1) {
         keyLbl = (await func_ToSpanishUpper(  keyLbl));
      }
      await sub_RegisterBtn(  20 + ( col -  1)  *  58,    416,    50,    40,    keyLbl,   "VK_CHAR" ,   QB.arrayValue(r2, [ col]).value);
   } 
   await sub_RegisterBtn(  600,    416,    130,    40,   "BKSP" ,   "VK_BKSP" ,   "");
   QB.arrayValue(r3, [ 1]).value = "a";
   QB.arrayValue(r3, [ 2]).value = "s";
   QB.arrayValue(r3, [ 3]).value = "d";
   QB.arrayValue(r3, [ 4]).value = "f";
   QB.arrayValue(r3, [ 5]).value = "g";
   QB.arrayValue(r3, [ 6]).value = "h";
   QB.arrayValue(r3, [ 7]).value = "j";
   QB.arrayValue(r3, [ 8]).value = "k";
   QB.arrayValue(r3, [ 9]).value = "l";
   QB.arrayValue(r3, [ 10]).value = "ñ";
   var ___v3564434 = 0; ___l2033024: for ( col=  1; (1 > 0) ? ( col <=  10) : ( col >=  10);  col+=1) { if (QB.halted()) { return; } ___v3564434++;   if (___v3564434 % 100 == 0) { await QB.autoLimit(); }
      keyLbl = QB.arrayValue(r3, [ col]).value;
      if ( spellShiftOn ==   1) {
         keyLbl = (await func_ToSpanishUpper(  keyLbl));
      }
      await sub_RegisterBtn(  20 + ( col -  1)  *  58,    474,    50,    40,    keyLbl,   "VK_CHAR" ,   QB.arrayValue(r3, [ col]).value);
   } 
   if ( includeSwitch ==   1) {
      await sub_RegisterBtn(  600,    474,    130,    40,   "NEXT FIELD" ,   "VK_SWITCH" ,   "");
   } else {
      await sub_RegisterBtn(  600,    474,    85,    40,   "CLEAR" ,   "VK_CLEAR" ,   "");
   }
   await sub_RegisterBtn(  20,    532,    110,    40,   "SHIFT" ,   "VK_SHIFT" ,   "");
   QB.arrayValue(r4, [ 1]).value = "z";
   QB.arrayValue(r4, [ 2]).value = "x";
   QB.arrayValue(r4, [ 3]).value = "c";
   QB.arrayValue(r4, [ 4]).value = "v";
   QB.arrayValue(r4, [ 5]).value = "b";
   QB.arrayValue(r4, [ 6]).value = "n";
   QB.arrayValue(r4, [ 7]).value = "m";
   QB.arrayValue(r4, [ 8]).value = ",";
   QB.arrayValue(r4, [ 9]).value = ".";
   var ___v5148522 = 0; ___l366079: for ( col=  1; (1 > 0) ? ( col <=  9) : ( col >=  9);  col+=1) { if (QB.halted()) { return; } ___v5148522++;   if (___v5148522 % 100 == 0) { await QB.autoLimit(); }
      keyLbl = QB.arrayValue(r4, [ col]).value;
      if ( spellShiftOn ==   1) {
         keyLbl = (await func_ToSpanishUpper(  keyLbl));
      }
      await sub_RegisterBtn(  136 + ( col -  1)  *  58,    532,    50,    40,    keyLbl,   "VK_CHAR" ,   QB.arrayValue(r4, [ col]).value);
   } 
   await sub_RegisterBtn(  650,    532,    80,    40,   "CLEAR" ,   "VK_CLEAR" ,   "");
}
async function sub_RegisterBtn(x/*INTEGER*/,y/*INTEGER*/,w/*INTEGER*/,h/*INTEGER*/,lbl/*STRING*/,act/*STRING*/,prm/*STRING*/) {
if (QB.halted()) { return; }; x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h); 
/* implicit variables: */ 
   btnCount = Math.round(  btnCount +  1 );
   QB.arrayValue(btns, [ btnCount]).value .x = Math.round(  x );
   QB.arrayValue(btns, [ btnCount]).value .y = Math.round(  y );
   QB.arrayValue(btns, [ btnCount]).value .w = Math.round(  w );
   QB.arrayValue(btns, [ btnCount]).value .h = Math.round(  h );
   QB.arrayValue(btns, [ btnCount]).value .label =  lbl;
   QB.arrayValue(btns, [ btnCount]).value .action =  act;
   QB.arrayValue(btns, [ btnCount]).value .param =  prm;
}
async function func_GetButtonColor(act/*STRING*/,param/*STRING*/) {
if (QB.halted()) { return; }; 
var GetButtonColor = null;
/* implicit variables: */ 
   var slot = 0;  /* INTEGER */ 
   ___v6653845: { var ___v7114061 =  act; 
      if (___v7114061 == "MODE_DICT") {___v8600287: { 
      if ( appMode ==   1) {
         GetButtonColor = Math.round( (QB.func__RGB32(  34,    139,    74)) );
      } else {
         GetButtonColor = Math.round( (QB.func__RGB32(  52,    62,    78)) );
      }
      } } else if (___v7114061 == "MODE_QUIZ") {___v438575: { 
      if ( appMode ==   2) {
         GetButtonColor = Math.round( (QB.func__RGB32(  34,    139,    74)) );
      } else {
         GetButtonColor = Math.round( (QB.func__RGB32(  52,    62,    78)) );
      }
      } } else if (___v7114061 == "MODE_SPELL") {___v3765875: { 
      if ( appMode ==   3) {
         GetButtonColor = Math.round( (QB.func__RGB32(  34,    139,    74)) );
      } else {
         GetButtonColor = Math.round( (QB.func__RGB32(  52,    62,    78)) );
      }
      } } else if (___v7114061 == "MODE_ADD") {___v1632485: { 
      if ( appMode ==   4) {
         GetButtonColor = Math.round( (QB.func__RGB32(  34,    139,    74)) );
      } else {
         GetButtonColor = Math.round( (QB.func__RGB32(  52,    62,    78)) );
      }
      } } else if (___v7114061 == "GH_CONFIG") {___v1362121: { 
      GetButtonColor = Math.round( (QB.func__RGB32(  95,    65,    155)) );
      } } else if (___v7114061 == "TOGGLE_POOL") {___v1559812: { 
      if ( missedOnlyMode ==   1) {
         GetButtonColor = Math.round( (QB.func__RGB32(  195,    105,    25)) );
      } else {
         GetButtonColor = Math.round( (QB.func__RGB32(  45,    105,    165)) );
      }
      } } else if (___v7114061 == "TOGGLE_DIR"  || ___v7114061 ==   "VK_SWITCH") {___v4681948: { 
      GetButtonColor = Math.round( (QB.func__RGB32(  45,    105,    165)) );
      } } else if (___v7114061 == "BKSP_SEARCH"  || ___v7114061 ==   "CLEAR_SEARCH"  || ___v7114061 ==   "RESET_STATS"  || ___v7114061 ==   "VK_BKSP"  || ___v7114061 ==   "VK_CLEAR") {___v8544910: { 
      GetButtonColor = Math.round( (QB.func__RGB32(  150,    55,    55)) );
      } } else if (___v7114061 == "VK_HINT") {___v4142913: { 
      GetButtonColor = Math.round( (QB.func__RGB32(  175,    115,    25)) );
      } } else if (___v7114061 == "VK_SHIFT") {___v5163234: { 
      if ( spellShiftOn ==   1) {
         GetButtonColor = Math.round( (QB.func__RGB32(  215,    140,    25)) );
      } else {
         GetButtonColor = Math.round( (QB.func__RGB32(  60,    70,    88)) );
      }
      } } else if (___v7114061 == "VK_SUBMIT"  || ___v7114061 ==   "NEXT_Q"  || ___v7114061 ==   "SAVE_NEW_WORD") {___v534278: { 
      GetButtonColor = Math.round( (QB.func__RGB32(  34,    139,    74)) );
      } } else if (___v7114061 == "QUIZ_CHOICE") {___v3500128: { 
      slot = Math.round( (QB.func_Val(  param)) );
      if ( quizPickedSlot ==   0) {
         GetButtonColor = Math.round( (QB.func__RGB32(  52,    60,    74)) );
      } else if ( slot ==   quizCorrectSlot) {
         GetButtonColor = Math.round( (QB.func__RGB32(  34,    145,    74)) );
      } else if ( slot ==   quizPickedSlot) {
         GetButtonColor = Math.round( (QB.func__RGB32(  165,    48,    48)) );
      } else {
         GetButtonColor = Math.round( (QB.func__RGB32(  42,    48,    60)) );
      }
      } } else { ___v4240639: { 
      GetButtonColor = Math.round( (QB.func__RGB32(  55,    65,    82)) );
    }  } } 
return GetButtonColor;
}
async function func_ToSpanishUpper(ch/*STRING*/) {
if (QB.halted()) { return; }; 
var ToSpanishUpper = null;
/* implicit variables: */ 
   ___v8254626: { var ___v2479922 =  ch; 
      if (___v2479922 == "á") {___v3827851: { 
      ToSpanishUpper = "Á";
      } } else if (___v2479922 == "é") {___v5291161: { 
      ToSpanishUpper = "É";
      } } else if (___v2479922 == "í") {___v5727280: { 
      ToSpanishUpper = "Í";
      } } else if (___v2479922 == "ó") {___v1815773: { 
      ToSpanishUpper = "Ó";
      } } else if (___v2479922 == "ú") {___v5734744: { 
      ToSpanishUpper = "Ú";
      } } else if (___v2479922 == "ü") {___v4299485: { 
      ToSpanishUpper = "Ü";
      } } else if (___v2479922 == "ñ") {___v7015296: { 
      ToSpanishUpper = "Ñ";
      } } else { ___v5512760: { 
      ToSpanishUpper = (QB.func_UCase(  ch));
    }  } } 
return ToSpanishUpper;
}
async function func_ToSpanishLower(txt/*STRING*/) {
if (QB.halted()) { return; }; 
var ToSpanishLower = null;
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ var c = '';  /* STRING */ var outStr = '';  /* STRING */ 
   outStr = "";
   var ___v1171007 = 0; ___l4460676: for ( i=  1; (1 > 0) ? ( i <= (QB.func_Len(  txt))) : ( i >= (QB.func_Len(  txt)));  i+=1) { if (QB.halted()) { return; } ___v1171007++;   if (___v1171007 % 100 == 0) { await QB.autoLimit(); }
      c = (QB.func_Mid(  txt,    i,    1));
      ___v9744149: { var ___v9752783 =  c; 
         if (___v9752783 == "Á") {___v6934967: { 
         outStr =  outStr + "á";
         } } else if (___v9752783 == "É") {___v742761: { 
         outStr =  outStr + "é";
         } } else if (___v9752783 == "Í") {___v2553631: { 
         outStr =  outStr + "í";
         } } else if (___v9752783 == "Ó") {___v9293264: { 
         outStr =  outStr + "ó";
         } } else if (___v9752783 == "Ú") {___v6932642: { 
         outStr =  outStr + "ú";
         } } else if (___v9752783 == "Ü") {___v7314677: { 
         outStr =  outStr + "ü";
         } } else if (___v9752783 == "Ñ") {___v5643061: { 
         outStr =  outStr + "ñ";
         } } else { ___v4109445: { 
         outStr =  outStr + (QB.func_LCase(  c));
       }  } } 
   } 
   ToSpanishLower =  outStr;
return ToSpanishLower;
}
async function func_StripAccentsLower(txt/*STRING*/) {
if (QB.halted()) { return; }; 
var StripAccentsLower = null;
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ var c = '';  /* STRING */ var outStr = '';  /* STRING */ 
   outStr = "";
   var ___v1680819 = 0; ___l2730680: for ( i=  1; (1 > 0) ? ( i <= (QB.func_Len(  txt))) : ( i >= (QB.func_Len(  txt)));  i+=1) { if (QB.halted()) { return; } ___v1680819++;   if (___v1680819 % 100 == 0) { await QB.autoLimit(); }
      c = (QB.func_Mid(  txt,    i,    1));
      ___v2589300: { var ___v9763871 =  c; 
         if (___v9763871 == "á"  || ___v9763871 ==   "Á") {___v7264259: { 
         outStr =  outStr + "a";
         } } else if (___v9763871 == "é"  || ___v9763871 ==   "É") {___v660648: { 
         outStr =  outStr + "e";
         } } else if (___v9763871 == "í"  || ___v9763871 ==   "Í") {___v7582687: { 
         outStr =  outStr + "i";
         } } else if (___v9763871 == "ó"  || ___v9763871 ==   "Ó") {___v7357951: { 
         outStr =  outStr + "o";
         } } else if (___v9763871 == "ú"  || ___v9763871 ==   "Ú"  || ___v9763871 ==   "ü"  || ___v9763871 ==   "Ü") {___v783014: { 
         outStr =  outStr + "u";
         } } else if (___v9763871 == "ñ"  || ___v9763871 ==   "Ñ") {___v9130260: { 
         outStr =  outStr + "n";
         } } else if (___v9763871 == "¿"  || ___v9763871 ==   "¡"  || ___v9763871 ==   "?"  || ___v9763871 ==   "!") {___v7596213: { 
         } } else { ___v3550285: { 
         outStr =  outStr + (QB.func_LCase(  c));
       }  } } 
   } 
   StripAccentsLower =  outStr;
return StripAccentsLower;
}
async function func_Utf8ToCp437(s/*STRING*/) {
if (QB.halted()) { return; }; 
var Utf8ToCp437 = null;
/* implicit variables: */ 
   var outStr = '';  /* STRING */ var i = 0;  /* LONG */ var b1 = 0;  /* INTEGER */ var b2 = 0;  /* INTEGER */ 
   outStr = "";
   i = Math.round(  1 );
   var ___v4553646 = 0; ___l6007283: while ( i <= (QB.func_Len(  s))) { if (QB.halted()) { return; }___v4553646++;   if (___v4553646 % 100 == 0) { await QB.autoLimit(); }
      b1 = Math.round( (QB.func_Asc( (QB.func_Mid(  s,    i,    1)))) );
      if ( b1 ==   195 &  i <(QB.func_Len(  s)) ) {
         b2 = Math.round( (QB.func_Asc( (QB.func_Mid(  s,    i +  1,    1)))) );
         ___v9592205: { var ___v537480 =  b2; 
            if (___v537480 ==  161) {___v5784354: { 
            outStr =  outStr + (QB.func_Chr(  160));
            } } else if (___v537480 ==  169) {___v4013936: { 
            outStr =  outStr + (QB.func_Chr(  130));
            } } else if (___v537480 ==  173) {___v8282100: { 
            outStr =  outStr + (QB.func_Chr(  161));
            } } else if (___v537480 ==  179) {___v481880: { 
            outStr =  outStr + (QB.func_Chr(  162));
            } } else if (___v537480 ==  186) {___v3244722: { 
            outStr =  outStr + (QB.func_Chr(  163));
            } } else if (___v537480 ==  188) {___v3744649: { 
            outStr =  outStr + (QB.func_Chr(  129));
            } } else if (___v537480 ==  177) {___v5254511: { 
            outStr =  outStr + (QB.func_Chr(  164));
            } } else if (___v537480 ==  129) {___v3570996: { 
            outStr =  outStr + "A";
            } } else if (___v537480 ==  137) {___v4458332: { 
            outStr =  outStr + (QB.func_Chr(  144));
            } } else if (___v537480 ==  141) {___v1160948: { 
            outStr =  outStr + "I";
            } } else if (___v537480 ==  147) {___v2334229: { 
            outStr =  outStr + "O";
            } } else if (___v537480 ==  154) {___v6846002: { 
            outStr =  outStr + "U";
            } } else if (___v537480 ==  156) {___v3590834: { 
            outStr =  outStr + (QB.func_Chr(  154));
            } } else if (___v537480 ==  145) {___v9390883: { 
            outStr =  outStr + (QB.func_Chr(  165));
            } } else { ___v3262099: { 
            outStr =  outStr + (QB.func_Mid(  s,    i,    2));
          }  } } 
         i = Math.round(  i +  2 );
      } else if ( b1 ==   194 &  i <(QB.func_Len(  s)) ) {
         b2 = Math.round( (QB.func_Asc( (QB.func_Mid(  s,    i +  1,    1)))) );
         ___v559831: { var ___v9709364 =  b2; 
            if (___v9709364 ==  191) {___v4306647: { 
            outStr =  outStr + (QB.func_Chr(  168));
            } } else if (___v9709364 ==  161) {___v3546544: { 
            outStr =  outStr + (QB.func_Chr(  173));
            } } else { ___v6260813: { 
            outStr =  outStr + (QB.func_Mid(  s,    i,    2));
          }  } } 
         i = Math.round(  i +  2 );
      } else {
         outStr =  outStr + (QB.func_Chr(  b1));
         i = Math.round(  i +  1 );
      }
   }
   Utf8ToCp437 =  outStr;
return Utf8ToCp437;
}
async function func_Cp437ToUtf8(s/*STRING*/) {
if (QB.halted()) { return; }; 
var Cp437ToUtf8 = null;
/* implicit variables: */ 
   var outStr = '';  /* STRING */ var i = 0;  /* LONG */ var c = 0;  /* INTEGER */ 
   outStr = "";
   var ___v4055824 = 0; ___l1191127: for ( i=  1; (1 > 0) ? ( i <= (QB.func_Len(  s))) : ( i >= (QB.func_Len(  s)));  i+=1) { if (QB.halted()) { return; } ___v4055824++;   if (___v4055824 % 100 == 0) { await QB.autoLimit(); }
      c = Math.round( (QB.func_Asc( (QB.func_Mid(  s,    i,    1)))) );
      ___v1078597: { var ___v1869816 =  c; 
         if (___v1869816 ==  160) {___v9874983: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  161));
         } } else if (___v1869816 ==  130) {___v1092636: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  169));
         } } else if (___v1869816 ==  161) {___v3994242: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  173));
         } } else if (___v1869816 ==  162) {___v7500728: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  179));
         } } else if (___v1869816 ==  163) {___v4722359: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  186));
         } } else if (___v1869816 ==  129) {___v6709198: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  188));
         } } else if (___v1869816 ==  164) {___v9168481: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  177));
         } } else if (___v1869816 ==  144) {___v8406234: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  137));
         } } else if (___v1869816 ==  154) {___v5221171: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  156));
         } } else if (___v1869816 ==  165) {___v8066766: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  145));
         } } else if (___v1869816 ==  168) {___v9033767: { 
         outStr =  outStr + (QB.func_Chr(  194))  + (QB.func_Chr(  191));
         } } else if (___v1869816 ==  173) {___v9496410: { 
         outStr =  outStr + (QB.func_Chr(  194))  + (QB.func_Chr(  161));
         } } else { ___v2392538: { 
         outStr =  outStr + (QB.func_Chr(  c));
       }  } } 
   } 
   Cp437ToUtf8 =  outStr;
return Cp437ToUtf8;
}

}