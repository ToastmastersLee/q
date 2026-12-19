/* Shared browser quotation exporter for planner proposals and priced engineering BOMs. */
(function () {
    const runtimeBase=new URL('.',document.currentScript.src);
    async function capture3D(plan) {
        if(!['lcs','dante'].includes(plan.sceneKind)||typeof plan.sceneHash!=='function')throw new Error('Missing 3D plan');
        const packaged=runtimeBase.pathname.includes('/planners/');
        const path=packaged?`../../demos/${plan.sceneKind}/index.html`:`../../${plan.sceneKind==='lcs'?'LCS':'AISpeech'}/three-demo/index.html`;
        const url=new URL(path,runtimeBase);url.searchParams.set('lang','en');url.searchParams.set('quote','ifp86');url.hash=plan.sceneHash();
        const frame=document.createElement('iframe');frame.title='Quotation 3D render';
        frame.setAttribute('aria-hidden','true');frame.tabIndex=-1;
        frame.style.cssText='position:fixed;left:-10000px;top:0;width:1440px;height:1000px;border:0;pointer-events:none';
        const id=crypto.randomUUID?crypto.randomUUID():String(Date.now())+Math.random();
        return new Promise((resolve,reject)=>{
            const finish=(error,data)=>{clearTimeout(timer);window.removeEventListener('message',receive);frame.remove();error?reject(error):resolve(data);};
            const receive=event=>{
                if(event.source!==frame.contentWindow||(location.protocol!=='file:'&&event.origin!==location.origin)||event.data?.type!=='qnex-quotation-image'||event.data.id!==id)return;
                const result=event.data;
                if(result.error)return finish(new Error(result.error));
                if(!result.data?.startsWith('data:image/png;base64,')||result.width!==1440||result.height!==1000||!result.upright)return finish(new Error('Invalid 3D image'));
                finish(null,result);
            };
            const timer=setTimeout(()=>finish(new Error('3D rendering timed out')),45000);
            window.addEventListener('message',receive);
            frame.onload=()=>frame.contentWindow.postMessage({type:'qnex-quotation-capture',id,qnexModel:plan.qnexModel,ifpCount:plan.ifpCount},location.protocol==='file:'?'*':location.origin);
            frame.onerror=()=>finish(new Error('3D page failed to load'));
            frame.src=url.href;document.body.append(frame);
        });
    }
    function pixelAnchor(ws,x,y) {
        let col=0,row=0;
        while(x>=Math.floor((ws.getColumn(col+1).width||8.43)*7+5)){x-=Math.floor((ws.getColumn(col+1).width||8.43)*7+5);col++;}
        while(y>=(ws.getRow(row+1).height||15)*4/3){y-=(ws.getRow(row+1).height||15)*4/3;row++;}
        return {nativeCol:col,nativeColOff:Math.round(x*9525),nativeRow:row,nativeRowOff:Math.round(y*9525)};
    }
    function insertFittedImage(wb,ws,image,box) {
        const scale=Math.min(box.width/image.width,box.height/image.height);
        const width=image.width*scale,height=image.height*scale;
        const left=box.x+(box.width-width)/2,top=box.y+(box.height-height)/2;
        const id=wb.addImage({base64:image.data,extension:'png'});
        ws.addImage(id,{tl:pixelAnchor(ws,left,top),br:pixelAnchor(ws,left+width,top+height),editAs:'oneCell'});
    }
    const copy = {
        en:['Export quotation','Preparing…','Quotation failed. Retry.','Back to main'],
        zh:['导出报价表','正在生成…','导出失败，请重试','返回主页面'],
        es:['Exportar cotización','Preparando…','Error. Reintentar.','Volver al inicio'],
        ja:['見積書を出力','作成中…','失敗しました。再試行。','メインに戻る'],
        ko:['견적서 내보내기','준비 중…','실패. 다시 시도하세요.','메인으로'],
        it:['Esporta preventivo','Preparazione…','Errore. Riprova.','Torna alla home'],
        hu:['Árajánlat exportálása','Előkészítés…','Hiba. Próbálja újra.','Főoldal'],
        ar:['تصدير عرض سعر','جارٍ التحضير…','فشل. أعد المحاولة.','الصفحة الرئيسية'],
        fr:['Exporter le devis','Préparation…','Échec. Réessayer.','Accueil'],
        mn:['Үнийн санал татах','Бэлтгэж байна…','Алдаа. Дахин оролдоно уу.','Нүүр хуудас']
    };
    const words = lang => copy[lang] || copy.en;
    const line = (model, quantity, description, pending = false, perRoom = true) => ({ model, quantity, description, pending, perRoom });
    const qnexModels=['NDP600','SL100','NMP311'];
    function qnexLines(model='NDP600', stand) {
        if(model==='NDP200')return [line(model,1,'Q-NEX floor-standing digital podium with a sliding cover and folding side shelf.')];
        if(!qnexModels.includes(model))throw new Error('Unsupported Q-NEX model');
        const names={NDP600:'Digital podium sales set including body, active stylus and wireless microphone.',SL100:'Smart podium for teaching presentations and integrated room device control.',NMP311:'Networked media processor for teaching AV and integrated room device control.'};
        const rows=[line(model,1,names[model])];
        if(model==='NDP600')rows.push(stand ? line(stand.label,1,'Selected teaching desk for the NDP600 podium.') : line('NDP600 Height-Adjustable Stand',1,'JY-D03A height-adjustable stand for the NDP600 podium.'));
        return rows;
    }
    function scenarioDetail(model,recording=false) {
        return `1. Teaching: Present lesson content using the selected room displays and audio equipment.${recording?' Capture lessons with the selected LCS cameras and microphones.':''}\n\n2. Hybrid learning: Connect compatible room cameras and microphones to the meeting computer for remote participation.\n\n3. Centralized control: ${model} brings connected room devices under Q-NEX Console / App control.\n\n4. Cascading control: Extend coordinated control to compatible displays and room equipment through the deployed control connections.`;
    }
    // Round monetary amounts per line, then apply the project discount and tax.
    const money = amount => {
        if (!Number.isFinite(amount) || Math.abs(amount)*100 > Number.MAX_SAFE_INTEGER) throw new Error('Amount exceeds supported precision');
        // Excel uses 15 significant digits. Shift the decimal before rounding a half-cent.
        const [digits,exponent='0']=Number(amount.toPrecision(15)).toString().split('e');
        return Math.round(Number(digits+'e'+(Number(exponent)+2)))/100;
    };
    function pricedTotals({lines,discountPercent,taxPercent}) {
        const amounts=lines.map(l=>l.quantity==null || l.unitPrice==null ? null : money(l.quantity*l.unitPrice));
        const subtotal=money(amounts.reduce((sum,n)=>sum+(n ?? 0),0));
        const discount=money(subtotal*discountPercent/100);
        const tax=money((subtotal-discount)*taxPercent/100);
        return {amounts,subtotal,discount,tax,total:money(subtotal-discount+tax),pending:amounts.filter(n=>n===null).length};
    }
    function addSchedules(wb,tables) {
        for (const {title,headers,rows} of tables) {
            const sheet=wb.addWorksheet(title);
            sheet.addRow(headers);
            sheet.addRows(rows.map(row=>row.map(customerText)));
            sheet.getRow(1).font={bold:true};
            headers.forEach((header,i)=>{
                sheet.getColumn(i+1).width=Math.min(62,Math.max(15,header.length*2+2,...rows.slice(0,100).map(row=>String(row[i] ?? '').length+3)));
                sheet.getColumn(i+1).alignment={vertical:'middle',wrapText:true};
            });
            sheet.autoFilter={from:{row:1,column:1},to:{row:1,column:headers.length}};
        }
    }
    const company=['IQ HOLDING (HK) LIMITED','IQ & Q-NEX Smart Education Solutions','6th Building, Pioneer Park I, Fuzhou High-technology Base, Shangjie Town, Minhou County, Fuzhou, China','TEL: 86-591-38202660   FAX: 86-591-38203003   WEB: WWW.IQBOARD.NET'];
    // The browser sales proposal follows the eight-column presales template.
    // Never infer a substitute SKU or photo from a similar product name.
    const products = {
        NDP600:'Q-NEX Digital Podium Set', NDP200:'Q-NEX Digital Podium', SL100:'Q-NEX Smart Podium',
        NMP311:'Q-NEX Networked Media Processor', 'Hanyang University desk':'Teaching Desk for NDP600',
        'JY-D03A':'Height-Adjustable Teaching Stand', HAS10:'Teaching Stand',
        'NDP600 Height-Adjustable Stand':'Height-Adjustable Teaching Stand',
        'LCS810 GEN2':'IQVideo Lecture Capture Station', 'LCS810 GEN 2':'IQVideo Lecture Capture Station',
        CPL50:'Q-NEX Room Scheduler', D90:'Q-NEX Dual-Channel Wireless Microphone System',
        '4-Channel Mini Line Mixer':'Four-Channel Audio Mixer', S210:'Ceiling Microphone for Recording',
        A3006:'Recording Audio Processor and Mixer', PS610:'Q-NEX Wall Speaker',
        'EBS-630':'Ceiling speaker', 'EKA-415':'4-channel amplifier',
        'External PoE switch':'Network Switch for Cameras', 'Laser projector':'Presentation Projector',
        '200-inch motorized projection screen':'200-inch Motorized Screen',
        M100:'Dante Ceiling Microphone', M40:'Dante Ceiling Microphone', DU11:'Dante Audio Interface',
        DC20:'Dante Ceiling Speaker', DP44:'Dante Audio Processor', DP88:'Dante Audio Processor',
        'AIVIS-MT200':'Voice Tracking Controller', 'IRQK-60C':'IQBoard Smart Memo Board Set',
        'E4521 GEN2':'Document Camera', 'SPM-6000F':'Power Sequencer', 'H3C ZX200P-24T2MS-400':'Network Switch'
    };
    // Reference SKUs stay in project/price data. A vendor photo can contain printed branding.
    const neutral = {
        'EBS-630':'Ceiling speaker', 'EKA-415':'4-channel amplifier','FE-224N':'Feedback suppressor',
        M100:'Dante ceiling microphone A',M40:'Dante ceiling microphone B',DC20:'Dante ceiling speaker',
        DU11:'Dante audio interface',DP44:'4-channel Dante processor',DP88:'8-channel Dante processor',
        'H3C ZX200P-24T2MS-400':'Network switch','SPM-6000F':'Power sequencer','AIVIS-MT200':'Voice tracking controller'
    };
    function customerText(value) {
        if (typeof value!=='string') return value;
        return value.replace(/(?:qnex[.])?EBS-?630|EKA-?415|FE-?224N/gi,
                m=>neutral[m.replace(/^qnex[.]/i,'').toUpperCase().replace(/^([A-Z]+)-?/,'$1-')])
            .replace(/\b(?:M100|M40|DC20|DU11|DP44|DP88|SPM-6000F|AIVIS-MT200|H3C ZX200P-24T2MS-400)\b/gi,m=>neutral[m.toUpperCase()])
            .replace(/(?:takstar|得胜|aispeech)[. ]*/gi,'');
    }
    function customerLine(l) {
        const product = l.customerProduct || productName(l);
        const model = l.customerModel || customerText(l.model);
        const masked = model!==l.model || Object.hasOwn(neutral,l.model) || Object.hasOwn(neutral,l.imageKey);
        return {...l,model:customerText(model),product:customerText(product),
            description:customerText(l.customerDescription || l.description),
            imageKey:masked?null:l.imageKey,omitPhoto:masked};
    }
    function productName(item) {
        if (item.product) return item.product;
        const model=item.model;
        if (Object.hasOwn(products,model)) return products[model];
        const size=model.match(/(\d+)(?:-inch|″)/)?.[1];
        if (/^Auxiliary Display/.test(model)) return (size?size+'-inch ':'')+'Auxiliary Display';
        if (/^QA1400|^HN1000/.test(model)) return 'IQTouch '+(size?size+'-inch ':'')+'Interactive Display';
        if (/^OPS\b/.test(model)) return 'Slot-in Computer';
        if (/^(CV\d|PVC-G)/.test(model)) {
            const role=(item.description+' '+model).match(/^(Teacher|Student) camera\b|· (Teacher|Student)$/i);
            return role ? (role[1]||role[2])+' Camera' : 'Lecture Capture Camera';
        }
        if (/projector/i.test(model)) return 'Classroom Projector';
        if (/screen/i.test(model)) return 'Projection Screen';
        return 'Classroom AV Equipment';
    }
    function productPhoto(model) {
        const photos=window.QUOTATION_IMAGES || {};
        if (Object.hasOwn(photos,model)) return photos[model];
        if (/^QA1400 Pro \d+(-inch|″)/i.test(model)) return photos['QA1400 Pro 86-inch'];
        if (/^CV870 Pro · /.test(model)) return photos['CV870 Pro'];
        if (model==='LCS810 GEN 2') return photos['LCS810 GEN2'];
        if (model==='JY-D03A') return photos['NDP600 Height-Adjustable Stand'];
    }
    const quoteHeaders=['Product','Model','Picture','Description','Unit Price\n(USD/unit)','Qty per\nRoom','Rooms','Subtotal\n(USD)'];
    const fill=color=>({type:'pattern',pattern:'solid',fgColor:{argb:'FF'+color}});
    const font=(size=11,bold=false,color='19364E')=>({name:'Calibri',size,bold,color:{argb:'FF'+color}});
    const aligned=(horizontal='center')=>({horizontal,vertical:'middle',wrapText:true,indent:horizontal==='center'?0:1});
    const edge={style:'thin',color:{argb:'FFD6E1E9'}};
    const grid={top:edge,bottom:edge,left:edge,right:edge};
    const textLines=(value,width)=>String(value).split('\n').reduce((n,s)=>n+Math.max(1,Math.ceil(s.length/width)),0);
    const currencyFormat='$#,##0.00';
    function salesQuantity(ws,row,item) {
        const cell=ws.getCell(row,6);
        cell.dataValidation={type:'whole',operator:'greaterThanOrEqual',formulae:[0],allowBlank:false,
            showErrorMessage:true,errorTitle:'Check quantity',error:'Enter a whole number of zero or more.'};
        if(item.quantity===0) cell.note=item.model+' | Confirm the quantity '+(item.perRoom?'per room':'for the system')+
            '. Deduct units already supplied in a bundle.';
    }
    async function salesProposal(wb,ws,plan,title,lines) {
        const widths=[25,19,26,56,17,14,12,18];
        widths.forEach((w,i)=>ws.getColumn(i+1).width=w);
        const roomCount=plan.roomCount ?? 1;
        if (!Number.isInteger(roomCount) || roomCount<1 || !lines.length) throw new Error('Invalid room count or empty quote');
        ws.views=[{state:'normal',showGridLines:false,zoomScale:85,activeCell:'A1'}];
        [25,17,15,16,36,Math.max(41,18*textLines(plan.summary,115)+12),184,180,38].forEach((h,i)=>ws.getRow(i+1).height=h);
        for(let r=1;r<=6;r++) ws.mergeCells(r,1,r,8);
        ws.mergeCells('A7:C8'); ws.mergeCells('D7:H8');
        company.forEach((text,i)=>{
            const cell=ws.getCell(i+1,1);
            cell.value=text; cell.alignment=aligned(); cell.font=font([14,11,10,10][i],i<2,i<2?'163B55':'455D71');
        });
        const heading='DRAFT QUOTATION     /     01     '+title+'     /     '+roomCount+(roomCount===1?' room':' rooms');
        ws.getRow(5).height=Math.max(36,textLines(heading,100)*22+8);
        Object.assign(ws.getCell('A5'),{value:heading,font:font(15,true,'FFFFFF'),fill:fill('173C56'),alignment:aligned('left')});
        Object.assign(ws.getCell('A6'),{value:plan.summary,font:font(12,true,'174F68'),fill:fill('EAF3F7'),alignment:aligned('left')});
        Object.assign(ws.getCell('A7'),{value:'Solution Description\n\n'+plan.detail,font:font(12,false,'203C51'),alignment:aligned('left')});
        const image=await capture3D(plan);
        const px=widths.map(w=>Math.floor(w*7+5));
        const sum=(a,b)=>a+b;
        const top=[1,2,3,4,5,6].reduce((n,r)=>n+ws.getRow(r).height*4/3,0);
        insertFittedImage(wb,ws,image,{x:px.slice(0,3).reduce(sum)+12,y:top+12,width:px.slice(3).reduce(sum)-24,height:(184+180)*4/3-24});
        quoteHeaders.forEach((value,i)=>Object.assign(ws.getCell(9,i+1),{
            value,alignment:aligned(),border:grid,font:font(11,true,'113750'),fill:fill('BDD7EE')
        }));
        const missing=new Set();
        for (const [i,l] of lines.entries()) {
            const r=10+i, product=productName(l);
            const height=Math.min(409,Math.max(88,16*Math.max(textLines(l.description,44),textLines(product,19),textLines(l.model,15))+18));
            ws.getRow(r).height=height;
            const amount={formula:'E'+r+'*F'+r+(l.perRoom?'*G'+r:''),result:0};
            const values=[product,l.model,null,l.description,0,l.quantity,l.perRoom?roomCount:null,amount];
            values.forEach((value,j)=>{
                const cell=ws.getCell(r,j+1);
                cell.value=value; cell.border=grid; cell.font=font(11,j===0||j===7);
                cell.alignment=aligned(j===0||j===3?'left':'center');
                if (r%2 && j!==2) cell.fill=fill('F4F8FB');
                if (j===4||j===7) cell.numFmt=currencyFormat;
            });
            salesQuantity(ws,r,l);
            const asset=l.omitPhoto ? null : productPhoto(l.model);
            if (asset) {
                const pic=new Image(); pic.src=asset; await pic.decode();
                const scale=Math.min(150/pic.width,92/pic.height);
                const width=pic.width*scale,heightPx=pic.height*scale;
                const offset=(x,y)=>({nativeCol:2,nativeRow:r-1,nativeColOff:Math.round(x*9525),nativeRowOff:Math.round(y*9525)});
                const x=(px[2]-width)/2, y=(height*4/3-heightPx)/2;
                ws.addImage(wb.addImage({base64:asset,extension:'png'}),{tl:offset(x,y),br:offset(x+width,y+heightPx),editAs:'oneCell'});
            } else if (l.omitPhoto) {
                ws.getCell(r,3).value='—';
            } else {
                missing.add(l.model);
                Object.assign(ws.getCell(r,3),{value:'Image pending',font:font(10,false,'62798A')});
            }
        }
        const total=10+lines.length;
        ws.addConditionalFormatting({ref:'F10:F'+(total-1),rules:[{type:'cellIs',operator:'equal',formulae:[0],
            style:{fill:{...fill('FFD6D6'),bgColor:{argb:'FFFFD6D6'}},font:font(11,true,'AA0015')}}]});
        ws.mergeCells(total,1,total,7); ws.getRow(total).height=28;
        ws.getCell(total,1).value='Amount:';
        ws.getCell(total,8).value={formula:'SUM(H10:H'+(total-1)+')',result:0};
        ws.getCell(total,8).numFmt=currencyFormat;
        for (const c of [1,8]) Object.assign(ws.getCell(total,c),{fill:fill('DCEAF1'),font:font(12,true,'143C53'),border:grid,alignment:aligned('right')});
        let next=total+1;
        function note(text,color,background,bold=false) {
            const r=next++;
            ws.mergeCells(r,1,r,8);
            ws.getRow(r).height=Math.min(409,16*textLines(text,125)+12);
            Object.assign(ws.getCell(r,1),{value:text,alignment:aligned('left'),font:font(bold?11:10,bold,color),fill:fill(background),border:grid});
        }
        if (plan.notes?.length) {
            note('Technical Limitations & Required Actions','B42318','FFF0ED',true);
            // Group short notes so the standard classroom fits one A3 sheet.
            let block='';
            for (const text of plan.notes) {
                if (block && textLines(block+'\n'+text,125)>22) {
                    note(block,'19364E','FFFFFF');
                    block='';
                }
                block+=(block?'\n':'')+'• '+text;
            }
            note(block,'19364E','FFFFFF');
        }
        const notes=['Note:', 'Draft for review. Enter unit prices in column E. Red quantities in column F require review.',
            'Prices are EXW unless otherwise agreed. Cables, brackets, installation and certificates are excluded unless listed.',
            'Standard warranty is one year. Confirm final terms before issue. Force majeure may affect the quotation.'];
        if (missing.size) notes.push('Product images pending for '+[...missing].join(', ')+'.');
        note(notes.join('\n'),'41586B','F3F7FA');
        const printHeight=Array.from({length:next-1},(_,i)=>ws.getRow(i+1).height).reduce(sum,0);
        Object.assign(ws.pageSetup,{
            paperSize:8, orientation:printHeight<950?'landscape':'portrait', horizontalCentered:true,
            fitToPage:true, fitToWidth:1, fitToHeight:printHeight<2050?1:0, printArea:'A1:H'+(next-1),
            margins:{left:0.30,right:0.30,top:0.35,bottom:0.35,header:0.15,footer:0.15}
        });
    }
    async function engineeringProposal(wb,ws,plan,proposalTitle,lines) {
        const engineering=plan.engineering;
        const currency=engineering?.currency || 'USD';
        const format='#,##0.00';
        const totals=pricedTotals({...engineering,lines:plan.lines});
        const widths=[20.9,33.6,50.3,18.6,18.6,14.5,17.3]; widths.forEach((v,i)=>ws.getColumn(i+1).width=v);
        [18,14.25,14.25,14.25,45,55,160,160,45].forEach((v,i)=>ws.getRow(i+1).height=v);
        for(let r=1;r<=6;r++) ws.mergeCells(r,1,r,7);
        ws.mergeCells('A7:C8'); ws.mergeCells('D7:G8'); ws.mergeCells('A9:C9');
        [...company,`Quotation Proposal: ${proposalTitle}`,`Solution Description\n${plan.summary}`].forEach((v,i)=>ws.getCell(i+1,1).value=v);
        ws.getCell('A7').value=plan.detail;
        ws.getCell('D7').value=plan.scope;
        ws.getRow(7).height=32;ws.getRow(8).height=32;
        ws.getCell('A9').value='Model / Product';
        ws.getCell('D9').value='Unit price ('+currency+')';ws.getCell('E9').value='Order quantity';
        ws.getCell('F9').value='Unit';ws.getCell('G9').value='Subtotal ('+currency+')';
        for(let i=0;i<lines.length;i++) {
            const l=lines[i],r=10+i; ws.getRow(r).height=82;
            const amount={formula:`IF(COUNT(D${r}:E${r})=2,ROUND(D${r}*E${r},2),"")`,result:totals.amounts[i] ?? ''};
            [l.model,null,l.description,l.unitPrice,l.quantity,l.unit,amount].forEach((v,c)=>ws.getCell(r,c+1).value=v);
            const asset=window.QUOTATION_IMAGES?.[l.imageKey];
            if(asset) {
                const pic=new Image(); pic.src=asset; await pic.decode();
                const s=Math.min(215/pic.width,94/pic.height), width=pic.width*s,height=pic.height*s;
                const id=wb.addImage({base64:asset,extension:'png'});
                const left=(240-width)/2,top=(109-height)/2;
                ws.addImage(id,{tl:{nativeCol:1,nativeColOff:Math.round(left*9525),nativeRow:r-1,nativeRowOff:Math.round(top*9525)},br:{nativeCol:1,nativeColOff:Math.round((left+width)*9525),nativeRow:r-1,nativeRowOff:Math.round((top+height)*9525)},editAs:'oneCell'});
            } else if (l.imageKey) { ws.getCell(r,3).value+=' Product image pending.'; }
            ws.getCell(r,4).numFmt=format; ws.getCell(r,7).numFmt=format;
            ws.getCell(r,4).font={color:{argb:'FF0000FF'}};
        }
        const total=10+lines.length; ws.mergeCells(total,1,total,6);
        ws.getCell(total,7).value={formula:lines.length?`SUM(G10:G${total-1})`:'0',result:totals?.subtotal ?? 0}; ws.getCell(total,7).numFmt=format;
        ws.getCell(total,1).value='Priced subtotal ('+currency+')';
        const discount=total+1,tax=total+2,grand=total+3;
        for (const [r,label,rate,formula,result] of [
            [discount,'Discount',engineering.discountPercent,`ROUND(G${total}*F${discount},2)`,totals.discount],
            [tax,'Tax',engineering.taxPercent,`ROUND((G${total}-G${discount})*F${tax},2)`,totals.tax],
            [grand,'Priced total ('+currency+')',null,`G${total}-G${discount}+G${tax}`,totals.total]]) {
            ws.mergeCells(r,1,r,5);ws.getCell(r,1).value=label;
            if (rate!==null) {ws.getCell(r,6).value=rate/100;ws.getCell(r,6).numFmt='0.##%';}
            ws.getCell(r,7).value={formula,result};ws.getCell(r,7).numFmt=format;
        }
        const notesRow=grand+1;
        addSchedules(wb,engineering.tables);
        ws.mergeCells(notesRow,1,notesRow,7); ws.getRow(notesRow).height=140 + (plan.notes || []).reduce((height,note)=>height + Math.max(18,Math.ceil(note.length/150)*18),0);
        ws.getCell(notesRow,1).value=plan.notes.join('\n');
        ws.eachRow(row=>row.eachCell({includeEmpty:true},cell=>{cell.alignment={vertical:'middle',wrapText:true};cell.border={bottom:{style:'thin',color:{argb:'FFCBD5E1'}}};}));
        for(let r=1;r<=5;r++)ws.getCell(r,1).alignment={horizontal:'center',vertical:'middle',wrapText:true};
        ws.getRow(9).font={bold:true}; ws.getRow(9).fill={type:'pattern',pattern:'solid',fgColor:{argb:'FFDCE6F1'}};
    }
    async function exportPlan(plan) {
        const engineering=plan?.engineering;
        if (!plan || ![plan.width,plan.depth].every(n=>Number.isFinite(n)&&n>0) ||
            plan.lines.some(l=>!(engineering && l.quantity===null) && (!Number.isFinite(l.quantity)||l.quantity<0))) throw new Error('Invalid plan');
        plan={...plan,summary:customerText(plan.summary),detail:customerText(plan.detail),
            scope:customerText(plan.scope),notes:plan.notes?.map(customerText),lines:plan.lines.map(customerLine)};
        const proposalTitle = plan.projectTitle || plan.title;
        const wb = new ExcelJS.Workbook(); wb.calcProperties.fullCalcOnLoad = true;
        const ws = wb.addWorksheet(plan.title.slice(0,31), {views:[{state:'normal',showGridLines:false}]});

        const lines=engineering ? plan.lines : plan.lines.filter(l=>l.quantity>0 || l.pending===true);
        if (engineering) await engineeringProposal(wb,ws,plan,proposalTitle,lines);
        else await salesProposal(wb,ws,plan,proposalTitle,lines);
        const bytes=await wb.xlsx.writeBuffer();
        const date=new Date(),stamp=`${date.getFullYear()}${String(date.getMonth()+1).padStart(2,'0')}${String(date.getDate()).padStart(2,'0')}`;
        const fileTitle = Array.from(proposalTitle.replace(/[<>:"/\\|?*\u0000-\u001f]/g, '-')).slice(0, 120).join('');
        const name=`Proposal for ${fileTitle} from IQ-Q-NEX ${stamp}.xlsx`;
        const url=URL.createObjectURL(new Blob([bytes],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));
        const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
        return {name,lines};
    }
    async function download(button, plan) {
        if(button.disabled)return;const t=words(document.documentElement.lang);button.disabled=true;button.textContent=t[1];
        try { await exportPlan(plan);button.textContent=t[0]; } catch(e) {console.error(e);button.textContent=t[2];} finally{button.disabled=false;}
    }
    window.Quotation={line,words,customerLine,pricedTotals,exportPlan,download,qnexModels,qnexLines,scenarioDetail};
})();
